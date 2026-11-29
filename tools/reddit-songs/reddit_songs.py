#!/usr/bin/env python3
"""
reddit_songs.py - collect every song ever posted to a subreddit.

    r/RedScarePodMusic (Arctic Shift archive API, full history)
            |  every post, every youtube link
            v
    out/posts.json -> yt-dlp --skip-download (real title + duration, cached)
            |  "Artist - Title" parsing, noise stripping
            v
    out/playlist.json  <- the same format tools/spotify-playlist exports
            |  python3 tools/soulseek-dl/sync.py --playlist out/playlist.json
            v
    sockseek-tracks.csv -> Sockseek -> ~/Music/...

Reddit's own /r/<sub>/new.json only pages back ~1000 posts and 403s without
OAuth, so the history comes from Arctic Shift (a public Reddit archive). It
returns posts, not audio: this tool only ever collects *links and titles*.
Audio comes from Soulseek, via sync.py.

Usage
-----
    # 1. collect + write playlist.json (network: archive API + yt-dlp)
    python3 tools/reddit-songs/reddit_songs.py

    # fast, no yt-dlp: titles only, no durations (weaker Soulseek matching)
    python3 tools/reddit-songs/reddit_songs.py --no-enrich

    # smaller sample
    python3 tools/reddit-songs/reddit_songs.py --limit 50

    # 2. download through the existing pipeline
    python3 tools/reddit-songs/reddit_songs.py --sync --mp3-320

Setup
-----
yt-dlp is optional but strongly recommended: it supplies the track *duration*,
which sync.py passes to Sockseek's length matcher (+/- 3 s by default), and the
real video title for posts with joke titles. It must not download anything -
the tool always calls it with --skip-download.
"""

from __future__ import annotations

import argparse
import glob
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent import futures
from typing import Callable, Dict, List, Optional, Sequence, Tuple

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
TOOLS_DIR = os.path.dirname(SCRIPT_DIR)
SYNC_SCRIPT = os.path.join(TOOLS_DIR, "soulseek-dl", "sync.py")
OUT_DIR = os.path.join(SCRIPT_DIR, "out")
DEFAULT_JSON = os.path.join(OUT_DIR, "playlist.json")
DEFAULT_POSTS = os.path.join(OUT_DIR, "posts.json")
DEFAULT_CACHE = os.path.join(OUT_DIR, "yt-cache.json")

DEFAULT_SUBREDDIT = "RedScarePodMusic"
API_URL = "https://arctic-shift.photon-reddit.com/api/posts/search"
API_FIELDS = "id,title,url,created_utc,selftext"
USER_AGENT = "b-mono-tools/1.0 (personal music archiver)"
PAGE_LIMIT = 100  # hard maximum the API allows for /posts/search
# The archive answers 422 {"error": "Timeout. Maybe slow down a bit"} when a
# scan is too fast, so it has to be retried like a 429, just with a longer wait.
RETRY_STATUSES = (422, 429, 500, 502, 503, 504)
PAGE_PAUSE = 1.0  # seconds between pages; 0.2 is enough to get throttled

YTDLP_TEMPLATE = "%(id)s\t%(duration)s\t%(title)s\t%(uploader)s"

# youtube.com/watch?v=ID, youtu.be/ID, /shorts/ID, /embed/ID, /live/ID
URL_RE = re.compile(r"https?://[^\s<>\"'`)\]]+")
YT_ID_RE = re.compile(r"^[A-Za-z0-9_-]{11}$")
YT_HOSTS = ("youtube.com", "youtube-nocookie.com")
YT_PATHS = ("shorts", "embed", "live", "v")
SEPARATOR_RE = re.compile(r"\s+[-\u2013\u2014]+\s+")
BRACKET_RE = re.compile(r"[\(\[]([^\)\]]{1,60})[\)\]]")
YEAR_RE = re.compile(r"^(?:19|20)\d{2}$")
# trailing upload quality tags: "Windowlicker 1080p HD", "Song (HQ)" is handled
# by the bracket pass, this catches the bare suffix form
RESOLUTION_RE = re.compile(
    r"(?:[\s\-–—|,/]+(?:2160p|1440p|1080p\d*|720p|480p|360p|4k|8k|uhd|hd|hq))+\s*$",
    re.IGNORECASE,
)
# "NEPHICIDE by JOGGER" -> artist JOGGER, song NEPHICIDE
BY_RE = re.compile(r"^(?P<song>.{2,80}?)\s+by\s+(?P<artist>.{2,40})$", re.IGNORECASE)
# "Jeff Buckley: Dido's Lament" -> artist Jeff Buckley, song Dido's Lament
COLON_RE = re.compile(r"^(?P<artist>[^:]{2,40}):\s+(?P<song>.{2,80})$")
# right-hand sides of "X by Y" that are English, not a band name
BY_STOPWORDS = {
    "me",
    "you",
    "us",
    "him",
    "her",
    "them",
    "it",
    "the",
    "a",
    "an",
    "myself",
    "day",
    "night",
    "design",
    "numbers",
    "death",
    "accident",
    "default",
    "mistake",
    "choice",
    "storm",
    "nature",
    "hand",
}
UPLOADER_NOISE_RE = re.compile(r"\s*[-–—]\s*topic$", re.IGNORECASE)
# yt-dlp's stand-in title for a video it could not read (private/deleted/geo)
PLACEHOLDER_TITLE_RE = re.compile(r"^youtube video #", re.IGNORECASE)

# Bracketed fragments that are packaging, not part of the song name.
NOISE_EXACT = {
    "audio",
    "video",
    "mv",
    "m/v",
    "hd",
    "hq",
    "4k",
    "720p",
    "1080p",
    "lyrics",
    "lyric video",
    "official",
    "official video",
    "official audio",
    "official music video",
    "official visualizer",
    "music video",
    "full album",
    "full ep",
    "album version",
    "album",
    "explicit",
    "clean",
    "remastered",
    "remaster",
    "youtube",
}
NOISE_SUBSTRINGS = (
    "official",
    "lyric",
    "visuali",
    "promo",
    "remaster",
    "out now",
    "free download",
    "audio only",
    "recommended by",
    "prod.",
)


class RedditSongsError(Exception):
    """Fatal, user-facing error."""


def log(message: str) -> None:
    sys.stderr.write("  %s\n" % message)
    sys.stderr.flush()


# --------------------------------------------------------------------------- #
# links
# --------------------------------------------------------------------------- #


def youtube_id(url: str) -> Optional[str]:
    """Extract the 11-character video id from any youtube URL shape."""
    if not url:
        return None
    try:
        parts = urllib.parse.urlparse(url.strip())
    except ValueError:
        return None
    host = parts.netloc.lower()
    for prefix in ("www.", "m.", "music."):
        if host.startswith(prefix):
            host = host[len(prefix):]
    video = None
    if host == "youtu.be":
        video = parts.path.strip("/").split("/")[0]
    elif host in YT_HOSTS:
        if parts.path.rstrip("/") == "/watch":
            video = urllib.parse.parse_qs(parts.query).get("v", [None])[0]
        else:
            segments = [s for s in parts.path.split("/") if s]
            if len(segments) > 1 and segments[0] in YT_PATHS:
                video = segments[1]
    if video and YT_ID_RE.match(video):
        return video
    return None


def extract_links(text: str) -> List[str]:
    """Every http(s) URL in text, in order, deduplicated."""
    seen: List[str] = []
    for match in URL_RE.findall(text or ""):
        if match not in seen:
            seen.append(match)
    return seen


def is_reddit_url(url: str) -> bool:
    host = urllib.parse.urlparse(url or "").netloc.lower()
    return host.endswith("reddit.com") or host.endswith("redd.it")


# --------------------------------------------------------------------------- #
# titles -> artist / song
# --------------------------------------------------------------------------- #


def _is_noise(fragment: str) -> bool:
    text = fragment.strip().strip("-–—:,. ").lower()
    if not text:
        return True
    if text in NOISE_EXACT:
        return True
    if YEAR_RE.match(text):
        # "Song (1978)" is almost always a release year, not part of the title
        return True
    return any(needle in text for needle in NOISE_SUBSTRINGS)


def clean_title(text: str) -> str:
    """Strip packaging noise: [Official Video], (Remastered), (1978), quotes."""
    cleaned = text or ""
    cleaned = URL_RE.sub(" ", cleaned)
    previous = None
    while previous != cleaned:
        previous = cleaned
        cleaned = BRACKET_RE.sub(lambda m: "" if _is_noise(m.group(1)) else m.group(0), cleaned)
    cleaned = cleaned.replace("|", " ").replace("’", "'").replace("”", '"').replace("“", '"')
    cleaned = cleaned.replace('"', "")
    cleaned = re.sub(r"\s+", " ", cleaned).strip(" -–—:,.~/")
    trimmed = RESOLUTION_RE.sub("", cleaned).strip(" -–—:,.~/")
    if trimmed:
        cleaned = trimmed
    return cleaned


def parse_title(text: str) -> Tuple[Optional[str], str, str]:
    """'Artist - Song (Official Video)' -> ('Artist', 'Song', '').

    Only splits on a spaced dash; everything after the first dash stays in the
    song, minus trailing noise segments ("- 1978", "- Album Version", ...).
    A dashless "Song by Artist" is split the other way round, but only when the
    right-hand side reads like a name (so "Stand by Me" stays a song title).
    Returns artist None when the title has no artist/song separator.
    """
    cleaned = clean_title(text)
    if not cleaned:
        return None, "", ""
    parts = SEPARATOR_RE.split(cleaned)
    if len(parts) < 2:
        by_match = BY_RE.match(cleaned)
        if by_match:
            by_artist = by_match.group("artist").strip(" -–—:,.~'")
            by_song = by_match.group("song").strip(" -–—:,.~'")
            if (
                by_song
                and by_artist
                and by_artist.lower() not in BY_STOPWORDS
                and len(by_artist.replace(" ", "")) >= 4
                and looks_like_name(by_artist)
                and not looks_like_sentence(by_song)
            ):
                return by_artist, by_song, ""
        colon_match = COLON_RE.match(cleaned)
        if colon_match:
            colon_artist = colon_match.group("artist").strip(" -–—,.~'")
            colon_song = colon_match.group("song").strip(" -–—,.~'")
            if colon_song and looks_like_name(colon_artist):
                colon_song = clean_title(colon_song)
                if colon_song:
                    return colon_artist, colon_song, ""
        return None, cleaned, ""
    artist = parts[0].strip(" -–—:,.~")
    song_parts = [part.strip(" -–—:,.~") for part in parts[1:]]
    while len(song_parts) > 1 and _is_noise(song_parts[-1]):
        song_parts.pop()
    song = " - ".join(part for part in song_parts if part)
    if not artist or not song:
        return None, cleaned, ""
    return artist, song, ""


def uploader_artist(uploader: str) -> Optional[str]:
    """Only trust YouTube's auto-generated "<Artist> - Topic" channels."""
    text = (uploader or "").strip()
    if not text or text.upper() == "NA":
        return None
    if UPLOADER_NOISE_RE.search(text):
        artist = UPLOADER_NOISE_RE.sub("", text).strip()
        return artist or None
    return None


# --------------------------------------------------------------------------- #
# the archive (Arctic Shift, because reddit.com/*.json is OAuth-only + 1000 cap)
# --------------------------------------------------------------------------- #


def _http_json(url: str, timeout: int = 60, attempts: int = 6,
               sleep: Callable[[float], None] = time.sleep) -> dict:
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    last_error: Optional[Exception] = None
    for attempt in range(attempts):
        try:
            with urllib.request.urlopen(request, timeout=timeout) as response:
                return json.loads(response.read().decode("utf-8"))
        except urllib.error.HTTPError as exc:
            last_error = exc
            if exc.code not in RETRY_STATUSES:
                break
            wait = 2 ** (attempt + 1)
            if exc.code == 422:
                # {"data":null,"error":"Timeout. Maybe slow down a bit"}
                try:
                    detail = exc.read().decode("utf-8", "replace")[:200]
                except OSError:
                    detail = ""
                last_error = RedditSongsError("%s %s" % (exc, detail))
                wait = max(wait, 5 * (attempt + 1))
            reset = exc.headers.get("X-RateLimit-Reset") if exc.headers else None
            if reset and reset.isdigit():
                wait = max(wait, int(reset))
            log("archive API said %s - retrying in %ss" % (exc.code, wait))
            sleep(wait)
        except (urllib.error.URLError, OSError, ValueError) as exc:
            last_error = exc
            wait = 2 ** (attempt + 1)
            log("archive API error (%s) - retrying in %ss" % (exc, wait))
            sleep(wait)
    raise RedditSongsError("archive API request failed: %s" % last_error)


def fetch_posts(
    subreddit: str,
    *,
    http: Optional[Callable[[dict], dict]] = None,
    after: Optional[str] = None,
    before: Optional[str] = None,
    page_limit: int = PAGE_LIMIT,
    pause: float = PAGE_PAUSE,
    sleep: Callable[[float], None] = time.sleep,
    on_page: Optional[Callable[[int, int, int], None]] = None,
    max_pages: Optional[int] = None,
) -> List[dict]:
    """Walk a subreddit's whole post history, oldest first.

    Pagination is `after=<created_utc of the last post> - 1`: the one-second
    overlap cannot skip posts that share the boundary timestamp, and duplicates
    are dropped by id. Stops when a page adds nothing new.
    """
    if http is None:
        def http(params: dict) -> dict:  # noqa: F811 - closure over _http_json
            url = API_URL + "?" + urllib.parse.urlencode(params)
            return _http_json(url, sleep=sleep)

    posts: List[dict] = []
    seen = set()
    cursor = after
    page = 0
    while True:
        params = {
            "subreddit": subreddit,
            "limit": page_limit,
            "sort": "asc",
            "fields": API_FIELDS,
        }
        if cursor is not None:
            params["after"] = cursor
        if before is not None:
            params["before"] = before

        data = http(params).get("data") or []
        page += 1
        if not data:
            break

        fresh = [item for item in data if item.get("id") not in seen]
        for item in fresh:
            seen.add(item.get("id"))
        posts.extend(fresh)
        if on_page is not None:
            on_page(page, len(posts), int(data[-1].get("created_utc") or 0))
        if not fresh or (max_pages is not None and page >= max_pages):
            break
        if len(data) < page_limit:
            break

        last = max(int(item.get("created_utc") or 0) for item in data)
        if last <= 0:
            break
        cursor = last - 1
        sleep(pause)
    return posts


def load_posts_file(path: str) -> List[dict]:
    """Read a posts.json written earlier (or a raw archive API response)."""
    if not os.path.isfile(path):
        raise RedditSongsError(
            "no posts file at %s\n"
            "  run without --from-json to fetch from the archive API" % path
        )
    with open(path, encoding="utf-8") as handle:
        try:
            payload = json.load(handle)
        except ValueError as exc:
            raise RedditSongsError("%s is not valid JSON: %s" % (path, exc)) from None
    if isinstance(payload, dict):
        payload = payload.get("posts") or payload.get("data") or []
    if not isinstance(payload, list):
        raise RedditSongsError("%s does not contain a list of posts" % path)
    return payload


def save_posts_file(path: str, subreddit: str, posts: Sequence[dict]) -> str:
    directory = os.path.dirname(os.path.abspath(path))
    if directory and not os.path.isdir(directory):
        os.makedirs(directory, exist_ok=True)
    with open(path, "w", encoding="utf-8") as handle:
        json.dump(
            {
                "subreddit": subreddit,
                "fetched_at": int(time.time()),
                "count": len(posts),
                "posts": list(posts),
            },
            handle,
            ensure_ascii=False,
        )
    return path


# --------------------------------------------------------------------------- #
# posts -> candidate records (one per youtube video / music link)
# --------------------------------------------------------------------------- #


def collect_records(posts: Sequence[dict], *, include_other: bool = False):
    """One record per unique youtube video, optionally one per other music link."""
    records: List[dict] = []
    seen_videos = set()
    seen_urls = set()
    stats = {
        "posts": len(posts),
        "youtube_links": 0,
        "unique_videos": 0,
        "other_links": 0,
        "posts_without_music": 0,
    }
    for post in posts:
        post_id = post.get("id") or ""
        title = post.get("title") or ""
        post_url = post.get("url") or ""
        urls = [post_url] + extract_links(title)
        if is_reddit_url(post_url):
            # self / crosspost: the music link often lives in the body
            urls += extract_links(post.get("selftext") or "")

        videos: List[str] = []
        for url in urls:
            video = youtube_id(url)
            if video and video not in videos:
                videos.append(video)
        if videos:
            stats["youtube_links"] += len(videos)
            for video in videos:
                if video in seen_videos:
                    continue
                seen_videos.add(video)
                records.append(
                    {
                        "reddit_id": post_id,
                        "title": title,
                        "url": "https://www.youtube.com/watch?v=%s" % video,
                        "youtube_id": video,
                        "source": "youtube",
                        "created_utc": post.get("created_utc"),
                    }
                )
            continue

        other = next(
            (
                url
                for url in urls
                if url.startswith("http") and not is_reddit_url(url) and url not in seen_urls
            ),
            None,
        )
        if include_other and other:
            seen_urls.add(other)
            stats["other_links"] += 1
            records.append(
                {
                    "reddit_id": post_id,
                    "title": title,
                    "url": other,
                    "youtube_id": None,
                    "source": urllib.parse.urlparse(other).netloc.lower() or "link",
                    "created_utc": post.get("created_utc"),
                }
            )
            continue
        stats["posts_without_music"] += 1

    stats["unique_videos"] = len(seen_videos)
    return records, stats



# --------------------------------------------------------------------------- #
# yt-dlp: metadata only, never audio
# --------------------------------------------------------------------------- #


def build_enrich_command(ytdlp: str, batch_file: str, template: str = YTDLP_TEMPLATE) -> List[str]:
    return [
        ytdlp,
        "--skip-download",
        "--ignore-no-formats-error",
        "--no-warnings",
        "--ignore-errors",
        "--no-playlist",
        "--socket-timeout",
        "15",
        "--retries",
        "2",
        "--batch-file",
        batch_file,
        "--print",
        template,
    ]


def parse_enrich_line(line: str) -> Optional[dict]:
    parts = (line or "").rstrip("\n").split("\t")
    if len(parts) < 4:
        return None
    video, duration, title, uploader = (part.strip() for part in parts[:4])
    if not YT_ID_RE.match(video):
        return None
    seconds = None
    try:
        seconds = int(float(duration))
    except ValueError:
        seconds = None
    if seconds is not None and seconds <= 0:
        seconds = None
    return {"duration": seconds, "title": title, "uploader": uploader}


def load_cache(path: str) -> Dict[str, dict]:
    if not os.path.isfile(path):
        return {}
    try:
        with open(path, encoding="utf-8") as handle:
            payload = json.load(handle)
    except ValueError:
        log("ignoring unreadable yt-dlp cache at %s" % path)
        return {}
    return payload if isinstance(payload, dict) else {}


def save_cache(path: str, cache: Dict[str, dict]) -> str:
    directory = os.path.dirname(os.path.abspath(path))
    if directory and not os.path.isdir(directory):
        os.makedirs(directory, exist_ok=True)
    with open(path, "w", encoding="utf-8") as handle:
        json.dump(cache, handle, ensure_ascii=False, indent=0, sort_keys=True)
    return path


def find_ytdlp(explicit: Optional[str]) -> Optional[str]:
    if explicit:
        if os.path.isfile(explicit) and os.access(explicit, os.X_OK):
            return explicit
        raise RedditSongsError("%s is not an executable file" % explicit)
    found = shutil.which("yt-dlp") or shutil.which("youtube-dl")
    if found:
        return found
    candidates = sorted(glob.glob(os.path.expanduser("~/Library/Python/*/bin/yt-dlp")))
    candidates += [
        os.path.expanduser("~/.local/bin/yt-dlp"),
        "/opt/homebrew/bin/yt-dlp",
        "/usr/local/bin/yt-dlp",
    ]
    for candidate in candidates:
        if os.path.isfile(candidate) and os.access(candidate, os.X_OK):
            return candidate
    return None


def enrich_videos(
    videos: Sequence[str],
    *,
    ytdlp: str,
    cache: Dict[str, dict],
    cache_path: Optional[str] = None,
    chunk: int = 50,
    workers: int = 1,
    run: Callable[..., subprocess.CompletedProcess] = subprocess.run,
    on_progress: Optional[Callable[[int, int], None]] = None,
) -> Dict[str, dict]:
    """Fetch duration/title/uploader per video, 50 at a time, cached on disk.

    Each batch is one yt-dlp process; ``workers`` runs that many at once, which
    is the difference between a 2.5 h archive scan and a 40 min one. The cache
    and the progress counter are the only shared state, so they take a lock.
    """
    pending = [video for video in videos if video not in cache]
    if not pending:
        return cache
    batches = [pending[start:start + chunk] for start in range(0, len(pending), chunk)]
    lock = threading.Lock()
    state = {"done": 0}

    def enrich_batch(batch: Sequence[str]) -> None:
        handle = tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False, encoding="utf-8")
        try:
            with handle:
                for video in batch:
                    handle.write("https://www.youtube.com/watch?v=%s\n" % video)
            completed = run(
                build_enrich_command(ytdlp, handle.name),
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                check=False,
            )
            stdout = completed.stdout or b""
            if isinstance(stdout, bytes):
                stdout = stdout.decode("utf-8", "replace")
            found = {}
            for line in stdout.splitlines():
                parsed = parse_enrich_line(line)
                if parsed:
                    found[line.split("\t", 1)[0].strip()] = parsed
        finally:
            if os.path.exists(handle.name):
                os.unlink(handle.name)
        with lock:
            cache.update(found)
            if cache_path:
                save_cache(cache_path, cache)
            state["done"] += len(batch)
            if on_progress is not None:
                on_progress(min(state["done"], len(pending)), len(pending))

    if workers > 1 and len(batches) > 1:
        with futures.ThreadPoolExecutor(max_workers=workers) as pool:
            for _ in pool.map(enrich_batch, batches):
                pass
    else:
        for batch in batches:
            enrich_batch(batch)
    return cache



# --------------------------------------------------------------------------- #
# records -> sync.py's playlist.json
# --------------------------------------------------------------------------- #


def format_duration(seconds: Optional[int]) -> str:
    if not seconds or seconds < 0:
        return ""
    minutes, rest = divmod(int(seconds), 60)
    if minutes >= 60:
        hours, minutes = divmod(minutes, 60)
        return "%d:%02d:%02d" % (hours, minutes, rest)
    return "%d:%02d" % (minutes, rest)


def looks_like_name(text: str) -> bool:
    """'The Be Good Tanyas' yes; 'i know it's basic but ...' no."""
    words = [word for word in (text or "").split() if word]
    if not 1 <= len(words) <= 4:
        return False
    if any(char in text for char in ".,!?;:"):
        return False
    return all(word[0].isupper() or word[0].isdigit() for word in words)


def looks_like_sentence(text: str) -> bool:
    words = [word for word in (text or "").split() if word]
    return len(words) > 4 and any(word[0].islower() for word in words[1:])


def finalize_tracks(
    records: Sequence[dict],
    cache: Dict[str, dict],
    *,
    limit: Optional[int] = None,
) -> List[dict]:
    """Turn records into tracks sync.py can read, preferring the reddit title.

    Post titles are curated ("Drab Majesty - The Foyer"), so they win. When a
    title is a joke or a description, the video's own title is used instead,
    a short Title Case post title can supply the artist, and "<Artist> - Topic"
    channels supply a trustworthy artist as a last resort. Nothing here invents
    an album.
    """
    tracks: List[dict] = []
    seen = set()
    for record in records:
        video = cache.get(record.get("youtube_id") or "") or {}
        video_title = (video.get("title") or "").strip()
        if PLACEHOLDER_TITLE_RE.match(video_title):
            video_title = ""

        post_clean = clean_title(record.get("title") or "")
        artist, song, album = parse_title(record.get("title") or "")
        if not artist and video_title:
            video_artist, video_song, _ = parse_title(video_title)
            if video_artist:
                artist, song = video_artist, video_song
            elif video_song:
                song = video_song
                if post_clean and looks_like_name(post_clean):
                    # "The Be Good Tanyas" / video titled "Littlest Birds"
                    artist = post_clean
        if not artist and video:
            artist = uploader_artist(video.get("uploader") or "")
        if not artist and not video_title and looks_like_sentence(post_clean):
            continue
        if not song:
            continue
        key = ((artist or "").lower(), song.lower())
        if key in seen:
            continue
        seen.add(key)

        seconds = video.get("duration")
        tracks.append(
            {
                "index": len(tracks) + 1,
                "song": song,
                "album": album,
                "artists": [artist] if artist else [],
                "artist": artist or "",
                "duration_ms": int(seconds) * 1000 if seconds else None,
                "duration": format_duration(seconds),
                "source": record.get("source") or "reddit",
                "url": record.get("url") or "",
                "reddit_id": record.get("reddit_id") or "",
            }
        )
        if limit and len(tracks) >= limit:
            break
    return tracks


def build_payload(subreddit: str, tracks: Sequence[dict], stats: dict) -> dict:
    return {
        "playlist": {
            "name": "r/%s" % subreddit,
            "source": "reddit",
            "subreddit": subreddit,
            "url": "https://www.reddit.com/r/%s" % subreddit,
            "generated_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            "posts_scanned": stats.get("posts", 0),
            "videos_found": stats.get("unique_videos", 0),
        },
        "tracks": list(tracks),
    }


def write_payload(path: str, payload: dict) -> str:
    directory = os.path.dirname(os.path.abspath(path))
    if directory and not os.path.isdir(directory):
        os.makedirs(directory, exist_ok=True)
    with open(path, "w", encoding="utf-8") as handle:
        json.dump(payload, handle, ensure_ascii=False, indent=1)
    return path


def sync_command(json_path: str, extra: Sequence[str]) -> List[str]:
    return [sys.executable, SYNC_SCRIPT, "--playlist", json_path] + list(extra)



# --------------------------------------------------------------------------- #
# CLI
# --------------------------------------------------------------------------- #


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="reddit_songs.py",
        description=(
            "Collect every song posted to a subreddit and write a playlist.json "
            "for tools/soulseek-dl/sync.py."
        ),
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog=(
            "examples:\n"
            "  python3 tools/reddit-songs/reddit_songs.py\n"
            "  python3 tools/reddit-songs/reddit_songs.py --no-enrich --limit 25\n"
            "  python3 tools/reddit-songs/reddit_songs.py --from-json out/posts.json\n"
            "  python3 tools/reddit-songs/reddit_songs.py --sync --mp3-320\n\n"
            "every option after --sync is passed straight to sync.py\n"
            "yt-dlp is used with --skip-download: metadata only, never audio"
        ),
    )
    parser.add_argument(
        "--subreddit",
        default=DEFAULT_SUBREDDIT,
        help="subreddit to scan, without r/ (default: %s)" % DEFAULT_SUBREDDIT,
    )
    parser.add_argument(
        "--json",
        default=DEFAULT_JSON,
        dest="json_path",
        help="playlist JSON to write (default: tools/reddit-songs/out/playlist.json)",
    )
    parser.add_argument(
        "--posts",
        default=DEFAULT_POSTS,
        help="cache of the raw archive posts (default: out/posts.json)",
    )
    parser.add_argument(
        "--cache",
        default=DEFAULT_CACHE,
        help="yt-dlp metadata cache (default: out/yt-cache.json)",
    )
    parser.add_argument(
        "--from-json",
        default=None,
        help="read posts from a saved file instead of the archive API",
    )
    parser.add_argument(
        "--refresh",
        action="store_true",
        help="ignore the posts cache and re-fetch the whole subreddit",
    )
    parser.add_argument("--since", default=None, help="only posts after this date (epoch or ISO)")
    parser.add_argument("--until", default=None, help="only posts before this date (epoch or ISO)")
    parser.add_argument(
        "--limit",
        type=int,
        default=None,
        help="write at most N tracks (for a quick test run)",
    )
    parser.add_argument(
        "--include-non-youtube",
        action="store_true",
        help="also emit title-only jobs for bandcamp/spotify/soundcloud/etc. links",
    )
    parser.add_argument(
        "--no-enrich",
        action="store_true",
        help="skip yt-dlp; titles only, no durations",
    )
    parser.add_argument(
        "--ytdlp",
        default=None,
        help="path to yt-dlp (default: PATH, then ~/Library/Python/*/bin)",
    )
    parser.add_argument(
        "--workers",
        type=int,
        default=1,
        metavar="N",
        help="yt-dlp processes to run at once (default 1; 4 is ~4x faster but "
        "more likely to meet YouTube throttling)",
    )
    parser.add_argument(
        "--sync",
        nargs=argparse.REMAINDER,
        help="run sync.py on the result; everything after this flag goes to sync.py",
    )
    parser.add_argument("-q", "--quiet", action="store_true", help="less output")
    return parser



def get_posts(args: argparse.Namespace, logfn: Callable[[str], None]) -> List[dict]:
    if args.from_json:
        posts = load_posts_file(os.path.expanduser(args.from_json))
        logfn("read %d posts from %s" % (len(posts), args.from_json))
        return posts

    posts_path = os.path.expanduser(args.posts)
    if not args.refresh and os.path.isfile(posts_path):
        cached = load_posts_file(posts_path)
        if cached:
            logfn("using %d posts cached in %s (--refresh to re-fetch)" % (len(cached), posts_path))
            return cached

    def on_page(page: int, total: int, last: int) -> None:
        when = time.strftime("%Y-%m-%d", time.gmtime(last)) if last else "?"
        logfn("page %d: %d posts so far (up to %s)" % (page, total, when))

    posts = fetch_posts(args.subreddit, after=args.since, before=args.until, on_page=on_page)
    if not posts:
        raise RedditSongsError(
            "the archive returned no posts for r/%s - check the subreddit name" % args.subreddit
        )
    save_posts_file(posts_path, args.subreddit, posts)
    logfn("saved %d posts to %s" % (len(posts), posts_path))
    return posts


def main(argv: Optional[Sequence[str]] = None) -> int:
    args = build_parser().parse_args(argv)

    def logfn(message: str) -> None:
        if not args.quiet:
            log(message)

    try:
        posts = get_posts(args, logfn)
        records, stats = collect_records(posts, include_other=args.include_non_youtube)
        if args.limit:
            # --limit is a sample switch: don't spend an hour enriching 7k videos
            # to write 25 rows.
            records = records[: args.limit]
        logfn(
            "%d posts -> %d youtube links (%d unique videos), %d other links, "
            "%d posts without a music link"
            % (
                stats["posts"],
                stats["youtube_links"],
                stats["unique_videos"],
                stats["other_links"],
                stats["posts_without_music"],
            )
        )

        cache: Dict[str, dict] = {}
        if args.no_enrich:
            logfn("--no-enrich: no durations, Soulseek length matching will be skipped")
        else:
            ytdlp = find_ytdlp(args.ytdlp)
            if ytdlp is None:
                logfn(
                    "warning: no yt-dlp found - titles only, no durations. "
                    "install it (pip3 install --user -U yt-dlp) or pass --ytdlp"
                )
            else:
                cache = load_cache(os.path.expanduser(args.cache))
                videos = [record["youtube_id"] for record in records if record.get("youtube_id")]
                missing = [video for video in videos if video not in cache]
                logfn(
                    "yt-dlp %s: %d/%d videos cached, fetching %d (%d worker%s)"
                    % (
                        ytdlp,
                        len(videos) - len(missing),
                        len(videos),
                        len(missing),
                        args.workers,
                        "" if args.workers == 1 else "s",
                    )
                )
                enrich_videos(
                    videos,
                    ytdlp=ytdlp,
                    cache=cache,
                    cache_path=os.path.expanduser(args.cache),
                    workers=args.workers,
                    on_progress=lambda done, total: logfn("metadata %d/%d" % (done, total)),
                )

        tracks = finalize_tracks(records, cache, limit=args.limit)
        if not tracks:
            raise RedditSongsError(
                "no usable tracks were found - the subreddit may have no youtube links"
            )

        payload = build_payload(args.subreddit, tracks, stats)
        json_path = os.path.expanduser(args.json_path)
        write_payload(json_path, payload)
        logfn("wrote %d tracks -> %s" % (len(tracks), json_path))

        no_duration = sum(1 for track in tracks if not track.get("duration_ms"))
        if no_duration:
            logfn(
                "%d/%d tracks have no duration - Sockseek ranks those on "
                "artist/title only" % (no_duration, len(tracks))
            )

        if args.sync is not None:
            command = sync_command(json_path, args.sync)
            logfn("running: %s" % " ".join(command))
            return subprocess.run(command, check=False).returncode
        logfn("next: python3 tools/soulseek-dl/sync.py --playlist %s" % json_path)
        return 0
    except RedditSongsError as exc:
        sys.stderr.write("error: %s\n" % exc)
        return 1
    except KeyboardInterrupt:
        sys.stderr.write("\ninterrupted\n")
        return 130
    except OSError as exc:
        sys.stderr.write("error: %s\n" % exc)
        return 1


if __name__ == "__main__":
    sys.exit(main())

