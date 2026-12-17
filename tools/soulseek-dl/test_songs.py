#!/usr/bin/env python3
"""Tests for songs.py (stdlib unittest, no network, no Sockseek needed).

Run with:
    python3 -m unittest discover -s tools/soulseek-dl -p 'test_*.py' -v
"""

import json
import os
import shutil
import sys
import tempfile
import unittest
from unittest import mock

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import songs  # noqa: E402

TRACKS = [
    {
        "index": 1,
        "song": "Blue Calx (#13)",
        "artist": "Aphex Twin",
        "album": "Selected Ambient Works",
        "duration_ms": 400000,
    },
    {"index": 2, "song": "Drown", "artist": "The Smashing Pumpkins", "duration_ms": 270000},
    {"index": 3, "song": "Pretend", "artist": "Alex G", "duration_ms": 200000},
    {"index": 4, "song": "Pretend", "artist": "Someone Else", "duration_ms": 210000},
]


def write_playlist(directory):
    path = os.path.join(directory, "playlist.json")
    with open(path, "w", encoding="utf-8") as handle:
        json.dump({"playlist": {"name": "test"}, "tracks": TRACKS}, handle)
    return path


class TextTest(unittest.TestCase):
    def test_norm_folds_accents_and_punctuation(self):
        self.assertEqual(songs.norm("Aguas De Marco"), "aguas de marco")
        self.assertEqual(songs.norm("Águas De Março!"), "aguas de marco")
        self.assertEqual(songs.norm("  WHY'D  Ya  Do It "), "why d ya do it")
        self.assertEqual(songs.norm(""), "")

    def test_guess_from_filename_drops_track_number(self):
        self.assertEqual(
            songs.guess_from_filename("06 The Brian Jonestown Massacre - Anenome.mp3"),
            ("The Brian Jonestown Massacre", "Anenome"),
        )
        self.assertEqual(songs.guess_from_filename("01-08 Jolene.mp3"), ("", "Jolene"))

    def test_clean_title_unwedges_artist(self):
        self.assertEqual(songs.clean_title("01 - Ska-P - Senor Matanza", "Ska-P"), "Senor Matanza")
        self.assertEqual(songs.clean_title("01 Jolene", "Holly Herndon"), "Jolene")
        self.assertEqual(songs.clean_title("Melody", "Serge Gainsbourg"), "Melody")


class MatchingTest(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp()
        self.playlist = write_playlist(self.dir)
        self.tracks, self.by_pair, self.by_title = songs.load_playlist(self.playlist)

    def tearDown(self):
        shutil.rmtree(self.dir, ignore_errors=True)

    def test_load_playlist_counts_tracks(self):
        self.assertEqual(len(self.tracks), 4)
        self.assertEqual(len(self.by_title["pretend"]), 2)

    def test_tags_pair_wins(self):
        item = {"name": "x.mp3", "artist": "Aphex Twin", "title": "Blue Calx #13"}
        track, how = songs.match_file(item, self.by_pair, self.by_title)
        self.assertEqual((track["index"], how), (1, "tags"))

    def test_unique_title_matches_any_artist(self):
        item = {"name": "x.mp3", "artist": "Some Uploader", "title": "Drown"}
        track, how = songs.match_file(item, self.by_pair, self.by_title)
        self.assertEqual((track["index"], how), (2, "title"))

    def test_filename_pair_rescues_an_ambiguous_title(self):
        item = {"name": "Alex G - Pretend.mp3", "artist": "", "title": "Pretend"}
        track, how = songs.match_file(item, self.by_pair, self.by_title)
        self.assertEqual((track["index"], how), (3, "filename"))

    def test_unknown_track_stays_unmatched(self):
        item = {"name": "mystery.mp3", "artist": "Nobody", "title": "Pretend"}
        track, how = songs.match_file(item, self.by_pair, self.by_title)
        self.assertIsNone(track)
        self.assertEqual(how, "unmatched")


class TempOutMixin(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp()
        self.out = os.path.join(self.dir, "out")
        os.makedirs(self.out)
        self.index = os.path.join(self.out, "_index.csv")
        self.playlist = write_playlist(self.dir)
        self.patchers = [
            mock.patch.object(songs, "PLAYLIST", self.playlist),
            mock.patch.object(songs, "OUT_DIR", self.out),
        ]
        for patcher in self.patchers:
            patcher.start()

    def tearDown(self):
        for patcher in self.patchers:
            patcher.stop()
        shutil.rmtree(self.dir, ignore_errors=True)

    def touch(self, name):
        with open(os.path.join(self.out, name), "wb") as handle:
            handle.write(b"not really audio")


class ClassifyTest(TempOutMixin):
    def test_prefix_match_finds_the_youtube_suffixed_track(self):
        self.touch("Aphex Twin - Blue Calx.mp3")
        tracks, items, matched, unmatched, seen = songs.classify()
        self.assertEqual(len(items), 1)
        self.assertEqual(seen, {1})
        self.assertEqual(matched[0][2], "prefix")

    def test_dot_underscore_and_incomplete_files_are_ignored(self):
        self.touch("._Aphex Twin - Blue Calx.mp3")
        self.touch("half.mp3.incomplete")
        self.assertEqual(songs.scan(self.out), [])


class RebuildTest(TempOutMixin):
    def test_rebuild_writes_state_one_rows_for_files_on_disk(self):
        self.touch("Aphex Twin - Blue Calx.mp3")
        self.touch("Alex G - Pretend.mp3")
        songs.rebuild(quiet=True)
        rows = songs.read_index(self.index)
        self.assertEqual(len(rows), 2)
        self.assertEqual({row["state"] for row in rows}, {"1"})
        self.assertEqual(
            {row["filepath"] for row in rows},
            {"./Aphex Twin - Blue Calx.mp3", "./Alex G - Pretend.mp3"},
        )
        self.assertEqual({row["title"] for row in rows}, {"Blue Calx (#13)", "Pretend"})

    def test_rebuild_is_idempotent(self):
        self.touch("Alex G - Pretend.mp3")
        songs.rebuild(quiet=True)
        first = songs.read_index(self.index)
        songs.rebuild(quiet=True)
        self.assertEqual(songs.read_index(self.index), first)

    def test_rebuild_keeps_previous_failures(self):
        self.touch("Alex G - Pretend.mp3")
        row = {
            "filepath": "",
            "artist": "Nobody",
            "album": "",
            "title": "Ghost",
            "length": "200",
            "tracktype": "0",
            "state": "2",
            "failurereason": "1",
        }
        songs.write_index(self.index, [row])
        songs.rebuild(quiet=True)
        states = {row["title"]: row["state"] for row in songs.read_index(self.index)}
        self.assertEqual(states["Ghost"], "2")


class CleanTest(TempOutMixin):
    def test_clean_removes_leftovers_but_keeps_audio(self):
        self.touch("._Aphex Twin - Blue Calx.mp3")
        self.touch("half.mp3.incomplete")
        self.touch("Alex G - Pretend.mp3")
        self.assertEqual(songs.clean(), 0)
        self.assertEqual(sorted(os.listdir(self.out)), ["Alex G - Pretend.mp3"])


class RunningPidTest(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp()
        self.pid_file = os.path.join(self.dir, "songs.pid")
        self.patcher = mock.patch.object(songs, "PID_FILE", self.pid_file)
        self.patcher.start()

    def tearDown(self):
        self.patcher.stop()
        shutil.rmtree(self.dir, ignore_errors=True)

    def test_live_pid_is_reported(self):
        with open(self.pid_file, "w", encoding="utf-8") as handle:
            handle.write(str(os.getpid()))
        self.assertEqual(songs.running_pid(), os.getpid())

    def test_stale_pid_file_is_ignored(self):
        with open(self.pid_file, "w", encoding="utf-8") as handle:
            handle.write("999999")
        self.assertIsNone(songs.running_pid())

    def test_garbage_pid_file_is_ignored(self):
        with open(self.pid_file, "w", encoding="utf-8") as handle:
            handle.write("nope")
        self.assertIsNone(songs.running_pid())


class SyncCommandTest(unittest.TestCase):
    def test_sockseek_flags_follow_extra(self):
        cmd = songs.sync_command(1000)
        self.assertLess(cmd.index("--extra"), cmd.index("--offset"))
        self.assertEqual(cmd[cmd.index("--offset") + 1], "1000")
        self.assertEqual(cmd[cmd.index("--limit") + 1], str(songs.CHUNK))
        self.assertEqual(cmd[-1], "1")


if __name__ == "__main__":
    unittest.main(verbosity=2)
