# Cueline 2.6 alpha

**Alpha, not the stable release.** Stable is 2.5. This build is 2.5 plus track titles in Japanese, Korean,
Cyrillic, Greek, Latin-2 and Turkish. **The new scripts are not tested on real decks** (emulator only). Chinese is not in this alpha.

The language work was checked in the emulator (browse, player, INFO, letter jump). Try it at home, not at a gig.

**Give new life to your CDJ-2000NXS2.** Custom firmware UI for the Pioneer CDJ-2000NXS2, inspired by the CDJ-3000.
Unofficial firmware patcher, **use at your own risk**, provided as-is without warranty. **Not affiliated with or
endorsed by Pioneer DJ / AlphaTheta.**

Cueline follows the deck's own version numbers: 2.6 = MAIN 2.69 / GUI 2.63. **Coming from 2.5, 2.4, 2.3.1, 2.3, 2.2, 2.1 or 2.1.1
you do not need a factory reset** (MAIN 2.69 is newer, so the deck installs it). Coming from a build with
the same or a higher version number (a DEV build, another custom firmware), do **UTILITY → DUPLICATION → DEFAULT**
first, or the update is skipped. Your Cueline settings are carried over.

## Get it
No firmware file is attached. You build Cueline yourself from **your own official CDJ-2000NXS2 update 1.87**
(`C2KNXS2.UPD`, sha256 `f211191a573b7a5c0e694936871f76011a58d5861dd061301cdb0d8b83a8b3e5`):
- **EASY — in your browser:** [Cueline Web Builder](https://feers77.github.io/cueline/webbuilder/). Drop your `C2KNXS2.UPD`, click Download. Nothing to
  install; your file never leaves your computer.
- **Windows:** download `CuelineBuilder.exe` below and drag your `C2KNXS2.UPD` onto it.
- **macOS:** download `CuelineBuilder-macOS.zip` below (Intel and Apple Silicon), unzip, drag your `C2KNXS2.UPD`
  onto `CuelineBuilder.app`. First time: System Settings → Privacy & Security → **Open Anyway** (the app is not
  notarized). See README → *Easy install on macOS*.
- **Linux:** `python3 builder/cueline_patch.py /path/to/C2KNXS2.UPD` (from the source code, Python 3).
- **From source:** `./build.sh /path/to/C2KNXS2.UPD` (see the README).

All of them give the same file:
- `C2KNXS2.UPD` sha256 `96dd9c7e2423bc795a3b2f62e60ed1ce85360e057f9e4e127e63af8c5f57a9c6`
- device version MAIN 2.69 / GUI 2.63; UTILITY → INFO → BUILD shows `Cueline-2.6 fdbcb511`

## Install (read this)
1. **Coming from the official firmware, Cueline 2.5, 2.4, 2.3.1, 2.3, 2.2, 2.1 or 2.1.1:** copy the built `C2KNXS2.UPD` **alone** to the root of a small FAT32 USB stick and
   install it like an official update. No factory reset, your settings stay. **Never switch the deck off during the
   update.**
2. **Coming from anything with the same or a higher version number** (a DEV build, another custom firmware), or if
   the deck skips the update: save MY SETTINGS with rekordbox and note your deck settings, **disconnect the Pro DJ
   Link (LAN) cable** (while LINK is active the player does not allow DUPLICATION → DEFAULT), do **UTILITY →
   DUPLICATION → DEFAULT** (factory reset, it erases your settings) and install again.
3. Check UTILITY → INFO → BUILD = `Cueline-2.6 fdbcb511`.

**Back to stock:** LAN cable out, UTILITY → DUPLICATION → DEFAULT, then install the official 1.87 `C2KNXS2.UPD`
alone on the stick. Check UTILITY → VERSION = 1.87. Details: README → *Going back to stock*.

## New in 2.6 alpha (since 2.5)
- **Track titles in more scripts:** browse, player, INFO and the letter-jump box draw Japanese, Korean (KS X 1001),
  Cyrillic, Greek, Latin-2 and Turkish from the deck's own font banks. Cue comments too. Chinese is not in this
  alpha. A character with no glyph still shows `?`. **The new scripts are not tested on real decks** (emulator only).
- **Everything else is 2.5.**
- **Versioning:** MAIN 2.69 / GUI 2.63; UTILITY > INFO > BUILD shows
  `Cueline-2.6 <hash>`. 2.6 alpha installs over 2.5, 2.4, 2.3.1, 2.3, 2.2, 2.1.1 and 2.1 without a factory reset.

Everything else from 2.5 is unchanged (KEY SHIFT inside the MASTER TEMPO engine, KEY SYNC, the CDJ-3000-style phase meter and player screen, seven menu languages). Full history: CHANGELOG.md.

## Known limits (short)
- KEY SHIFT has no effect on tracks of 48 / 88.2 / 96 kHz (they play unshifted); 44.1 kHz tracks only for now.
- KEY SYNC with the 2.3 engine and the menu languages were checked in the emulator, not yet measured on real decks.
- The phase meter's doubled tick rows (seen for a moment on real decks with 2.3 test builds) have a suspected cause
  fixed since 2.3.1; not yet confirmed by eye on the decks. The treble fix of 2.3.1 is verified in a host test of the
  resampler, not by ear.
- The first preview over LINK from another deck's USB can take a moment; after that it is immediate.
- Two Cueline decks sharing the mixer's Link Monitor: the hand-over takes a moment, so the monitor starts with a
  short delay, and holding a preview on both decks at once can still interleave the audio for a few seconds. Both
  are being improved in a later release.
- The WAVEFORM meter may sit 1 pixel row off vertically. The PHASE and 4 BARS views are unchanged (drawn by the CPU).
- Everything with a real CDJ-3000 / CDJ-3000X (0x0b packets, the 3000 showing our waveform, KEY SYNC with a 3000)
  is tested against an emulator only. Reports from real 3000 owners are very welcome (docs/COMPATIBILITY.md).
- Some settings are kept only with a HISTORY NAME of 29 characters or fewer (docs/KNOWN_LIMITS.md).
- Link Cue needs a DJM-A9 and plays MP3 / FLAC / WAV only.
- The deck's own menus come in seven languages; Cueline's own screens are in English. Track titles can now use
  Japanese, Korean, Cyrillic, Greek, Latin-2 and Turkish. **The new scripts are not tested on real decks** (emulator only). Chinese is not drawn.
- Full list: docs/KNOWN_LIMITS.md.

## Assets
| File | sha256 |
|---|---|
| `CuelineBuilder.exe` (Windows, unsigned; SmartScreen may warn) | `844925a125c9ac24508f0eda54b5ad9fb267f2f90c0c6995dbfb20c0786d4c1b` |
| `CuelineBuilder-macOS.zip` (macOS universal app, ad-hoc signed, not notarized) | `a185dd0e8981a60cbe9207355ad956f02d2538710d5295b2b4475c3bdd230e93` |
| `cueline.delta` (patch data, also in `builder/`) | `7fa02cfbaa5af041751453cf7bf3f3b1ea05ff539e10bfb2025eb5f04feaca82` |
| Your built `C2KNXS2.UPD` (expected output) | `96dd9c7e2423bc795a3b2f62e60ed1ce85360e057f9e4e127e63af8c5f57a9c6` |
| Official `C2KNXS2.UPD` 1.87 (required input) | `f211191a573b7a5c0e694936871f76011a58d5861dd061301cdb0d8b83a8b3e5` |
| `SHA256SUMS.txt` | the checksums above |

## Reporting bugs
Open a GitHub issue (Bug report template) with the BUILD id (UTILITY → INFO → BUILD), your setup (decks, mixer,
Pro DJ Link or not), the file format, what you did, what you expected and what happened; a phone video helps.
Community and beta testing: Discord https://discord.gg/UHfG94zeW. Fixes and features are welcome as pull requests
(CONTRIBUTING.md).
