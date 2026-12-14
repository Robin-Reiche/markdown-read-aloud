# Changelog

## 1.19.3 (2026-12-14)

- **English headings no longer switch to a French voice.** With the language picked per
  paragraph, a short English heading full of Latin words, such as "Fold-transversal
  cultivation (Sahay et al.)", was read in French because it scored a few percent more
  French than English. A paragraph now changes the language only when the new one is
  clearly ahead, while real foreign sentences still switch as before. The same holds for
  the system voice, where the single word "et" from "et al." made a heading French (#18).

## 1.19.2 (2026-12-13)

- **Security fix in the bundled WebSocket library.** The extension now ships ws 8.23.2,
  which closes GHSA-37g9-w4hg-h9qr in the version 8.22.0 carried. Only the server the
  extension connects to could trigger it, which is Microsoft's Edge voice service.
- **Supertonic lock file moves to filelock 4.5.3.** `supertonic-server-requirements.lock.txt`
  closes the open filelock advisories. It still needs Python 3.11 or newer.

## 1.19.1 (2026-11-15)

- **Sentences stay whole at dots that do not end them.** The reader cut a sentence in two
  at every dot before a capital, so ".NET Core", "Dr. Smith", "e.g. Python", "z. B." or
  "am 3. Oktober" got a pause in the middle. A pronunciation for ".NET" never matched
  either. Such dots no longer end a sentence, in the reader and in the MP3 export (#12).
- **Reading starts about half a second sooner.** The reader opened the connection to the
  Edge voices only when it asked for the first sentence. It now opens it while VS Code
  builds the reader, so the first sentence plays after about 2.3 s instead of 2.8 s.
- **Shorter pause between sentences.** The reader reads one sentence at a time, and each
  Edge clip ends and starts with a bit of silence. Together that made 0.49 s between two
  sentences, where Edge itself pauses 0.40 s inside a text. The extension now keeps 0.25 s
  after the last word, so sentences are about 0.4 s apart, in the reader and in the MP3
  export.
- **Security fix in the bundled network library.** The extension now ships
  follow-redirects 1.16.3, which closes GHSA-mrwp-f3q8-3g9p in the version 1.16.1 carried.
  The extension never sends a request through it.

## 1.19.0 (2026-10-27)

- **No more long pause after short headings.** Microsoft's Edge voices pad short clips
  with silence up to almost two seconds, so a heading such as "Usage" was followed by
  over a second of quiet where a sentence ends after 0.35 s. The extension now cuts that
  padding after the last spoken word, in the reader and in the MP3 export (#5).
- **Tables from the reader's settings.** The settings menu in the reader has a new switch,
  **Read tables aloud**, off by default. It changes `markdownReadAloud.tables` and reads
  the open document again at once, so the export follows it too (#5).

## 1.18.1 (2026-10-26)

- **Edge voices start on the way that works.** Since October 23, Microsoft no longer
  opens the connection through `api.msedgeservices.com`. The extension switched to the
  other way on its own, but every session first tried the closed one. It now starts on
  `speech.platform.bing.com`, the way Edge itself uses. The other way stays in reserve.
- **Security fixes in the bundled network library.** The extension now ships axios
  1.20.0, which closes several advisories in the version 1.18.0 carried.
- **Supertonic lock file needs Python 3.11.** `supertonic-server-requirements.lock.txt`
  moves to patched certifi and filelock. The newer filelock needs Python 3.11 or newer.
  A plain `pip install 'supertonic[serve]'` is not affected.

## 1.18.0 (2026-10-17)

- **Read Aloud on chat customization files.** VS Code gives prompt, instruction, agent,
  chat mode and skill files their own language, for example `*.prompt.md`,
  `*.instructions.md`, `*.agent.md`, `.claude/agents/*.md` and `SKILL.md`. The speaker
  button, the context menu entries and the shortcut now appear on those files too, since
  they are plain Markdown. Thanks to @cosmasemerah (#8).
- **System voices no longer read in the wrong language.** When no installed system voice
  speaks the document's language, playback pauses and a message names the missing
  language, with a button for Edge voices unless Edge is the engine that just failed.
  Before, the system's default voice read on, so a German voice could read an English
  document (#5). Without any system voice, for example
  in VS Code on Linux, playback no longer hangs silently. A voice that fails twice in a row
  pauses with the reason.
- **Edge voices keep working when Microsoft closes one way in.** Microsoft's voice service
  can be reached two ways. In October one of them suddenly turned the extension away. Now
  the extension switches to the other way on its own when one refuses or cannot be reached.
  Playback and the audio export keep going.

## 1.17.1 (2026-10-17)

- **Edge voices connect again.** Since about October 12, Microsoft refuses the connection
  the extension used for its Edge voices, so every read fell back to system voices with
  "Edge voices unreachable (... 403)". The extension now uses msedge-tts 2.1.0, which
  connects through `api.msedgeservices.com`. Behind a firewall or proxy with an allow-list,
  that host needs to be allowed. Thanks to @cosmasemerah for the fix (#7, closes #6).
- **Multilingual voices, explained.** The setting text and the README now say that Edge's
  multilingual voices pronounce a sentence in another language in that language, even with
  per-paragraph switching off, and point to a voice for one language throughout.

## 1.17.0 — 2026-09-25

- **A short note after an update.** When an update brings new features, one small
  message says so. **What's New** opens the changelog and **Buy Me a Coffee** leads to
  Ko-fi for anyone who wants to support the work. The note comes once per feature release
  and never after a bug fix or a first install. **Don't Show Again** turns it off for good.
  Closed by accident, the way to Ko-fi is still there at the bottom of the reader's
  settings popover, as **Buy me a coffee on Ko-fi**.

## 1.16.0 — 2026-09-21

**Export a document to a single audio file**, so a long README or set of notes can go
onto a phone and be listened to away from the editor.

- **A download button in the reader**, sitting right after the play/next controls — where
  you already are when you decide you would rather listen to this later. There is also one
  in the editor toolbar next to the speaker, plus the Command Palette, the editor context
  menu, and the Explorer right-click menu for `.md` files. It renders the whole document (the same blocks,
  sentence split and voice selection the reader uses) and writes one file named after the
  document: `notes.md` becomes `notes.mp3`.
- **The destination is shown before anything is written**, so it is never a surprise: a
  picker offers the default path (your Downloads folder), **Save As…** for a one-off
  location, and **Change default folder…**, which saves there and remembers it in
  `markdownReadAloud.exportFolder` for next time. If the file already exists you are
  asked whether to overwrite it or keep both.
- **MP3 with an ID3 title**, so the file shows a real name in a phone's player rather than
  a filename. The Supertonic engine writes a single joined WAV instead, since it produces
  WAV and nothing here re-encodes audio. If its local server is not running, the export
  says so before it starts, with the command to start it and a way out to Edge, instead of
  failing one sentence at a time.
- **Parallel synthesis with a progress notification you can cancel.** Each engine holds one
  serial connection, so the export runs a small pool of them —
  `markdownReadAloud.exportConcurrency` (default 4) sets how many. Sentences that fail to
  synthesize are skipped and counted in the final message instead of failing the export.
- **System voices cannot be exported.** They are synthesized inside the webview, which hands
  the extension no audio data. With that engine selected the export asks first, rather than
  quietly sending the document to Microsoft's Edge service.

## 1.15.0 — 2026-08-30

Two settings for how the reader sits on your screen, both asked for in
[#2](https://github.com/Robin-Reiche/markdown-read-aloud/issues/2).

- **Choose where the reader opens.** The new `markdownReadAloud.openLocation` setting
  takes `beside` (the previous behavior, a split column next to your document) or
  `active`, which opens the reader as a tab in the current editor group without
  splitting anything. Useful on a single wide monitor, where a split just halves your
  reading width. The setting takes effect the next time the reader opens.
- **A fourth reading width.** The comfort row in the reader's settings popover now has
  **Full** next to Compact, Cozy and Wide. It drops the centered column limit and lets
  the text run the whole width of the panel, which helps with long CJK documents and
  wide tables. Like the other three it switches live and is remembered.

One thing to know about `active`: the reader tab covers your document, so the sentence
highlight in the editor has nothing visible to highlight. That is the trade for not
splitting the editor.

## 1.14.0 — 2026-08-24

**Supertonic offline voices are real.** Selecting the Supertonic engine now speaks
through a local [Supertonic](https://github.com/supertone-inc/supertonic) server
(`pip install 'supertonic[serve]'`, then `supertonic serve --host 127.0.0.1 --port 7788`)
instead of showing a "coming later" notice and silently using the online Edge engine.

- **Fail-closed privacy.** With Supertonic selected, document text only ever goes to
  the fixed loopback endpoint `127.0.0.1:7788`. If the server is unavailable, reading
  stops with setup instructions — switching to system voices or to Edge (online) is a
  separate, explicit choice.
- **Hardened local HTTP client.** Loopback-only endpoint, no redirects, connection and
  total timeouts, response size cap, and content-type + RIFF/WAVE validation. Errors
  never contain document text.
- New command **Read Aloud: Check Local Supertonic Server** verifies availability
  without sending any text.
- The `markdownReadAloud.engine` setting is now application-scoped, so a workspace's
  `.vscode/settings.json` can no longer flip a user from an offline engine to an
  online one. If you set the engine per workspace, that entry stops taking effect
  and the value from your user settings applies instead.
- The synthesized-audio cache is now LRU with both entry and byte budgets (WAV chunks
  are much larger than MP3), and the host enforces its own input-length limit on
  synthesis requests from the webview.
- The webview CSP nonce now comes from a cryptographically secure source.
- Unit tests (Node's built-in test runner) cover the new engine's request policy and
  the cache; `npm test`.

- **Wrapped paragraphs no longer shatter into fragments.** A paragraph that the
  Markdown source wraps across several lines was being split into one "sentence"
  per source line — the sentence splitter treats every line break as a sentence
  boundary (Unicode rule SB4). Each fragment was too short to language-detect
  reliably, so short bits like `Wegpunkten.` or `Waypoint-Limits.` were misread as
  Swedish/English and the voice flipped mid-paragraph. Line breaks are now folded
  to spaces before segmentation, so wrapped paragraphs read as whole sentences.
- **Auto-language off now holds offline too.** With Edge voices unreachable the
  reader falls back to system voices; that path picked a voice per segment from a
  rough heuristic, ignoring the "Auto language (per paragraph)" toggle. It now
  reads the whole document in the active language when the toggle is off.
- **Scroll freely while it reads.** Scrolling away (wheel, trackpad, or the scrollbar)
  now releases the auto-scroll so you can read ahead without the view snapping back to
  the spoken sentence on every new line. It re-follows only once you settle and the
  spoken sentence has come to rest near the center — or tap **Back to reading**.
- **"Read section" no longer covers the heading.** The hover button now floats in the
  whitespace above the heading instead of sitting on top of long, wrapped titles.
- **Readable code blocks & callouts in every theme.** Code blocks and blockquotes now
  derive their own background and text colors instead of inheriting VS Code's code
  colors, which on some light themes (e.g. Solarized) produced a dark box with
  dark, low-contrast text.

## 1.3.1 — 2026-06-10

- **Volume moved into the toolbar.** Mute + slider now live next to the speed chip;
  on narrow panels the slider yields first (mute stays), keeping the bar one calm line.
- Fix: toggling mute inside the settings popover closed the popover (the icon swap
  made the click look like an outside click).

## 1.3.0 — 2026-06-10

**A whole new reading experience.** The player is now a full reader: it renders the Markdown
as clean, beautiful prose (no more `#`/`*`/`[]()` noise) and reads it aloud with the spoken
sentence highlighted in place.

- **Rendered reader view.** Your document is shown as styled prose with sentence-synced
  highlighting, auto-scroll to the spoken line, and click-any-sentence-to-start-there.
- **Follows your VS Code theme** by default, with three hand-tuned reading themes to switch
  to: Study (dark), Daylight (light), and Paper (sepia).
- **Reading fonts.** Cycle through four bundled, multilingual reading faces — Literata,
  Inter, Atkinson Hyperlegible (built for maximum legibility), and IBM Plex Mono — with
  system/Noto fallback so every supported language renders.
- **Comfort presets** (Compact / Cozy / Wide) for measure, size, and line spacing.
- **Ambient focus** dims the surroundings and gently glows the sentence being read.
- **Collapsible sections** that re-open themselves the moment the voice reaches them, plus a
  per-section "Read section" button and reading-time estimates.
- Volume, speed, gender, auto per-paragraph language, and full voice/language pickers carry
  over, now in a tidy settings popover.

**A calmer, sturdier toolbar.** One quiet line — transport, title, a speed chip, settings —
that holds together at any panel width (down to very narrow side panels) and any height.
The settings popover anchors properly to the gear, closes on Escape, and returns focus.

**New in this release:**

- **Reading follows you, not the other way around.** Scroll anywhere while listening and the
  auto-scroll politely steps aside; a small "Back to reading" pill glides you back to the
  spoken sentence. Scrolling it back into view re-engages following automatically.
- **Picks up where you left off.** Each document remembers your last position; reopening it
  resumes there (with a quiet "Start over" escape hatch).
- **Seekable progress bar with chapter ticks.** The thin strip under the toolbar is now a
  podcast-style scrubber: headings appear as ticks, hover shows the section, click or drag
  to jump anywhere.
- **Status-bar mini-player.** Play/pause from VS Code's status bar while the reader tab is
  hidden — listening no longer needs the panel's pixels.
- **Sleep timer.** Stop after the current section, or after 15/30/60 minutes with a gentle
  fade-out.
- **Alt+Click → editor.** Hear a typo? Alt+Click the sentence and land on its source line.
- **Edit mode.** The pencil button opens the Markdown source beside the reader at the
  sentence you're on, and the reader re-renders live as you type — without losing your
  place or interrupting playback.
- **Pronunciation dictionary.** New `markdownReadAloud.pronunciations` setting — teach the
  voices your project's jargon ("nginx" → "engine x"), shareable via workspace settings.
- **Read from cursor works again**, and `codeBlocks` / `tables` / `announceHeadings` /
  `highlightWhileReading` / `engine` settings are honored by the new reader.
- **Keyboard end to end:** Space play/pause, ←/→ or ↑/↓ sentences, +/− speed, M mute,
  F font, Esc stop; sentences are focusable with visible focus rings, and the spoken
  sentence is announced to screen readers in its own language.
- Many playback fixes (stale audio on jumps, re-opening documents mid-playback, finished
  documents replaying only the last sentence), remote images in documents now load, and
  ~1 MB of unused assets removed from the package.

All new UI strings ship fully translated (DE, ES, FR, IT, JA, PT-BR, ZH-CN).

## 1.1.1 — 2026-06-09

- Fix the README Marketplace badges (version / installs / rating). shields.io retired its
  Visual Studio Marketplace badge service, so they showed "retired badge"; switched to
  vsmarketplacebadges.dev.

## 1.1.0 — 2026-06-09

- **Localized UI.** The player and all extension text now follow your VS Code display
  language, with full translations for German, Spanish, French, Italian, Japanese,
  Simplified Chinese and Brazilian Portuguese (anything untranslated falls back to English).
- Language names (e.g. "American English") now appear in your display language across the
  header, the language picker and the "detected" status message.

## 1.0.2 — 2026-06-09

- Added an animated demo (the player reading with live sentence highlighting) to the README and Marketplace listing.

## 1.0.1 — 2026-06-09

Marketplace listing polish — no functional changes.

- New README banner (social-preview card) and re-enabled Marketplace badges.
- Added GitHub Sponsors + Ko-fi support links.

## 1.0.0 — 2026-06-09

Initial release.

- Read Markdown aloud with free Microsoft Edge neural voices (cloud quality, no API key).
- Automatic language detection across 75 languages, mapped to a curated best female/male
  voice per language.
- Player panel (opens beside the editor, keeps playing in the background): play/pause,
  stop, previous/next sentence, 0.5×–2.5× speed, gender toggle, full voice picker,
  document outline for jumping.
- Read the whole document, from the cursor, or a selection.
- Sentence highlighting synced to playback in the editor.
- Robust Markdown handling (headings, lists, links, tables, code fences, frontmatter and
  special characters are turned into clean prose).
- Automatic fallback to system voices when the Edge endpoint is unreachable.
- One consistent voice per document by default; optional per-paragraph language
  switching (`perParagraphLanguage`) for mixed-language documents.
