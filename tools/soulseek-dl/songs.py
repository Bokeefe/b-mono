#!/usr/bin/env python3
"""
songs.py - control for the r/RedScarePodMusic download project.

    songs status   what is on disk vs the 7,120-track list
    songs go       resume: rebuild _index.csv from the mp3s, then download
    songs go -b    same, detached (log: /tmp/songs.log)
    songs stop     kill a running download
    songs rebuild  only rewrite _index.csv from the files on disk
    songs clean    delete *.incomplete and ._* leftovers

Sockseek treats _index.csv as resume state but rewrites it every run, so a
chunk killed mid-flight leaves it holding only that chunk's in-flight rows and
the next run re-downloads everything. The audio files are the truth, so `go`
rebuilds the index from them first (state 1 = already had) and again at the end.

Output folder: /Volumes/500GB_SSD/sockseek-tracks (override with $SONGS_OUT).
"""

from __future__ import annotations

import argparse
import csv
import json
import os
import re
import shutil
import signal
import subprocess
import sys
import time
import unicodedata

try:
    from mutagen import File as MutagenFile
except ImportError:  # tags are a nicety - filenames still identify a track
    MutagenFile = None

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PLAYLIST = os.path.join(REPO, "tools", "reddit-songs", "out", "playlist.json")
OUT_DIR = os.environ.get("SONGS_OUT", "/Volumes/500GB_SSD/sockseek-tracks")
LOG_PATH = "/tmp/songs.log"
PID_FILE = "/tmp/songs.pid"
CHUNK = 500
JOBS = 4
AUDIO_EXTS = (".mp3", ".flac", ".m4a", ".ogg", ".opus", ".wav")
INDEX_FIELDS = [
    "filepath",
    "artist",
    "album",
    "title",
    "length",
    "tracktype",
    "state",
    "failurereason",
]

TRACK_NO = re.compile(r"^\s*(?:\(\d+\)|\d{1,3}(?:-\d{1,3})?)\s*[-.)]?\s+")
NON_WORD = re.compile(r"[^a-z0-9]+")


def norm(text):
    """Lowercase, drop punctuation, collapse spaces - for fuzzy matching."""
    text = unicodedata.normalize("NFKD", text or "")
    text = "".join(c for c in text if not unicodedata.combining(c))
    return " ".join(NON_WORD.sub(" ", text.lower()).split())


def first(values):
    if not values:
        return ""
    value = values[0] if isinstance(values, (list, tuple)) else values
    return str(value)


def guess_from_filename(name):
    """`06 The Brian Jonestown Massacre - Anenome.mp3` -> artist, title."""
    stem = os.path.splitext(name)[0].strip()
    stem = TRACK_NO.sub("", stem).strip(" -_")
    if " - " in stem:
        artist, title = stem.split(" - ", 1)
        return artist.strip(), title.strip()
    return "", stem


def clean_title(title, artist=""):
    """Tags often keep a track number or wedge the artist into the title."""
    title = TRACK_NO.sub("", (title or "").strip()).strip(" -_")
    if " - " in title:
        head, tail = title.split(" - ", 1)
        if not artist or norm(head) in norm(artist):
            title = tail.strip()
    return title


def read_identity(path, name):
    """Tags first (mutagen), filename as the fallback."""
    artist = title = album = ""
    if MutagenFile is not None:
        try:
            audio = MutagenFile(path, easy=True)
        except Exception:  # noqa: BLE001 - a broken tag must not stop the scan
            audio = None
        if audio is not None and audio.tags:
            artist = first(audio.tags.get("artist"))
            title = first(audio.tags.get("title"))
            album = first(audio.tags.get("album"))
    title = clean_title(title, artist)
    if not (artist and title):
        file_artist, file_title = guess_from_filename(name)
        artist = artist or file_artist
        title = title or file_title
    return {
        "name": name,
        "artist": artist.strip(),
        "title": title.strip(),
        "album": album.strip(),
        "size": os.path.getsize(path),
    }


def scan(out_dir=None):
    """Every playable file in the folder, identified by tags or filename."""
    out_dir = out_dir or OUT_DIR
    found = []
    for name in sorted(os.listdir(out_dir)):
        if name.startswith("._") or name.lower().endswith(".incomplete"):
            continue
        if not name.lower().endswith(AUDIO_EXTS):
            continue
        found.append(read_identity(os.path.join(out_dir, name), name))
    return found


def load_playlist(path=None):
    path = path or PLAYLIST
    with open(path, encoding="utf-8") as fh:
        tracks = json.load(fh)["tracks"]
    by_pair, by_title = {}, {}
    for track in tracks:
        key = (norm(track.get("artist")), norm(track.get("song")))
        by_pair.setdefault(key, track)
        by_title.setdefault(norm(track.get("song")), []).append(track)
    return tracks, by_pair, by_title


def match_file(item, by_pair, by_title):
    """Tags first, then a unique title, then the filename."""
    pair = (norm(item["artist"]), norm(item["title"]))
    if pair in by_pair:
        return by_pair[pair], "tags"
    same_title = by_title.get(norm(item["title"]), [])
    if len(same_title) == 1:
        return same_title[0], "title"
    file_artist, file_title = guess_from_filename(item["name"])
    pair = (norm(file_artist), norm(file_title))
    if pair in by_pair:
        return by_pair[pair], "filename"
    same_title = by_title.get(norm(file_title), [])
    if len(same_title) == 1:
        return same_title[0], "filename-title"
    return None, "unmatched"


def classify(out_dir=None):
    """Match what is on disk against the curated list."""
    out_dir = out_dir or OUT_DIR
    tracks, by_pair, by_title = load_playlist()
    items = scan(out_dir)
    matched, unmatched, seen = [], [], set()
    for item in items:
        track, how = match_file(item, by_pair, by_title)
        if track is None:
            unmatched.append(item)
            continue
        matched.append((item, track, how))
        seen.add(track["index"])
    # YouTube titles carry suffixes ("Blue Calx (#13)"), so a file title that
    # prefixes exactly one track by the same artist is that track.
    by_artist = {}
    for track in tracks:
        by_artist.setdefault(norm(track.get("artist")), []).append(track)
    for item in list(unmatched):
        want = norm(item["title"])
        if len(want) <= 3:
            continue
        candidates = [
            track
            for track in by_artist.get(norm(item["artist"]), [])
            if norm(track.get("song")).startswith(want)
        ]
        if len(candidates) != 1 or candidates[0]["index"] in seen:
            continue
        unmatched.remove(item)
        matched.append((item, candidates[0], "prefix"))
        seen.add(candidates[0]["index"])
    return tracks, items, matched, unmatched, seen


def read_index(path):
    if not os.path.exists(path):
        return []
    with open(path, encoding="utf-8-sig", newline="") as fh:
        return list(csv.DictReader(fh))


def write_index(path, rows):
    with open(path, "w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=INDEX_FIELDS)
        writer.writeheader()
        writer.writerows(rows)


def index_row(item, track):
    """One _index.csv row for a track that is already on disk (state 1)."""
    length = int((track.get("duration_ms") or 0) / 1000)
    return {
        "filepath": "./" + item["name"],
        "artist": track.get("artist", ""),
        "album": track.get("album", ""),
        "title": track.get("song", ""),
        "length": length,
        "tracktype": 0,
        "state": 1,
        "failurereason": 0,
    }


def rebuild(quiet=False):
    """Rewrite _index.csv from the files on disk so sockseek skips them."""
    index_path = os.path.join(OUT_DIR, "_index.csv")
    previous = [row for row in read_index(index_path) if row.get("state") == "2"]
    tracks, items, matched, unmatched, seen = classify()
    rows = [index_row(item, track) for item, track, _how in matched]
    known = {(norm(row["artist"]), norm(row["title"])) for row in rows}
    for row in previous:
        if (norm(row.get("artist")), norm(row.get("title"))) not in known:
            rows.append({field: row.get(field, "") for field in INDEX_FIELDS})
    write_index(index_path, rows)
    if not quiet:
        print(
            "index rebuilt: %d rows from %d audio files "
            "(%d files not on the list)" % (len(rows), len(items), len(unmatched))
        )
    return seen


def human(size):
    return "%.1f GB" % (size / float(1 << 30))


def status():
    tracks, items, matched, unmatched, seen = classify()
    total = len(tracks)
    size = sum(item["size"] for item in items)
    partial = [
        name
        for name in os.listdir(OUT_DIR)
        if name.lower().endswith(".incomplete") and not name.startswith("._")
    ]
    junk = sum(os.path.getsize(os.path.join(OUT_DIR, name)) for name in partial)
    free = shutil.disk_usage(OUT_DIR).free
    pid = running_pid()
    print("folder       %s" % OUT_DIR)
    print("index        %s" % os.path.join(OUT_DIR, "_index.csv"))
    print("files        %d audio, %s" % (len(items), human(size)))
    print("list         %d tracks" % total)
    print("  have       %d  (%.1f%%)" % (len(seen), 100.0 * len(seen) / total))
    print("  to get     %d" % (total - len(seen)))
    print("unmatched    %d files not on the list" % len(unmatched))
    print("leftovers    %d *.incomplete, %s (songs clean)" % (len(partial), human(junk)))
    print("disk free    %s" % human(free))
    print("running      %s" % ("yes (pid %s)" % pid if pid else "no"))
    for item in unmatched[:8]:
        print("  ? %-40s | %s | %s" % (item["name"][:40], item["artist"][:16], item["title"][:20]))


def running_pid():
    try:
        with open(PID_FILE, encoding="utf-8") as fh:
            pid = int(fh.read().strip())
    except (OSError, ValueError):
        return None
    try:
        os.kill(pid, 0)
    except OSError:
        return None
    return pid


def sync_command(offset):
    """The verified chunk recipe: --extra must stay last, one search at a time."""
    return [
        sys.executable,
        os.path.join(REPO, "tools", "soulseek-dl", "sync.py"),
        "--playlist", PLAYLIST,
        "--mp3-320",
        "--limit", str(CHUNK),
        # --extra is nargs=REMAINDER: every sockseek flag has to follow it.
        "--extra",
        "--offset", str(offset),
        "--concurrent-jobs", str(JOBS),
        "--concurrent-searches", "1",
    ]


def go(background=False):
    if background:
        with open(LOG_PATH, "w", encoding="utf-8") as log:
            child = subprocess.Popen(
                [sys.executable, os.path.abspath(__file__), "go"],
                stdout=log,
                stderr=subprocess.STDOUT,
                start_new_session=True,
            )
        # the child writes PID_FILE itself; writing it here would make it
        # think another run owns the download and exit immediately.
        print("started pid %d, log %s (songs status / songs stop)" % (child.pid, LOG_PATH))
        return 0
    pid = running_pid()
    if pid:
        print("already running (pid %s) - songs stop first" % pid)
        return 1
    with open(PID_FILE, "w", encoding="utf-8") as fh:
        fh.write(str(os.getpid()))
    try:
        seen = rebuild()
        total = len(load_playlist()[0])
        if len(seen) >= total:
            print("nothing left: %d/%d already on disk" % (len(seen), total))
            return 0
        print("%d/%d on disk - resuming in chunks of %d" % (len(seen), total, CHUNK))
        for start in range(0, total, CHUNK):
            print("\n=== tracks %d-%d ===" % (start + 1, start + CHUNK), flush=True)
            subprocess.run(sync_command(start), cwd=REPO, check=False)
        print("\ndone - rebuilding the index from what landed")
        rebuild()
        return 0
    except KeyboardInterrupt:
        print("\ninterrupted - `songs go` resumes from the files")
        return 130
    finally:
        try:
            os.remove(PID_FILE)
        except OSError:
            pass


def stop():
    pid = running_pid()
    if pid:
        try:
            os.killpg(os.getpgid(pid), signal.SIGTERM)
        except OSError:
            pass
    for pattern in ("sockseek .*sockseek-tracks", "sync.py --playlist .*playlist.json"):
        subprocess.run(["pkill", "-f", pattern], check=False)
    try:
        os.remove(PID_FILE)
    except OSError:
        pass
    time.sleep(1)
    alive = subprocess.run(
        ["pgrep", "-f", "sockseek .*sockseek-tracks"],
        stdout=subprocess.DEVNULL,
        check=False,
    )
    print("stopped" if alive.returncode else "still running - songs stop again")
    return 0 if alive.returncode else 1


def clean():
    removed = freed = 0
    for name in os.listdir(OUT_DIR):
        if name.startswith("._") or name.lower().endswith(".incomplete"):
            path = os.path.join(OUT_DIR, name)
            try:
                freed += os.path.getsize(path)
                os.remove(path)
                removed += 1
            except OSError:
                pass
    print("removed %d leftovers, %s" % (removed, human(freed)))
    return 0


def main(argv=None):
    parser = argparse.ArgumentParser(
        prog="songs", description="control the r/RedScarePodMusic download project"
    )
    parser.add_argument(
        "command",
        nargs="?",
        default="status",
        choices=["status", "go", "stop", "rebuild", "clean"],
    )
    parser.add_argument("-b", "--background", action="store_true", help="run go detached")
    args = parser.parse_args(argv)
    if not os.path.isdir(OUT_DIR):
        parser.error("output folder not found: %s" % OUT_DIR)
    if args.command == "status":
        status()
        return 0
    if args.command == "go":
        return go(args.background)
    if args.command == "rebuild":
        rebuild()
        return 0
    if args.command == "stop":
        return stop()
    return clean()


if __name__ == "__main__":
    sys.exit(main())
