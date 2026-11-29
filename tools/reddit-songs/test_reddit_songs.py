#!/usr/bin/env python3
"""Tests for reddit_songs.py (stdlib unittest, no network, no yt-dlp, no Sockseek).

Run with:
    python3 -m unittest discover -s tools/reddit-songs -p 'test_*.py' -v
"""

import contextlib
import io
import json
import os
import subprocess
import sys
import tempfile
import threading
import time
import unittest
import urllib.error
from unittest import mock

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "soulseek-dl"))

import reddit_songs  # noqa: E402
import sync  # noqa: E402

VIDEO = "dQw4w9WgXcQ"
VIDEO2 = "9bZkp7q19f0"


class YoutubeIdTest(unittest.TestCase):
    def test_watch_url(self):
        self.assertEqual(
            reddit_songs.youtube_id("https://www.youtube.com/watch?v=" + VIDEO), VIDEO
        )

    def test_watch_url_with_extra_params(self):
        url = "https://www.youtube.com/watch?v=%s&list=RD%s&t=42s" % (VIDEO, VIDEO2)
        self.assertEqual(reddit_songs.youtube_id(url), VIDEO)

    def test_short_url(self):
        self.assertEqual(
            reddit_songs.youtube_id("https://youtu.be/%s?si=abc123" % VIDEO), VIDEO
        )

    def test_host_variants(self):
        for host in ("m.youtube.com", "music.youtube.com", "www.youtube-nocookie.com"):
            url = "https://%s/watch?v=%s" % (host, VIDEO)
            self.assertEqual(reddit_songs.youtube_id(url), VIDEO, host)

    def test_path_variants(self):
        for path in ("shorts", "embed", "live", "v"):
            url = "https://www.youtube.com/%s/%s" % (path, VIDEO)
            self.assertEqual(reddit_songs.youtube_id(url), VIDEO, path)

    def test_not_a_video(self):
        for url in (
            "",
            "https://www.youtube.com/@somechannel",
            "https://www.youtube.com/playlist?list=PL123",
            "https://www.reddit.com/r/RedScarePodMusic/comments/abc/x/",
            "https://youtu.be/tooshort",
            "https://youtu.be/%s." % VIDEO,
        ):
            self.assertIsNone(reddit_songs.youtube_id(url), url)


class ExtractLinksTest(unittest.TestCase):
    def test_order_and_dedupe(self):
        text = (
            "check https://youtu.be/%s and https://example.com/a "
            "then https://youtu.be/%s again" % (VIDEO, VIDEO)
        )
        self.assertEqual(
            reddit_songs.extract_links(text),
            ["https://youtu.be/" + VIDEO, "https://example.com/a"],
        )

    def test_trailing_punctuation_kept_out(self):
        self.assertEqual(
            reddit_songs.extract_links("(see https://example.com/x)."),
            ["https://example.com/x"],
        )


class CleanTitleTest(unittest.TestCase):
    def test_strips_packaging_brackets(self):
        for raw in (
            "The Foyer (Official Video)",
            "The Foyer [Official Audio]",
            "The Foyer (Lyric Video)",
            "The Foyer (Remastered 2011)",
            "The Foyer (1978)",
            "The Foyer (Official Visualizer) [HD]",
        ):
            self.assertEqual(reddit_songs.clean_title(raw), "The Foyer", raw)

    def test_keeps_meaningful_brackets(self):
        self.assertEqual(reddit_songs.clean_title("Taal (come)"), "Taal (come)")

    def test_removes_urls_and_pipes(self):
        self.assertEqual(
            reddit_songs.clean_title("Song | https://youtu.be/%s" % VIDEO), "Song"
        )

    def test_smart_quotes(self):
        self.assertEqual(reddit_songs.clean_title("\u201cSong\u201d"), "Song")

    def test_strips_bare_resolution_suffix(self):
        self.assertEqual(reddit_songs.clean_title("Windowlicker 1080p HD"), "Windowlicker")
        self.assertEqual(reddit_songs.clean_title("Windowlicker 4K"), "Windowlicker")
        self.assertEqual(reddit_songs.clean_title("Windowlicker - HQ"), "Windowlicker")

    def test_resolution_suffix_never_empties_a_title(self):
        self.assertEqual(reddit_songs.clean_title("HD"), "HD")


class ParseTitleTest(unittest.TestCase):
    def test_artist_song(self):
        self.assertEqual(
            reddit_songs.parse_title("Drab Majesty - The Foyer"),
            ("Drab Majesty", "The Foyer", ""),
        )

    def test_dash_variants(self):
        self.assertEqual(
            reddit_songs.parse_title("Drab Majesty \u2013 The Foyer"),
            ("Drab Majesty", "The Foyer", ""),
        )
        self.assertEqual(
            reddit_songs.parse_title("Drab Majesty \u2014 The Foyer"),
            ("Drab Majesty", "The Foyer", ""),
        )

    def test_trailing_year_and_noise_dropped(self):
        self.assertEqual(
            reddit_songs.parse_title("Joy Division - Love Will Tear Us Apart - 1980"),
            ("Joy Division", "Love Will Tear Us Apart", ""),
        )
        self.assertEqual(
            reddit_songs.parse_title("Drab Majesty - The Foyer - Album Version"),
            ("Drab Majesty", "The Foyer", ""),
        )

    def test_keeps_second_dash_as_part_of_song(self):
        self.assertEqual(
            reddit_songs.parse_title("Stereolab - French Disko - live"),
            ("Stereolab", "French Disko - live", ""),
        )

    def test_no_separator(self):
        self.assertEqual(
            reddit_songs.parse_title("The Foyer (Official Video)"), (None, "The Foyer", "")
        )

    def test_song_by_artist_is_split_backwards(self):
        self.assertEqual(
            reddit_songs.parse_title("NEPHICIDE by JOGGER"),
            ("JOGGER", "NEPHICIDE", ""),
        )
        self.assertEqual(
            reddit_songs.parse_title("Dreams by Fleetwood Mac"),
            ("Fleetwood Mac", "Dreams", ""),
        )

    def test_by_is_ignored_when_the_right_side_is_not_a_name(self):
        self.assertEqual(reddit_songs.parse_title("Stand by Me"), (None, "Stand by Me", ""))
        self.assertEqual(
            reddit_songs.parse_title("Murder by Death"), (None, "Murder by Death", "")
        )

    def test_colon_separator(self):
        self.assertEqual(
            reddit_songs.parse_title(
                "Jeff Buckley: Dido's Lament (recommended by u/salix_tree on r/redscarepod)"
            ),
            ("Jeff Buckley", "Dido's Lament", ""),
        )

    def test_colon_is_ignored_without_a_name_on_the_left(self):
        self.assertEqual(
            reddit_songs.parse_title("listen: the best song ever made"),
            (None, "listen: the best song ever made", ""),
        )

    def test_only_a_link(self):
        self.assertEqual(reddit_songs.parse_title("https://youtu.be/" + VIDEO), (None, "", ""))

    def test_empty(self):
        self.assertEqual(reddit_songs.parse_title(""), (None, "", ""))
        self.assertEqual(reddit_songs.parse_title("   -  "), (None, "", ""))


class UploaderArtistTest(unittest.TestCase):
    def test_topic_channel(self):
        self.assertEqual(reddit_songs.uploader_artist("Aphex Twin - Topic"), "Aphex Twin")
        self.assertEqual(reddit_songs.uploader_artist("NettwerkMusic - Topic"), "NettwerkMusic")

    def test_other_channels_are_not_artists(self):
        for uploader in ("NettwerkMusic", "Some Uploader", "", "NA"):
            self.assertIsNone(reddit_songs.uploader_artist(uploader), uploader)



POSTS = [
    {
        "id": "p1",
        "title": "Drab Majesty - The Foyer",
        "url": "https://www.youtube.com/watch?v=" + VIDEO,
        "created_utc": 1500000000,
    },
    {
        "id": "p2",
        "title": "same song again",
        "url": "https://youtu.be/" + VIDEO + "?si=x",
        "created_utc": 1500000100,
    },
    {
        "id": "p3",
        "title": "Nadjma - Taal (come)",
        "url": "https://www.reddit.com/r/RedScarePodMusic/comments/p3/x/",
        "selftext": "listen https://youtu.be/" + VIDEO2,
        "created_utc": 1500000200,
    },
    {
        "id": "p4",
        "title": "no link at all",
        "url": "https://www.reddit.com/r/RedScarePodMusic/comments/p4/x/",
        "selftext": "i forgot to post the link",
        "created_utc": 1500000300,
    },
    {
        "id": "p5",
        "title": "bandcamp find https://artist.bandcamp.com/track/song",
        "url": "https://artist.bandcamp.com/track/song",
        "created_utc": 1500000400,
    },
]


class CollectRecordsTest(unittest.TestCase):
    def test_youtube_only(self):
        records, stats = reddit_songs.collect_records(POSTS)
        self.assertEqual([r["youtube_id"] for r in records], [VIDEO, VIDEO2])
        self.assertEqual(records[0]["source"], "youtube")
        self.assertEqual(records[0]["url"], "https://www.youtube.com/watch?v=" + VIDEO)
        self.assertEqual(records[0]["reddit_id"], "p1")
        self.assertEqual(stats["posts"], 5)
        self.assertEqual(stats["youtube_links"], 3)
        self.assertEqual(stats["unique_videos"], 2)
        self.assertEqual(stats["other_links"], 0)
        self.assertEqual(stats["posts_without_music"], 2)

    def test_include_other_links(self):
        records, stats = reddit_songs.collect_records(POSTS, include_other=True)
        self.assertEqual(len(records), 3)
        self.assertEqual(records[-1]["source"], "artist.bandcamp.com")
        self.assertIsNone(records[-1]["youtube_id"])
        self.assertEqual(stats["other_links"], 1)
        self.assertEqual(stats["posts_without_music"], 1)

    def test_youtube_wins_over_other_links_in_same_post(self):
        posts = [
            {
                "id": "p6",
                "title": "https://youtu.be/%s" % VIDEO,
                "url": "https://soundcloud.com/x/y",
            }
        ]
        records, _ = reddit_songs.collect_records(posts, include_other=True)
        self.assertEqual(len(records), 1)
        self.assertEqual(records[0]["source"], "youtube")


class FetchPostsTest(unittest.TestCase):
    """The fake archive mimics Arctic Shift's `after` cursor + limit."""

    def setUp(self):
        self.calls = []
        self.posts = [
            {"id": "t%d" % index, "title": "t", "url": "u", "created_utc": 1000 + index}
            for index in range(250)
        ]

    def fake_http(self, params):
        self.calls.append(dict(params))
        after = int(params.get("after") or 0)
        limit = int(params.get("limit") or 100)
        page = [post for post in self.posts if post["created_utc"] > after][:limit]
        return {"data": page}

    def test_walks_everything_once(self):
        posts = reddit_songs.fetch_posts(
            "RedScarePodMusic", http=self.fake_http, sleep=lambda _s: None
        )
        self.assertEqual(len(posts), 250)
        self.assertEqual(len({post["id"] for post in posts}), 250)
        self.assertGreaterEqual(len(self.calls), 3)
        self.assertEqual(self.calls[0]["sort"], "asc")
        self.assertEqual(self.calls[0]["limit"], 100)
        # one second of cursor overlap so posts sharing a timestamp are not lost
        self.assertNotIn("after", self.calls[0])
        self.assertEqual(self.calls[1]["after"], 1098)

    def test_max_pages_and_progress(self):
        pages = []
        posts = reddit_songs.fetch_posts(
            "RedScarePodMusic",
            http=self.fake_http,
            sleep=lambda _s: None,
            max_pages=2,
            on_page=lambda page, total, last: pages.append((page, total, last)),
        )
        self.assertEqual(len(posts), 199)
        self.assertEqual(len(pages), 2)
        self.assertEqual(pages[0][0], 1)
        self.assertEqual(len({post["id"] for post in posts}), len(posts))

    def test_empty_archive(self):
        posts = reddit_songs.fetch_posts(
            "nope", http=lambda params: {"data": []}, sleep=lambda _s: None
        )
        self.assertEqual(posts, [])


class EnrichTest(unittest.TestCase):
    def test_parse_enrich_line(self):
        parsed = reddit_songs.parse_enrich_line(
            "%s\t338\tDrab Majesty - The Foyer\tDais Records" % VIDEO
        )
        self.assertEqual(parsed["duration"], 338)
        self.assertEqual(parsed["title"], "Drab Majesty - The Foyer")
        self.assertEqual(parsed["uploader"], "Dais Records")

    def test_parse_enrich_line_bad_duration(self):
        parsed = reddit_songs.parse_enrich_line("%s\tNA\tsome title\tNA" % VIDEO)
        self.assertIsNone(parsed["duration"])

    def test_parse_enrich_line_junk(self):
        self.assertIsNone(reddit_songs.parse_enrich_line(""))
        self.assertIsNone(reddit_songs.parse_enrich_line("ERROR: nope"))
        self.assertIsNone(reddit_songs.parse_enrich_line("tooshort\t12\tx\ty"))

    def test_enrich_videos_uses_cache_and_chunks(self):
        batches = []

        def fake_run(command, **kwargs):
            batch_file = command[command.index("--batch-file") + 1]
            with open(batch_file, encoding="utf-8") as handle:
                batches.append(handle.read().split())
            stdout = "%s\t100\tSong A\tArtist - Topic\n%s\t200\tSong B\tChannel\n" % (
                VIDEO,
                VIDEO2,
            )
            return subprocess.CompletedProcess(command, 0, stdout=stdout.encode(), stderr=b"")

        cache = {}
        videos = [VIDEO, VIDEO2, "aaaaaaaaaaa"]
        reddit_songs.enrich_videos(
            videos, ytdlp="/fake/yt-dlp", cache=cache, chunk=2, run=fake_run
        )
        self.assertEqual(len(batches), 2)
        self.assertEqual(
            batches[0],
            [
                "https://www.youtube.com/watch?v=" + VIDEO,
                "https://www.youtube.com/watch?v=" + VIDEO2,
            ],
        )
        self.assertEqual(cache[VIDEO]["duration"], 100)
        self.assertEqual(cache[VIDEO2]["title"], "Song B")

        # cached videos (including ones yt-dlp could not read) are never retried
        cache["aaaaaaaaaaa"] = {"duration": None, "title": "", "uploader": ""}
        calls = []

        def counting_run(command, **kwargs):
            calls.append(command)
            return subprocess.CompletedProcess(command, 0, stdout=b"", stderr=b"")

        reddit_songs.enrich_videos(
            videos, ytdlp="/fake/yt-dlp", cache=cache, run=counting_run
        )
        self.assertEqual(calls, [])

    def test_enrich_videos_with_workers(self):
        """--workers N runs N yt-dlp processes but keeps one honest cache."""
        lock = threading.Lock()
        seen = []

        def slow_run(command, **kwargs):
            batch_file = command[command.index("--batch-file") + 1]
            with open(batch_file, encoding="utf-8") as handle:
                batch = handle.read().split()
            time.sleep(0.01)  # let the batches actually overlap
            lines = []
            for url in batch:
                video = url.rsplit("=", 1)[-1]
                lines.append("%s\t120\tSong %s\tArtist - Topic" % (video, video[:4]))
            with lock:
                seen.extend(batch)
            return subprocess.CompletedProcess(
                command, 0, stdout=("\n".join(lines) + "\n").encode(), stderr=b""
            )

        videos = ["vid%08d" % index for index in range(9)]
        cache = {}
        progress = []
        reddit_songs.enrich_videos(
            videos,
            ytdlp="/fake/yt-dlp",
            cache=cache,
            chunk=3,
            workers=3,
            run=slow_run,
            on_progress=lambda done, total: progress.append((done, total)),
        )
        self.assertEqual(sorted(cache), sorted(videos))
        self.assertTrue(all(entry["duration"] == 120 for entry in cache.values()))
        self.assertEqual(len(seen), 9)  # no video fetched twice
        self.assertEqual(sorted(progress)[-1], (9, 9))

    def test_enrich_command_never_downloads(self):
        command = reddit_songs.build_enrich_command("/fake/yt-dlp", "/tmp/batch.txt")
        self.assertIn("--skip-download", command)
        self.assertIn("--print", command)
        self.assertNotIn("-o", command)
        self.assertNotIn("--extract-audio", command)




def record(title, video_id=VIDEO, source="youtube"):
    return {
        "reddit_id": "p1",
        "title": title,
        "url": "https://www.youtube.com/watch?v=%s" % video_id,
        "youtube_id": video_id,
        "source": source,
        "created_utc": 1500000000,
    }


class FinalizeTracksTest(unittest.TestCase):
    def test_reddit_title_wins(self):
        cache = {VIDEO: {"title": "Drab Majesty - The Foyer (Official Video)", "duration": 357}}
        tracks = reddit_songs.finalize_tracks([record("Drab Majesty - The Foyer")], cache)
        self.assertEqual(len(tracks), 1)
        track = tracks[0]
        self.assertEqual(track["artist"], "Drab Majesty")
        self.assertEqual(track["song"], "The Foyer")
        self.assertEqual(track["album"], "")
        self.assertEqual(track["artists"], ["Drab Majesty"])
        self.assertEqual(track["duration_ms"], 357000)
        self.assertEqual(track["duration"], "5:57")
        self.assertEqual(track["index"], 1)

    def test_joke_title_falls_back_to_video_title(self):
        cache = {VIDEO: {"title": "Type O Negative - All Hallows Eve", "duration": 518}}
        tracks = reddit_songs.finalize_tracks([record("cheesy halloween music")], cache)
        self.assertEqual(
            (tracks[0]["artist"], tracks[0]["song"]),
            ("Type O Negative", "All Hallows Eve"),
        )

    def test_artist_only_post_title_keeps_the_artist(self):
        cache = {
            VIDEO: {
                "title": "Littlest Birds (Official Video)",
                "uploader": "NettwerkMusic",
                "duration": 242,
            }
        }
        tracks = reddit_songs.finalize_tracks([record("The Be Good Tanyas")], cache)
        self.assertEqual(tracks[0]["artist"], "The Be Good Tanyas")
        self.assertEqual(tracks[0]["song"], "Littlest Birds")

    def test_topic_channel_supplies_the_artist(self):
        cache = {
            VIDEO: {
                "title": "i know it's basic but it's really good sleep music",
                "uploader": "Aphex Twin - Topic",
                "duration": 300,
            }
        }
        tracks = reddit_songs.finalize_tracks(
            [record("i know it's basic but it's really good sleep music")], cache
        )
        self.assertEqual(tracks[0]["artist"], "Aphex Twin")

    def test_deleted_video_placeholder_is_dropped(self):
        cache = {VIDEO: {"title": "youtube video #%s" % VIDEO, "uploader": "NA"}}
        tracks = reddit_songs.finalize_tracks(
            [record("have we seen one bad gloop yet, cross post")], cache
        )
        self.assertEqual(tracks, [])

    def test_no_cache_at_all_still_yields_titles(self):
        tracks = reddit_songs.finalize_tracks([record("Nadjma - Taal (come)")], {})
        self.assertEqual(tracks[0]["artist"], "Nadjma")
        self.assertIsNone(tracks[0]["duration_ms"])
        self.assertEqual(tracks[0]["duration"], "")

    def test_dedupe_and_limit(self):
        records = [
            record("Drab Majesty - The Foyer"),
            record("drab majesty - the foyer"),
            record("Black Marble - It's Immaterial", video_id=VIDEO2),
        ]
        tracks = reddit_songs.finalize_tracks(records, {})
        self.assertEqual(
            [track["song"] for track in tracks], ["The Foyer", "It's Immaterial"]
        )
        self.assertEqual([track["index"] for track in tracks], [1, 2])
        limited = reddit_songs.finalize_tracks(records, {}, limit=1)
        self.assertEqual(len(limited), 1)

    def test_long_durations(self):
        self.assertEqual(reddit_songs.format_duration(3671), "1:01:11")
        self.assertEqual(reddit_songs.format_duration(None), "")



class PayloadTest(unittest.TestCase):
    """The whole point: sync.py must be able to eat what this tool writes."""

    def build(self):
        cache = {
            VIDEO: {"title": "Drab Majesty - The Foyer", "duration": 357},
            VIDEO2: {"title": "Black Marble - It's Immaterial", "duration": 400},
        }
        records = [
            record("Drab Majesty - The Foyer"),
            record("Black Marble - It's Immaterial", VIDEO2),
        ]
        tracks = reddit_songs.finalize_tracks(records, cache)
        return reddit_songs.build_payload(
            "RedScarePodMusic", tracks, {"posts": 2, "unique_videos": 2}
        )

    def test_payload_shape(self):
        payload = self.build()
        self.assertEqual(payload["playlist"]["name"], "r/RedScarePodMusic")
        self.assertEqual(payload["playlist"]["source"], "reddit")
        self.assertEqual(len(payload["tracks"]), 2)

    def test_sync_accepts_the_payload(self):
        payload = self.build()
        self.assertEqual(sync.quality_warnings(payload), [])
        self.assertEqual(
            sync.build_rows(payload),
            [
                ["Drab Majesty", "The Foyer", "", "357"],
                ["Black Marble", "It's Immaterial", "", "400"],
            ],
        )

    def test_sync_warns_about_missing_lengths(self):
        payload = self.build()
        for track in payload["tracks"]:
            track["duration_ms"] = None
            track["duration"] = ""
        warnings = sync.quality_warnings(payload)
        self.assertEqual(len(warnings), 1)
        self.assertIn("no length", warnings[0])

    def test_write_payload_round_trip(self):
        payload = self.build()
        with tempfile.TemporaryDirectory() as directory:
            path = os.path.join(directory, "nested", "playlist.json")
            reddit_songs.write_payload(path, payload)
            with open(path, encoding="utf-8") as handle:
                loaded = json.load(handle)
        self.assertEqual(loaded, payload)
        self.assertEqual(sync.build_rows(loaded), sync.build_rows(payload))


class FakeResponse:
    def __init__(self, payload):
        self.payload = payload

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        return False

    def read(self):
        return self.payload


class HttpRetryTest(unittest.TestCase):
    def test_422_slow_down_is_retried(self):
        # the archive's "Timeout. Maybe slow down a bit" answer during long scans
        throttled = urllib.error.HTTPError(
            "https://x", 422, "Unprocessable Entity", {}, io.BytesIO(b'{"error":"Timeout"}')
        )
        good = FakeResponse(json.dumps({"data": [{"id": "x"}]}).encode())
        sleeps = []
        with mock.patch.object(
            reddit_songs.urllib.request, "urlopen", side_effect=[throttled, good]
        ) as urlopen:
            payload = reddit_songs._http_json("https://x", sleep=sleeps.append)
        self.assertEqual(payload["data"][0]["id"], "x")
        self.assertEqual(urlopen.call_count, 2)
        self.assertEqual(len(sleeps), 1)
        self.assertGreaterEqual(sleeps[0], 5)

    def test_403_is_not_retried(self):
        forbidden = urllib.error.HTTPError(
            "https://x", 403, "Forbidden", {}, io.BytesIO(b"nope")
        )
        with mock.patch.object(reddit_songs.urllib.request, "urlopen", side_effect=forbidden):
            with self.assertRaises(reddit_songs.RedditSongsError):
                reddit_songs._http_json("https://x", sleep=lambda _s: None)


class CacheFileTest(unittest.TestCase):
    def test_posts_round_trip(self):
        with tempfile.TemporaryDirectory() as directory:
            path = os.path.join(directory, "sub", "posts.json")
            reddit_songs.save_posts_file(path, "RedScarePodMusic", POSTS)
            loaded = reddit_songs.load_posts_file(path)
        self.assertEqual([post["id"] for post in loaded], [post["id"] for post in POSTS])

    def test_load_posts_file_accepts_a_bare_list(self):
        with tempfile.TemporaryDirectory() as directory:
            path = os.path.join(directory, "posts.json")
            with open(path, "w", encoding="utf-8") as handle:
                json.dump(POSTS, handle)
            self.assertEqual(len(reddit_songs.load_posts_file(path)), len(POSTS))

    def test_load_posts_file_missing(self):
        with self.assertRaises(reddit_songs.RedditSongsError):
            reddit_songs.load_posts_file("/nope/posts.json")

    def test_load_posts_file_invalid(self):
        with tempfile.TemporaryDirectory() as directory:
            path = os.path.join(directory, "posts.json")
            with open(path, "w", encoding="utf-8") as handle:
                handle.write("{nope")
            with self.assertRaises(reddit_songs.RedditSongsError):
                reddit_songs.load_posts_file(path)

    def test_yt_cache_round_trip_and_junk(self):
        with tempfile.TemporaryDirectory() as directory:
            path = os.path.join(directory, "yt-cache.json")
            self.assertEqual(reddit_songs.load_cache(path), {})
            reddit_songs.save_cache(path, {VIDEO: {"duration": 100}})
            self.assertEqual(reddit_songs.load_cache(path)[VIDEO]["duration"], 100)
            with open(path, "w", encoding="utf-8") as handle:
                handle.write("not json")
            self.assertEqual(reddit_songs.load_cache(path), {})


class GetPostsTest(unittest.TestCase):
    def parser_args(self, *extra):
        return reddit_songs.build_parser().parse_args(list(extra))

    def test_uses_posts_cache_without_touching_the_network(self):
        with tempfile.TemporaryDirectory() as directory:
            posts_path = os.path.join(directory, "posts.json")
            reddit_songs.save_posts_file(posts_path, "RedScarePodMusic", POSTS)
            args = self.parser_args("--posts", posts_path)
            with mock.patch.object(reddit_songs, "fetch_posts") as fetch:
                posts = reddit_songs.get_posts(args, lambda _m: None)
        self.assertEqual(len(posts), len(POSTS))
        fetch.assert_not_called()

    def test_refresh_fetches_and_saves(self):
        with tempfile.TemporaryDirectory() as directory:
            posts_path = os.path.join(directory, "posts.json")
            reddit_songs.save_posts_file(posts_path, "RedScarePodMusic", POSTS[:1])
            args = self.parser_args("--posts", posts_path, "--refresh", "--subreddit", "Music")
            with mock.patch.object(reddit_songs, "fetch_posts", return_value=POSTS) as fetch:
                posts = reddit_songs.get_posts(args, lambda _m: None)
            self.assertEqual(len(posts), len(POSTS))
            self.assertEqual(fetch.call_args[0][0], "Music")
            self.assertEqual(len(reddit_songs.load_posts_file(posts_path)), len(POSTS))

    def test_empty_archive_is_an_error(self):
        with tempfile.TemporaryDirectory() as directory:
            args = self.parser_args("--posts", os.path.join(directory, "posts.json"))
            with mock.patch.object(reddit_songs, "fetch_posts", return_value=[]):
                with self.assertRaises(reddit_songs.RedditSongsError):
                    reddit_songs.get_posts(args, lambda _m: None)



class MainTest(unittest.TestCase):
    def write_posts(self, directory):
        posts_path = os.path.join(directory, "posts.json")
        reddit_songs.save_posts_file(posts_path, "RedScarePodMusic", POSTS)
        return posts_path

    def run_main(self, *argv):
        out, err = io.StringIO(), io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            code = reddit_songs.main(list(argv))
        return code, out.getvalue(), err.getvalue()

    def test_writes_playlist_without_enrich(self):
        with tempfile.TemporaryDirectory() as directory:
            posts_path = self.write_posts(directory)
            json_path = os.path.join(directory, "out", "playlist.json")
            code, _out, err = self.run_main(
                "--from-json", posts_path,
                "--no-enrich",
                "--json", json_path,
                "--cache", os.path.join(directory, "out", "yt-cache.json"),
            )
            self.assertEqual(code, 0, err)
            payload = sync.load_playlist(json_path)
        rows = sync.build_rows(payload)
        self.assertEqual([row[1] for row in rows], ["The Foyer", "Taal (come)"])
        self.assertIn("wrote 2 tracks", err)

    def test_limit(self):
        with tempfile.TemporaryDirectory() as directory:
            posts_path = self.write_posts(directory)
            json_path = os.path.join(directory, "playlist.json")
            code, _out, err = self.run_main(
                "--from-json", posts_path,
                "--no-enrich",
                "--limit", "1",
                "--json", json_path,
                "--cache", os.path.join(directory, "yt-cache.json"),
            )
            self.assertEqual(code, 0, err)
            with open(json_path, encoding="utf-8") as handle:
                self.assertEqual(len(json.load(handle)["tracks"]), 1)

    def test_sync_flag_hands_over_to_sync_py(self):
        with tempfile.TemporaryDirectory() as directory:
            posts_path = self.write_posts(directory)
            json_path = os.path.join(directory, "playlist.json")
            completed = subprocess.CompletedProcess([], 7)
            with mock.patch.object(
                reddit_songs.subprocess, "run", return_value=completed
            ) as run:
                code, _out, err = self.run_main(
                    "--from-json", posts_path,
                    "--no-enrich",
                    "--json", json_path,
                    "--cache", os.path.join(directory, "yt-cache.json"),
                    "--sync", "--mp3-320",
                )
            self.assertEqual(code, 7)
            command = run.call_args[0][0]
            self.assertEqual(command[1], reddit_songs.SYNC_SCRIPT)
            self.assertEqual(command[2:4], ["--playlist", json_path])
            self.assertEqual(command[4:], ["--mp3-320"])
            self.assertIn("running:", err)

    def test_missing_posts_file_fails_cleanly(self):
        with tempfile.TemporaryDirectory() as directory:
            code, _out, err = self.run_main(
                "--from-json", os.path.join(directory, "nope.json"), "--no-enrich"
            )
        self.assertEqual(code, 1)
        self.assertIn("error:", err)

    def test_no_usable_tracks_fails_cleanly(self):
        with tempfile.TemporaryDirectory() as directory:
            posts_path = os.path.join(directory, "posts.json")
            reddit_songs.save_posts_file(posts_path, "x", [POSTS[3]])
            code, _out, err = self.run_main(
                "--from-json", posts_path,
                "--no-enrich",
                "--json", os.path.join(directory, "playlist.json"),
                "--cache", os.path.join(directory, "yt-cache.json"),
            )
        self.assertEqual(code, 1)
        self.assertIn("no usable tracks", err)


if __name__ == "__main__":
    unittest.main()
