# Melting Tapes — public site (GitHub Pages)

Static public version of Melting Tapes. The Muse version stays the private
working library (uploads, editing); this folder is what visitors see.

- `index.html` — the whole site. Records live in the `RECORDS` array at the
  top of the `<script>` — that is the only part you normally edit.
- Audio files do **not** live in this repo. They are GitHub **Release
  assets** (each file under 2 GiB, no total/bandwidth limit), linked from
  the config. Artwork is linked by URL the same way.
- Likes use the free **Abacus** counter API (no account, no key):
  namespace `melting-tapes-xfuzzx`, one key per concert id.
  Reading: `GET https://abacus.jasoncameron.dev/get/melting-tapes-xfuzzx/<id>`
  Liking: `GET https://abacus.jasoncameron.dev/hit/melting-tapes-xfuzzx/<id>`
  Each device can like a concert once (localStorage guard). Un-liking
  toggles the heart on that device but does **not** decrement the public
  count — Abacus is increment-only. Counters are public: anyone who knows
  the namespace/key can read or increment them, so treat counts as
  ornamental, not tamper-proof.

## 1. Create the repository

1. Go to <https://github.com/new> (signed in as **xfuzzx**).
2. Repository name: `melting-tapes` — Public — no README/gitignore needed.
3. Create it, then upload `index.html` (and this README) into it:
   **Add file → Upload files**, drag the files in, **Commit changes**.
   (Or ask Muse to push them for you.)

## 2. Turn on GitHub Pages

1. In the repo: **Settings → Pages**.
2. Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → **Save**.
3. Wait a minute, then the site is live at
   `https://xfuzzx.github.io/melting-tapes/`
   (Settings → Pages shows the exact address once it is published.)

## 3. Upload a concert audio file (Release asset)

1. In the repo: **Releases** (right sidebar) → **Draft a new release**
   (first time) or open the existing `tapes` release and **Edit**.
2. Tag: `tapes` (create it on first use). Title: `Tapes`.
3. Drag the MP3/WAV into the assets box (each file must be **under
   2 GiB**). Publish / save.
4. Right-click the uploaded file name → **Copy link address**. It looks like:
   `https://github.com/xfuzzx/melting-tapes/releases/download/tapes/fuzz-so36.mp3`

## 4. Paste the URLs into the config

In `index.html`, find the record in `RECORDS` and fill in:

```js
audioUrl: "https://github.com/xfuzzx/melting-tapes/releases/download/tapes/fuzz-so36.mp3",
artworkUrl: "https://…/artwork.jpg",
```

Artwork can also be a Release asset, or a small image committed to the repo
(e.g. `artwork/fuzz.jpg`, then use the relative path `"artwork/fuzz.jpg"`).
Commit the change — Pages republishes automatically in about a minute.
Hard-refresh (Ctrl/Cmd+Shift+R) if you still see the old version.

Until `audioUrl` is filled in, the record shows an “Audio coming soon”
strip; until `artworkUrl` is filled in, a “No artwork yet” placeholder.
The download button appears only when `downloadable: true` **and** an
`audioUrl` is set.

## 5. Add a new concert

1. Upload its audio as a Release asset (step 3) and copy the link.
2. Copy an existing block in `RECORDS`, paste it at the top of the array
   (newest first), and edit every field. Give it a unique `id` slug —
   that id is also its like-counter key and its `#anchor` share link,
   so never reuse or rename an id after publishing.
3. Set `published: false` to keep it in the Hidden section (note: on a
   static site “hidden” only means unlisted — the direct file link still
   works for anyone who has it; same for `downloadable: false`, which
   only hides the button).
4. Commit. List sections show 2 concerts per page and grow
   Page 2 / Page 3 / … prompts automatically; the Library grid always
   shows everything.

## Notes

- Keep the published site itself under 1 GB (Pages limit) — that is easy
  since audio lives in Releases, outside the site.
- The Muse library remains the place to upload/edit privately; mirror
  finished records here by hand (or ask Muse to do the publish step).
