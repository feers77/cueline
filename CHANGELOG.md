# CHANGELOG

## 2.6 alpha -- 2026-12-21: RELEASE `R26A2r` / DEV `R26A2n` (labels MAIN 2.69 / GUI 2.63, source hash `fdbcb511`)
Alpha on the `alpha` branch. Stable is 2.5. Track titles in Japanese, Korean, Cyrillic, Greek, Latin-2 and
Turkish. **The new scripts are not tested on real decks** (emulator only).
Changes since 2.5:
- **Track titles in more scripts:** browse, player, INFO and the letter-jump box draw Japanese, Korean (KS X 1001),
  Cyrillic, Greek, Latin-2 and Turkish from the deck's own font banks. Cue comments too. Chinese is not in this
  alpha. A character with no glyph still shows `?`. **The new scripts are not tested on real decks** (emulator only).
- **Everything else is 2.5.**
- **Versioning:** MAIN 2.69 / GUI 2.63; UTILITY > INFO > BUILD shows
  `Cueline-2.6 <hash>`. 2.6 alpha installs over 2.5, 2.4, 2.3.1, 2.3, 2.2, 2.1.1 and 2.1 without a factory reset.

Known issues: KEY SHIFT has no effect on tracks of 48 / 88.2 / 96 kHz (they play unshifted). KEY SYNC with the 2.3
engine and the menu languages were checked in the emulator, not yet measured on real decks. The first preview over
LINK from another deck's USB can take a moment (the index is built once). The WAVEFORM meter may sit 1 pixel row off
vertically. Chinese titles are not drawn. Hangul outside KS X 1001 shows `?`.

## 2.5 -- 2026-12-21: RELEASE `R25R3r` / DEV `R25R3n` (labels MAIN 2.68 / GUI 2.62, source hash `fdbcb511`)
Bug-fix release: INFO over browse, waveform modes and blink, LINK preview, USB swap. No new features.
Changes since 2.4:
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
Known issues: KEY SHIFT has no effect on tracks of 48 / 88.2 / 96 kHz (they play unshifted). KEY SYNC with the 2.3
engine and the menu languages were checked in the emulator, not yet measured on real decks. The first preview over
LINK from another deck's USB can take a moment (the index is built once). The WAVEFORM meter may sit 1 pixel row off
vertically.

## 2.4 -- 2026-11-25: RELEASE `R24R3r` / DEV `R24R3n` (labels MAIN 2.32 / GUI 2.26, source hash `40366745`)
Small maintenance release: touch, phase meter and preview-decoder hardening from the code review. No new features.
Changes since 2.3.1:
- **Fast second tap on a Cueline touch control (bug fix):** a second tap that arrived within about 0.4 s of the
  first one was handed to the original firmware's touch map instead of being ignored. With the KEY SHIFT panel or the
  ZOOM – GRID row open over the BEAT LOOP / BEAT JUMP pads, a fast double tap on +1 / −1 could therefore set a loop
  or jump beats; on the browse strip it could move a paused deck. Such a tap is now ignored. Found by code review; in
  the unattended deck script two quick taps on +1 over open pads set no loop. Not yet tried by finger on the decks.
- **LINK phase meter, view change (hardening):** the deck's flags and the meter view are now read in one piece, and
  a new view is accepted only when two frames in a row agree, so a half-updated value cannot switch the view for
  one frame.
- **Scrolling waveform and its marks on one clock (hardening):** the position of the hardware-scrolled waveform is
  now computed from the same time stamp as the rest of the frame.
- **Preview decoder bounds (hardening):** a FLAC file with more channels than the preview supports, or a WAV file
  with an invalid block size, is refused instead of being read past the end of a buffer; an end-of-file case in the
  preview pre-roll is handled explicitly.
- **Small display fixes:** the PREVIEW playhead stays inside the strip at the very end of a track; five-digit numbers
  are printed in full; the wait spinner is cleared before EMPTY is shown; a damaged cue list can no longer be read
  past its end.
- **Tested on real decks:** two CDJ-2000NXS2 on Pro DJ Link ran a developer build of the same sources, one unattended
  script per deck. Script 1 (10 minutes, complete): three file formats, pop-ups, preview gestures, the touch tour
  of the pad row, header tiles and ZOOM – GRID with memory read-backs, 45 checks passed. Script 2 was stopped by
  hand after about 27 minutes: settings, LINK / MASTER / SYNC, a long loop with BROWSE and SHORT CUT inside it, and
  KEY SHIFT on eight long tracks with loops and searches had run (screen painted every second, no EMERGENCY LOOP,
  position 983–1014 ms of track per second); its last block, the taps on the phase meter under SYNC, did **not**
  run with this build. Nothing was checked by ear.
- **Versioning:** MAIN 2.32 / GUI 2.26 (DEV and RELEASE alike); UTILITY > INFO > BUILD shows
  `Cueline-2.4 <hash>`. 2.4 installs over 2.3.1, 2.3, 2.2, 2.1.1 and 2.1 without a factory reset.

Known issues: KEY SHIFT has no effect on tracks of 48 / 88.2 / 96 kHz (they play unshifted). KEY SYNC with the 2.3
engine and the menu languages were checked in the emulator, not yet measured on real decks. The first preview over
LINK from another deck's USB can take a moment (the index is built once). The WAVEFORM meter may sit 1 pixel row off
vertically.

## 2.3.1 -- 2026-11-24: RELEASE `R23U1r` / DEV `R23U1n` (labels MAIN 2.30 / GUI 2.24, source hash `49e8943c`)
Fix release for 2.3 (treble after KEY SHIFT, display bugs from a full code review) and CDJ-3000 proportions for the
phase meter and the player screen. Changes since 2.3:
- **Treble lost after using KEY SHIFT (bug fix, 2.3 has this bug):** once a shift (or KEY SYNC) had been used, going
  back to 0 / RESET left the audio running through the resampler at a fixed in-between position, which acts as a
  gentle low-pass (about −3 dB at 11 kHz in the worst case) until a 48 / 96 kHz track was loaded or the deck was
  switched off. At exactly 0 the samples now pass unchanged.
- **LINK phase meter as on the CDJ-3000:** the PHASE view has a fixed time scale (it no longer changes with the
  waveform zoom), beat marks on one side of each line and a centre line; the WAVEFORM view sits lower, with shorter
  marks. Changing the view by touch, or leaving the player screen, no longer hands the display scaler back in the
  same frame (a cause we suspect for doubled tick rows seen for a moment on real decks).
- **Player screen in CDJ-3000 proportions:** PLAYER, QUANTIZE, BEAT JUMP and BPM boxes, header tiles, track title
  (larger type), minute ruler (taller marks, half minutes), cue marker and loop-length label are resized and
  repositioned. The pad row (BEAT LOOP, BEAT JUMP, KEY SHIFT, GRID ADJUST) has larger pads; while it is open the
  waveform is half height with its top beat marks in place, and ZOOM – GRID moves above the pads. Touch areas moved
  with the drawing.
- **Overview, last 7 % of the track (bug fix):** the top-right corner of the overview was erased on every track,
  hiding hot cue and memory marks near the end.
- **Key names (bug fix, 2.3 has this bug):** showing a browse list with eight rows overwrote part of the internal
  table of key names used for KEY SYNC and the master key. Found by code review and confirmed in the emulator; its
  effect on a deck was not measured.
- **Smaller fixes:** the K.SYNC tile lights when KEY SYNC is on with a shift of 0; small labels (QUANTIZE, KEY) no
  longer run together; the WAVEFORM meter follows a zoom change while both decks are paused; the minute ruler shows
  minutes above 99; SOURCE shows the right total when used and free space come in different units; the waveform is
  read again after a load (a re-read that never ran); the hidden loop window of the original firmware is now
  switched off on every screen, not only on the player.
- **Tested on real decks:** two CDJ-2000NXS2 on Pro DJ Link ran two unattended scripts (9 and 33 minutes) on a
  developer build of the same sources, each script on both decks: four file formats, pop-ups, preview gestures, a
  touch tour of the new pad row, header tiles and ZOOM – GRID with memory read-backs, settings, LINK, KEY SHIFT on
  eight long tracks with loops and searches, and 27 taps on the phase meter under SYNC. No EMERGENCY LOOP. **Not
  checked by eye or ear on the decks:** the treble fix (verified in a host test of the resampler), the doubled tick
  rows.
- **Versioning:** MAIN 2.30 / GUI 2.24 (DEV and RELEASE alike); UTILITY > INFO > BUILD shows `Cueline-2.3.1 <hash>`.
  2.3.1 installs over 2.3, 2.2, 2.1.1 and 2.1 without a factory reset.

Known issues: KEY SHIFT has no effect on tracks of 48 / 88.2 / 96 kHz (they play unshifted). KEY SYNC with the 2.3
engine and the menu languages were checked in the emulator, not yet measured on real decks. The first preview over
LINK from another deck's USB can take a moment (the index is built once). The WAVEFORM meter may sit 1 pixel row off
vertically.

## 2.3 -- 2026-11-24: RELEASE `R23R1r` / DEV `R23R1n` (labels MAIN 2.20 / GUI 2.14, source hash `2cd1c93f`)
KEY SHIFT and KEY SYNC return with a new engine; one display bug fix. Changes since 2.2:
- **KEY SHIFT is back, with a new engine.** It now works *inside* the deck's own MASTER TEMPO engine, the way the
  CDJ-3000 does it: the original time-stretcher runs at tempo ÷ pitch and its output is resampled by the pitch
  ratio. No separate pitch shifter after the audio path any more, so the added delay is about 0.4 ms instead of the
  0.7–33 ms sawtooth of the 2.1 engine, and the "doubled" hi-hats are gone. Range −12 … +11 semitones. It works with
  MASTER TEMPO on **or off** (with it off the tempo fader still changes the pitch as usual, plus your shift), without
  touching the MASTER TEMPO key. Tempo and position stay exact (measured on real decks: 993–1010 ms of track per
  second at every shift).
- **KEY SYNC and the KEY SYNC BUTTON are back** in UTILITY and use the same engine.
- **Screen frozen for about 2½ minutes when a loop became active (bug fix, also present in 2.2):** on real decks,
  LOOP OUT or the 4-beat loop key on the player screen stopped the display (audio and keys kept working) and it
  came back by itself minutes later. The original firmware was still drawing its own hidden loop-shading window,
  one slow hardware copy per row. Cueline draws the loop itself, so that window is no longer drawn at all.
- **Seven menu languages again:** LANGUAGE offers English, French, German, Italian, Dutch, Spanish and Portuguese
  for the deck's own texts. Cueline's own screens stay in English.
- **Tested on real decks:** two CDJ-2000NXS2 on Pro DJ Link ran a 35-minute unattended script on a developer build
  of the same sources: eight long tracks (WAV 24, M4A, WAV 32 float, MP3, FLAC), three passes each with +4 and −5,
  MASTER TEMPO toggled every pass, a loop, a search and CUE / PLAY in every pass, then a long loop with SYNC,
  MASTER, BROWSE and SHORT CUT inside it. The screen was painted every second throughout; no EMERGENCY LOOP.
- **Versioning:** MAIN 2.20 / GUI 2.14 (DEV and RELEASE alike); UTILITY > INFO > BUILD shows `Cueline-2.3 <hash>`.
  2.3 installs over 2.2, 2.1.1 and 2.1 without a factory reset.

Known issues: KEY SHIFT has no effect on tracks of 48 / 88.2 / 96 kHz (they play unshifted). KEY SYNC with the new
engine and the menu languages were checked in the emulator, not yet measured on real decks. The first preview over
LINK from another deck's USB can take a moment (the index is built once). The WAVEFORM meter may sit 1 pixel row off
vertically.

## 2.2 -- 2026-11-22: RELEASE `R22R2r` / DEV `R22R2n` (labels MAIN 2.12 / GUI 2.06, source hash `7c0049ef`)
Stability and performance release, no new features. Changes since 2.1.1:
- **Screen stuck with garbage (bug fix):** after closing SHORT CUT over a browse list the rows sometimes did not
  come back, and a few seconds later the screen showed areas that had never been drawn and stopped reacting until
  the next screen change, while audio and transport kept working. A list Cueline draws now stays Cueline's: at
  worst you see empty rows with the wait spinner, and one turn of the rotary brings the page back.
- **Blank white INFO panel and corrupted bands (bug fix):** a window could reach the panel before it had been
  drawn. Windows are now hidden at the moment the deck composes them.
- **Display that almost stopped updating (hardened):** drawing no longer depends on the original firmware drawing
  something first; one foreign row on the canvas repaints the whole canvas.
- **Two Cueline decks on Pro DJ Link (bug fixes):** every place that needs "this deck's status" reads the deck's
  own record instead of the last status packet that arrived. Touch Cue no longer previews the other deck's loaded
  track, the other deck's cues and artwork are no longer shown, and the mixer's Link Monitor slot is announced only
  while the deck actually holds it.
- **Row colours as on the CDJ-3000:** playing = bright green, already played = dark green (only once the track was
  loaded *and* played), previewed = no mark.
- **Phase meter WAVEFORM view in LIGHT MODE:** the first part of the master's mini waveform has the same
  background as the rest.
- **KEY SHIFT and KEY SYNC are switched off in 2.2.** They are hidden in UTILITY and held off; the grey KEY SHIFT
  tile in the header stays. The 2.1 engine did not sound right on its own; they return in 2.3 with a new engine.
- **Tested on real decks:** two CDJ-2000NXS2 on Pro DJ Link ran a 33-minute unattended script (seven file formats,
  every pop-up, preview gestures, UTILITY and SHORT CUT settings, SYNC / MASTER, a 22-minute load / play / seek
  soak) with the screen painted every second throughout, then a power cycle with every setting kept.
- **Versioning:** MAIN 2.12 / GUI 2.06 (DEV and RELEASE alike); UTILITY > INFO > BUILD shows `Cueline-2.2 <hash>`.
  2.2 installs over 2.1 and 2.1.1 without a factory reset.

Known issues: the first preview over LINK from another deck's USB can take a moment (the index is built once).
After SHORT CUT over a list the rows can need one turn of the rotary to come back (not seen in 24 tries on real
decks). The WAVEFORM meter may sit 1 pixel row off vertically.

## 2.1.1 -- 2026-11-20: RELEASE `V4r211e` / DEV `V4n211e` (labels MAIN 2.11 / GUI 2.05, source hash `1c1a45f3`)
Link Cue fix release: 2.1 plus the changes below, nothing else. Changes since 2.1:
- **Link Cue with two Cueline decks (bug fix):** the mixer keeps a *single* Link Monitor slot and plays one source
  at a time. Until now every Cueline deck claimed that slot permanently, so two linked Cueline decks fought over
  it: the preview stuttered and you could hear the other deck. Now a deck claims the slot only while you are
  actually using Link Cue on it (a preview touch or Touch Cue) plus a few seconds, and an idle deck announces
  nothing at all -- so there is no collision, the deck you touch last takes the monitor, and it all happens by
  itself with no menu action.
  This is **not new in 2.1**: the same code is in 1.92 and earlier. It only ever showed when two decks ran Cueline
  with Link Cue at the same time, which is why a single Cueline deck was never affected.
- **UTILITY > PRO DJ LINK > LINK CUE (OFF / PREVIEW / CUE / BOTH) is visible in the release build** -- it used to
  appear only in developer builds -- and it is now saved across a power cycle (default BOTH). Handy as a manual
  override: set one deck to OFF and only the other one ever feeds the mixer. It is saved only when the deck's
  HISTORY name is 23 characters or shorter; with a longer name it comes back as BOTH.
- **Still being improved:** the hand-over from one deck to the other takes a moment, so the monitor starts with a
  short delay; and if you hold a preview on both decks at the same time the audio can still interleave for a few
  seconds. Both are on the list for a later release.
- **Nothing else changed:** same features, same screens and the same source as 2.1 otherwise.
- **Versioning:** MAIN 2.11 / GUI 2.05 (DEV and RELEASE alike); UTILITY > INFO > BUILD shows
  `Cueline-2.1.1 <hash>`. 2.1.1 installs over 2.1 without a factory reset.

Known issues: the WAVEFORM meter may sit 1 pixel row off vertically; PHASE and 4 BARS views unchanged (CPU).

## 2.1 -- 2026-11-20: RELEASE `V4r21` / DEV `V4n21` (labels MAIN 2.10 / GUI 2.04, source hash `e2a70b09`)
Stable: tested in our emulator and confirmed on real decks. Changes since 1.92 beta:
- **Settings survive power-off again (bug fix):** on 1.92, KEY SHIFT, KEY SYNC, CLASSIC key format and the BEAT
  JUMP value could come back changed (forced ON / CLASSIC) after switching the deck off and on. Fixed, confirmed on
  real decks with a 2.1 development build. Cueline's settings are now stored in a **versioned, checksummed** record:
  a damaged or unknown record falls back to the defaults instead of odd values, and settings saved by 1.92 are
  carried over.
- **Stock pop-ups drawn correctly:** the deck's own dialogs (MY SETTINGS, REMOVE ALL TRACKS and the other stock
  pop-ups that Cueline does not redraw) are drawn by the deck itself in their normal place, with the selected option
  readable (dark text on the white cursor bar). Editing a value in UTILITY no longer leaves a blank box over the
  value list.
- **Green KEY on the selected row:** the harmonic-match green KEY cell now also shows on the cursor row in BROWSE,
  as on the CDJ-3000.
- **Hot-cue badges on the browse strip:** the mini overview at the top of BROWSE shows the loaded track's hot cues,
  memory cues and cue mark (CDJ-3000 style).
- **Preview gesture (CDJ-3000 style):** the row you press is the one that is previewed for the whole gesture;
  sliding up or down while previewing no longer switches tracks (left / right still seeks), and the previewed row
  ends selected with LOAD. A press on the preview column never scrolls the list.
- **Update safety:** the 3BAND waveform code now also stays inactive in update mode, like the rest of Cueline.
- **Master waveform over LINK, diagnostics:** more robust reading of the master's waveform data block and a
  diagnostic for the CDJ-3000 "error" reply we have seen, to track down an empty WAVEFORM meter with some 3000 setups.
- **Cueline Web Builder:** build Cueline in your browser, nothing to install; your file never leaves your computer.
- **macOS app:** `CuelineBuilder-macOS.zip` (Intel and Apple Silicon), drag and drop like the Windows builder.
- **Versioning:** MAIN 2.10 / GUI 2.04 (DEV and RELEASE alike); UTILITY > INFO > BUILD shows `Cueline-2.1 <hash>`.

Known issues: the WAVEFORM meter may sit 1 pixel row off vertically; PHASE and 4 BARS views unchanged (CPU).

## 1.92 beta (release candidate of 2.0) -- 2026-11-19: RELEASE `V4r60j192` / DEV `V4n60j192` (labels MAIN 1.92 / GUI 1.86, source hash `c5e8e0f3`)
Pre-release: may contain bugs. Changes since 1.91 beta:
- **MY SETTINGS now loads from USB again (bug fix):** inserting a USB stick that holds your rekordbox MY SETTINGS
  makes the deck offer its own "MY SETTINGS" LOAD dialog. On 1.89–1.91 that stock dialog was hidden behind the
  Cueline screen as a black box, so its LOAD button could not be pressed and the settings never loaded. The dialog
  is now shown by the deck in its normal place with its button working. Your deck's own menus — TAG LIST, SORT,
  LIST MENU, LOAD PREVIOUS TRACK — are drawn exactly as before.
- **Versioning:** MAIN 1.92 / GUI 1.86 (DEV and RELEASE alike); UTILITY > INFO > BUILD shows `Cueline-1.92 <hash>`.

Known issues: the WAVEFORM meter may sit 1 pixel row off vertically; PHASE and 4 BARS views unchanged (CPU).

## 1.91 beta (release candidate of 2.0) -- 2026-11-18: RELEASE `V4r59j191` / DEV `V4n59j191` (labels MAIN 1.91 / GUI 1.85, source hash `fe67930a`)
Pre-release. Changes since 1.90 beta:
- **LINK WAVEFORM meter on its own hardware layer (GR1)** (`-DV2_GR1METER -DV2_SC0BYP`, `mods/v2ui/gr1meter_*.inc`):
  the master's waveform scrolls on the display's GR1 layer at full width and full resolution, smooth in every
  state (playing, paused, unsynced, as master). The same layer is used in all of them, so there is no switching
  between hardware and CPU drawing; the CPU strip only fills in for a few frames while the layer is rebuilt after a
  zoom change, a jump or a new master waveform.
- **The main waveform band is drawn alone on its own layer again** (GR2): the 1.89/1.90 shared-layer meter is gone,
  and so is its flicker.
- **WAVEFORM meter colours:** the GR1 colour matrix now uses the documented pass-through (unity gain 0x100,
  DC offset 0x80, as Renesas' VDC5 driver), so mid and dark colours are no longer crushed (before: violet-blue look).
- **WAVEFORM meter 1-pixel horizontal alignment fix** (scaler 0 horizontal start in the SC0BYP setup).
- **Far-zoom flicker fixed** (the slight white flicker of thin peaks at the farthest zoom levels in 1.90).
- **Versioning:** MAIN 1.91 / GUI 1.85 (DEV and RELEASE alike); UTILITY > BUILD shows `Cueline-1.91 <hash>`.

Known issues: the WAVEFORM meter may sit 1 pixel row off vertically; PHASE and 4 BARS views unchanged (CPU).

## 1.90 beta (release candidate of 2.0) -- 2026-11-18: RELEASE `V4r58j190` / DEV `V4n58j190` (labels MAIN 1.90 / GUI 1.84, source hash `5f21f1ac`)
Pre-release. Changes since 1.89 beta:
- **LINK strip no longer jumps when your deck is the master:** with no remote master, the PHASE ticks are placed
  on the main band's own columns (the band's grid), so they stay locked to the band.
- **Smooth strip while your deck is paused or cued:** the GR2 hardware meter is used only while your deck plays
  forward; paused / cued, the CPU strip with half-column steps takes over (no small jumps while the master plays).
- **Cueline Builder:** its final message now lists the install steps, including unplugging the Pro DJ Link (LAN)
  cable and UTILITY > DUPLICATION > DEFAULT before installing (and for going back to stock).
- **Versioning:** MAIN 1.90 / GUI 1.84 (DEV and RELEASE alike); UTILITY > BUILD shows `Cueline-1.90 <hash>`.

Known issue: a slight white flicker at the farthest zoom levels (1-pixel steps of thin peaks at slow scroll
speeds); to be addressed for 2.0.

## 1.89 beta (release candidate of 2.0) -- 2026-11-18: RELEASE `V4r58h189` / DEV `V4n58h189` (labels MAIN 1.89 / GUI 1.83, source hash `b5b0238d`)
Pre-release. Changes since v4.0.0:
- **LINK phase meter on the GR2 hardware layer** (`-DV2_GR2METER`, `mods/v2ui/gr2meter.inc`): the WAVEFORM view
  is drawn by the display's GR2 layer once the master has been steady for 500 ms (CPU strip otherwise, same look);
  even 1-pixel scrolling with half-column steps (`-DV2_MSUB`), no blinking grid ticks; its beat spacing matches
  the main band at every zoom. The PHASE view follows the band's zoom scale (before: a fixed 100 px/s) and the
  own-deck line uses the band's smoothed position (CDJ-3000 style).
- **LINK OFFSET** (UTILITY > PRO DJ LINK, both profiles): OFF | -10 ... +55 ms, moves the meter's master line
  earlier; default OFF (= like the CDJ-3000), not saved.
- **Master waveform fetch retry:** when the master's waveform is missing, the fetch is retried after 12, 24 and
  48 s, then every 60 s (before: grid only until the next track).
- **CDJ-3000 precise position (0x0b)** (`mods/link0b`): sent every 30 ms to CDJ-3000 and Cueline peers only (never
  to stock NXS2s, DJMs or rekordbox); a master's 0x0b feeds the meter. The 3000-format status (sent to 3000s only)
  sets byte 0xCD bit 0x20 so a CDJ-3000's WAVEFORM view draws a Cueline master's waveform (emulator, 3000 fw 3.22).
- **Zoom cache:** the neighbouring zoom levels are kept in a pool of hardware rings, so a zoom change shows in the
  same frame. At the two widest zooms only bar lines are drawn (less flicker, as on the CDJ-3000).
- **WAVEFORM FULL / HALF** now applies to 3BAND too; FULL (default) = drawn up from the bottom at full height,
  HALF = mirrored (the meaning of the two labels is swapped against v4.0.0). The UTILITY / SHORT CUT preview
  strip updates live.
- **Fixes:** TRACK SEARCH on a paused deck could leave the waveform / time undrawn until PLAY; stale pixels after a
  needle search or CUE on a paused deck (needle fix); D-cache purge of the GR3 buffers after each frame against
  artefacts after loads (`-DV2_G3PURGE`); faster bottom time display.
- **KEY SHIFT engine ks3:** cleaner splices and a ~12 ms glide when the amount changes.
- **RELEASE:** the kill switches are no longer shown in UTILITY (they stay ON; DEV keeps them, plus the new
  LINK 0x0B switch); the UTILITY header and boot line read "Cueline"; UTILITY > BUILD shows `Cueline-1.89 <hash>`.
- **Versioning:** Cueline now uses the deck's version labels: this beta is MAIN 1.89 / GUI 1.83 (DEV and RELEASE
  alike); 2.0 follows. Install after UTILITY > DUPLICATION > DEFAULT (LAN cable disconnected).

## v4.0.0 -- 2026-11-17: RELEASE `V4r8` / DEV `V4n44` (first public test release; withdrawn, replaced by 1.89 beta)
- Fixes and polish after V4r2 / V4n38 (emulator-verified; per-change notes are in the source headers of `mods/`).
- **Languages:** the deck's menus keep only English and Spanish (`lang2`: the 16 other stock menu languages
  removed; `guitrim_cjk`: the Chinese and Korean font banks; `reclaim`: the non-Latin text code pages), to free
  firmware space for the new features. For another menu language, stay on the official firmware.

## V4r2 / V4n38 -- 2026-11-16 (bump 421 / 420, source hash `4e0038b8`)
- **Two build profiles** from one tree (`PROFILE=release|dev ./build.sh`): RELEASE has every feature and no test
  tooling (nothing on UDP 50098/50099, no autotest / HUD / TEST LOG); DEV adds the tooling (`dev/DEV_TOOLS.md`).
  A release build refuses dev flags / mods.
- **WAVEFORM FULL / HALF** (UTILITY > DISPLAY): now sets the overview strip and the browse rows' mini waveforms
  (mirrored / upward; default FULL since the latest builds, HALF before); the detail band is always the mirrored 3000 waveform (deck feedback
  on V4n37).
- **BLACK BOX** event recorder (MENU + BACK 3 s -> `C:/BLACKBOX.BIN`, automatic dumps on errors; DEV also streams
  it on the RED log) + its kill switch (8th).
- **KEY SYNC with CDJ-3000s**: our status packet carries the 3000 key fields (0x180 bytes, 0x124 = 1, 0x16C = 1,
  KEY SHIFT in 0x164, sounding key in 0x15C without our KEY SHIFT); a 3000 master's KEY SHIFT is followed.
- **KEY FORMAT** CLASSIC / ALPHANUMERIC everywhere.
- **MENU / SHORTCUT / INFO 60 fps** (emulator 30 / 30 / 4 before), close-path glitch fixed.
- **Traceability**: UTILITY > BUILD, build record at 0x08014180, `cmd.py ver`, BUILDS.tsv; **kill switches**
  (LINK KEY STATUS, KEY SYNC, LINK CUE, MASTER WAVE NFS, MASTER WAVEFORM, HW BAND LAYER, LINK ROW PREVIEW,
  BLACK BOX); RED-log HUD capture fixed (GUI records taken before MAIN clears the RX slot).
- MAIN room: lang2 block moved 0x08017000 -> 0x08017C00 (UTILITY table grew to 42 / 43 items).
- Not in these builds: jogcue (cue-marker blink on the jog centre) and jogtest.

## V4n25 .. V4n35 (2026-11-13 / 14)
- **6 zooms** (the 3000's sixth level), **slip ghost**, **HOT CUE COLOR** honoured, **UTILITY help texts**,
  **SOURCE list** for the LINK key, LOAD button on the selected browse row, **tempo takeover** arrow after SYNC
  off, network commander + RED log for the rig (`cmd.py`), real-rig plans (solo / two decks / KEY SYNC / Link
  Cue). V4n35: all real-rig plans PASS on the author's decks.

## V4a .. V4n24 = RC1 (2026-11-11 / 13)
- Waveform band on the **VDC4 hardware layer GR2** (2-ring buffer, chroma key on GR3): 59-60 fps on the deck;
  1-px steps by moving the GR2 window (the real VDC4 ignores STA_POS); whole-pixel zooms 1-2.
- **Master WAVEFORM** view in the phase meter (the master's PWV5 + PQT2 over Pro DJ Link, message 0x31).
- **KEY SHIFT** front end, **KEY SYNC**, KEY SYNC BUTTON on pad D/H, CDJ-3000 master key from its status packet
  (`ks3k`) -- in our own builds; see the README for this package.
- Artwork on the MAIN JPU with a software fallback, cue colours + comments, CONTINUE auto-load follow-up.
- `reclaim` / `guitrim_cjk`: MAIN and GUI room (GUI ~2.9 MB under stock).

## V3 (2026-11-05 / 11)
- Our own GUI renderer (`mods/v2ui`) for every screen we own in CDJ-3000 layouts; Day Mode; EN/ES only (`lang2`).
- No-analysis tracks show nothing analysis-derived; WAVEFORM COLOR; overview / overlays / playhead.
- Touch: drag + momentum, pads, beat loop / beat jump. Link Cue to the DJM-A9, WAV 32-bit, Players 5/6.
- **Update-mode safety rule** after the V3 update race: every MAIN mod gated on `*0x0A35DF3C == 1`; the
  permanent racegate on every build for the deck.
