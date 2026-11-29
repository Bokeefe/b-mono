# reddit-songs

Collect **every song link ever posted to a subreddit** and hand it to
[`soulseek-dl`](../soulseek-dl) for the actual download.

```
r/RedScarePodMusic (Arctic Shift archive API, full history)
        │  every post, every youtube link
        ▼
out/posts.json
        │  yt-dlp --skip-download   (title + duration, cached, never audio)
        ▼
out/playlist.json   ← same schema tools/spotify-playlist exports
        │  python3 tools/soulseek-dl/sync.py --playlist out/playlist.json
        ▼
out/sockseek-tracks.csv → Sockseek → ~/Music/…
```

This tool only ever collects **links and titles**. Audio comes from Soulseek.

## Why an archive API?

`https://www.reddit.com/r/<sub>/new.json` is not usable for this:

| Problem | Detail |
|---|---|
| 403 without OAuth | reddit now requires a registered app + token for JSON |
| ~1000 post cap | even with a token, listing endpoints stop at 1000 items |

So posts come from [Arctic Shift](https://arctic-shift.photon-reddit.com), a
public Reddit archive with a full-history search API:

```
GET /api/posts/search?subreddit=RedScarePodMusic&limit=100&sort=asc
    &fields=id,title,url,created_utc,selftext
    &after=<created_utc of the last post seen> - 1
```

- `limit` is hard-capped at **100** (`PAGE_LIMIT`), so a subreddit with 8.8k
  posts takes ~89 requests.
- `sort=asc` + the `after` cursor walks oldest → newest, so a partial run always
  keeps the oldest material.
- The cursor is the page's max `created_utc` **minus one second**: that overlap
  cannot skip posts sharing a timestamp, and duplicates are dropped by id.
- `fields` is restricted on purpose — the API rejects `author` and
  `num_comments` for anonymous callers ("invalid field"), and the tool only
  needs the link, the title and the date.

Retries: `422/429/5xx` back off `2s, 4s, 8s…`, honouring `X-RateLimit-Reset`.
The **422 is the archive's own rate limit** — it answers
`{"data":null,"error":"Timeout. Maybe slow down a bit"}` when pages come too
fast, which is why a scan pauses 1 s between pages instead of 0.2 s.

## Install

```bash
python3 -m pip install --user -U yt-dlp   # optional but strongly recommended
python3 tools/reddit-songs/reddit_songs.py --help
```

`yt-dlp` is used with `--skip-download --ignore-no-formats-error --print …`:
**metadata only**. It supplies

1. the **duration**, which `sync.py` passes to Sockseek's length matcher
   (±3 s), and
2. the real video title + `<Artist> - Topic` channel, for posts with joke titles.

Without it everything still works, just with weaker Soulseek matching
(`--no-enrich`, or no yt-dlp found).

## Use

```bash
# 1. collect + write out/playlist.json (archive API + yt-dlp metadata)
python3 tools/reddit-songs/reddit_songs.py

# quick sample: --limit caps both enrichment and output
python3 tools/reddit-songs/reddit_songs.py --limit 25

# titles only, no yt-dlp, no durations (fast)
python3 tools/reddit-songs/reddit_songs.py --no-enrich

# 2. download through the existing pipeline
python3 tools/reddit-songs/reddit_songs.py --sync --mp3-320
# identical to:
python3 tools/soulseek-dl/sync.py --playlist tools/reddit-songs/out/playlist.json --mp3-320
```

Everything after `--sync` is passed to `sync.py` unchanged, so
`--sync --dry-run`, `--sync --limit 10`, `--sync --search-timeout 15000` all
work. It must be the **last** flag on the line.

| Flag | Meaning |
|---|---|
| `--subreddit NAME` | subreddit to scan, no `r/` (default `RedScarePodMusic`) |
| `--json PATH` | playlist to write (default `out/playlist.json`) |
| `--posts PATH` | raw post cache (default `out/posts.json`) |
| `--cache PATH` | yt-dlp metadata cache (default `out/yt-cache.json`) |
| `--from-json PATH` | skip the API, replay a saved `posts.json` |
| `--refresh` | ignore the posts cache and re-fetch everything |
| `--since` / `--until` | epoch or ISO date bounds |
| `--limit N` | sample run: at most N videos/tracks |
| `--include-non-youtube` | also emit title-only jobs for bandcamp/soundcloud/… links |
| `--no-enrich` | no yt-dlp, no durations |
| `--ytdlp PATH` | explicit binary (default: PATH, then `~/Library/Python/*/bin`) |
| `--workers N` | yt-dlp processes at once (default 1; **4** turns a 2 h pass into ~25 min) |
| `--sync …` | run `sync.py` on the result |
| `-q` | less output |

Progress goes to stderr; nothing is printed on stdout.

Caches make re-runs cheap: `out/posts.json` is reused until `--refresh`, and
`out/yt-cache.json` remembers every video it has already looked up, so an
interrupted enrichment resumes where it stopped (and deleted videos are not
retried on every run).


## How titles become artist / song

Reddit post titles are curated by humans, so they win:

| Post title | Result |
|---|---|
| `Drab Majesty - The Foyer` | `Drab Majesty` / `The Foyer` |
| `Joy Division - Love Will Tear Us Apart - 1980` | `Joy Division` / `Love Will Tear Us Apart` |
| `Drab Majesty – The Foyer` (en/em dash) | same as above |
| `Nadjma - Taal (come)` | `Nadjma` / `Taal (come)` (meaningful bracket kept) |
| `Jeff Buckley: Dido's Lament` | `Jeff Buckley` / `Dido's Lament` |
| `NEPHICIDE by JOGGER` | `JOGGER` / `NEPHICIDE` |

Noise brackets are stripped first: `(Official Video)`, `[Official Audio]`,
`(Lyric Video)`, `(Remastered 2011)`, `(1978)`, `[HD]`, `|`, URLs — and a bare
trailing quality tag is dropped too (`Windowlicker 1080p HD` → `Windowlicker`).
"Stand by Me" and "Murder by Death" stay song titles: the `X by Y` and
`Artist: Song` splits only fire when the artist side reads like a name
(1–4 capitalised words, no punctuation).

Fallbacks, in order:

1. **split the post title** on a spaced dash (` - `, ` – `, ` — `); everything
   after the first dash stays in the song, minus trailing noise segments. With
   no spaced dash, `Artist: Song` / `Song by Artist` are tried instead.
2. **the video title** — for posts like `cheesy halloween music` this recovers
   `Type O Negative - All Hallows Eve`.
3. **the post title as artist** — a short Title Case title with the video
   supplying the song: `The Be Good Tanyas` + video `Littlest Birds` →
   artist `The Be Good Tanyas`.
4. **`<Artist> - Topic` channels** — YouTube's auto-generated artist channels
   are the only uploader names that are trustworthy; `NettwerkMusic` is not.
5. otherwise the track is **artist-less**, which Sockseek still handles
   (it just ranks on title).

Dropped on purpose:

- deleted/private videos (`yt-dlp` reports the placeholder title
  `youtube video #<id>`) unless the post title says what the song was;
- sentence-length post titles with no link metadata
  (`i know it's basic but it's really good sleep music`);
- duplicates: one record per youtube **video id**, then one track per
  lowercased `(artist, song)` pair.

Nothing invents an album — reddit posts do not carry one, so `album` is `""`
and `sync.py` does not complain about that for `source: "reddit"` (it warns
about missing *lengths* instead).

## What the output looks like

```json
{
 "playlist": {
  "name": "r/RedScarePodMusic",
  "source": "reddit",
  "subreddit": "RedScarePodMusic",
  "url": "https://www.reddit.com/r/RedScarePodMusic",
  "generated_at": "2026-11-29T03:36:44Z",
  "posts_scanned": 8829,
  "videos_found": 7284
 },
 "tracks": [
  {
   "index": 1,
   "song": "The Foyer",
   "album": "",
   "artists": ["Drab Majesty"],
   "artist": "Drab Majesty",
   "duration_ms": 357000,
   "duration": "5:57",
   "source": "youtube",
   "url": "https://www.youtube.com/watch?v=…",
   "reddit_id": "…"
  }
 ]
}
```

`sync.py` reads `song`, `album`, `artists`/`artist` and `duration_ms` (falling
back to `duration`); `source`, `url` and `reddit_id` are provenance only.

## Measured on r/RedScarePodMusic

| | |
|---|---|
| posts in the archive | **8,829** |
| posts with a youtube link (url, title or selftext) | 7,810 (**88%**) |
| unique youtube videos | **7,284** |
| posts with no music link | 1,064 |
| **tracks in `out/playlist.json`** | **7,120** (6,657 with an artist, 463 title-only) |
| tracks with a duration from yt-dlp | 6,811 (309 could not be read) |

Title accuracy on a 25-track unenriched sample: 18 got a real `Artist - Song`
from the post title alone, 7 needed the yt-dlp fallback. Enrichment runs at
~1 s/video inside 50-video yt-dlp batches, so a single-worker pass over 7,284
videos is roughly 1–2 hours of wall time; `--workers 4` measures **~25 min**
(600 videos in 2 min on the full corpus). Either way it is interruptible: it
resumes from `out/yt-cache.json`.

## Tests

```bash
python3 -m unittest discover -s tools/reddit-songs -p 'test_*.py' -v
```

No network, no yt-dlp, no Sockseek: the archive is a fake `http(params)`
callable, yt-dlp is a fake `run`, and one test feeds the generated payload
through `sync.build_rows` to prove the two tools still agree.

## Notes

- Rate limits are the archive's, not reddit's: 100 posts per request with a 1 s
  pause between pages (a 0.2 s cadence gets `422 Timeout. Maybe slow down a
  bit`), so a full 8.8k-post scan takes ~2 minutes of requests.
- Enrichment is the slow half: `--workers 4` keeps four yt-dlp processes busy
  and measured ~600 videos in 2 min, i.e. ~25 min for the whole subreddit. One
  worker is the polite default; push higher and YouTube may answer with bot
  checks instead of metadata, which lands in the cache as an unreadable video
  and is not retried. Delete `out/yt-cache.json` and re-run after a pause if
  that happens.
- `--include-non-youtube` adds bandcamp/soundcloud/spotify/… links as title-only
  jobs: measured **+352 tracks** on this subreddit (6,638 → 6,990 unenriched,
  88% still named), mostly `*.bandcamp.com` (109 on one label alone) and
  `open.spotify.com`. It also drags in the occasional non-music link people
  posted (letterboxd, a news article), which is why it is off by default; the
  youtube-only run is the clean one.
- The yt-dlp call never writes files and the tool never touches audio: the only
  audio path is Soulseek, through `sync.py`.
