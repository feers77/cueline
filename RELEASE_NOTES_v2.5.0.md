# Cueline 2.5

Stable release. Bug fixes since 2.4: INFO over browse, waveform modes and blink, LINK preview, USB swap. No new features.
The screen and waveform fixes ran on two real CDJ-2000NXS2 with a private build of the same code that used a different UI font; the published build with Cueline Sans passed the emulator gates. The USB swap fix is in this build and has not yet been confirmed on the decks.

**Give new life to your CDJ-2000NXS2.** Custom firmware UI for the Pioneer CDJ-2000NXS2, inspired by the CDJ-3000.
Unofficial firmware patcher, **use at your own risk**, provided as-is without warranty. **Not affiliated with or
endorsed by Pioneer DJ / AlphaTheta.**

Cueline follows the deck's own version numbers: 2.5 = MAIN 2.68 / GUI 2.62. **Coming from 2.4, 2.3.1, 2.3, 2.2, 2.1 or 2.1.1
you do not need a factory reset** (MAIN 2.68 is newer, so the deck installs it). Coming from a build with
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
- `C2KNXS2.UPD` sha256 `b1e6a51c6e855a627875a1f3b43e276386476cd908fd84c813bc41908e83426e`
- device version MAIN 2.68 / GUI 2.62; UTILITY → INFO → BUILD shows `Cueline-2.5 fdbcb511`

## Install (read this)
1. **Coming from the official firmware, Cueline 2.4, 2.3.1, 2.3, 2.2, 2.1 or 2.1.1:** copy the built `C2KNXS2.UPD` **alone** to the root of a small FAT32 USB stick and
   install it like an official update. No factory reset, your settings stay. **Never switch the deck off during the
   update.**
2. **Coming from anything with the same or a higher version number** (a DEV build, another custom firmware), or if
   the deck skips the update: save MY SETTINGS with rekordbox and note your deck settings, **disconnect the Pro DJ
   Link (LAN) cable** (while LINK is active the player does not allow DUPLICATION → DEFAULT), do **UTILITY →
   DUPLICATION → DEFAULT** (factory reset, it erases your settings) and install again.
3. Check UTILITY → INFO → BUILD = `Cueline-2.5 fdbcb511`.

**Back to stock:** LAN cable out, UTILITY → DUPLICATION → DEFAULT, then install the official 1.87 `C2KNXS2.UPD`
alone on the stick. Check UTILITY → VERSION = 1.87. Details: README → *Going back to stock*.

## New in 2.5 (since 2.4)
- **INFO over browse (bug fix):** leaving a Cueline screen no longer skips the original firmware's draw, which
  could leave a white panel. Confirmed on real decks.
- **Waveforms (bug fix):** 3BAND / RGB / BLUE keep their own look after a mode change and a new load; bar marks
  and the wave's whites blink less at zooms 3–4. Confirmed on real decks.
- **LINK preview (hardening):** a short USB/NFS read no longer drops the preview lookup.
- **USB swap (bug fix):** after USB STOP, inserting another stick could leave the deck stuck on the previous
  stick's database handle. The kept handle is now dropped as soon as the USB is gone, including during a preview.
  Not yet confirmed on real decks.
- **Preview decoder (hardening):** further bounds checks on malformed files.
- **Tested on real decks:** The screen and waveform fixes ran on two real CDJ-2000NXS2 with a private build of the same code that used a different UI font; the published build with Cueline Sans passed the emulator gates. The USB swap fix is in this build and has not yet been confirmed on the decks.
- **Versioning:** MAIN 2.68 / GUI 2.62; UTILITY > INFO > BUILD shows
  `Cueline-2.5 <hash>`. 2.5 installs over 2.4, 2.3.1, 2.3, 2.2, 2.1.1 and 2.1 without a factory reset.

Everything else from 2.4 is unchanged (KEY SHIFT inside the MASTER TEMPO engine, KEY SYNC, the CDJ-3000-style phase meter and player screen, seven menu languages). Full history: CHANGELOG.md.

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
- The deck's own menus come in seven languages; Cueline's own screens are in English.
- Full list: docs/KNOWN_LIMITS.md.

## Assets
| File | sha256 |
|---|---|
| `CuelineBuilder.exe` (Windows, unsigned; SmartScreen may warn) | `1c7f9f9888d24ea7ba09085dc781d1aa131f0e9aa5eb259013fa83ebaa76036b` |
| `CuelineBuilder-macOS.zip` (macOS universal app, ad-hoc signed, not notarized) | `3374ad5ccecf0d9e44222fcef6bfd91df35b7b562ebf8c6a27fd2e1554d354a2` |
| `cueline.delta` (patch data, also in `builder/`) | `9297bda102ef4cc50df693670ef59534f5e74a3281f3ef338dace08e84e140fe` |
| Your built `C2KNXS2.UPD` (expected output) | `b1e6a51c6e855a627875a1f3b43e276386476cd908fd84c813bc41908e83426e` |
| Official `C2KNXS2.UPD` 1.87 (required input) | `f211191a573b7a5c0e694936871f76011a58d5861dd061301cdb0d8b83a8b3e5` |
| `SHA256SUMS.txt` | the checksums above |

## Reporting bugs
Open a GitHub issue (Bug report template) with the BUILD id (UTILITY → INFO → BUILD), your setup (decks, mixer,
Pro DJ Link or not), the file format, what you did, what you expected and what happened; a phone video helps.
Community and beta testing: Discord https://discord.gg/UHfG94zeW. Fixes and features are welcome as pull requests
(CONTRIBUTING.md).
