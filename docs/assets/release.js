// SPDX-License-Identifier: Apache-2.0
// ============================================================================================
//  CUELINE RELEASE INFO -- THE ONE PLACE TO BUMP WHEN A NEW VERSION IS PUBLISHED.
//
//  Every version number, build id, download link and "what's new" text on the site is filled
//  from this object (elements marked data-rel="..." / data-rel-href="..." in the HTML).
//  The builder itself reads ../config.json (written by tools/sync_from_repo.py); its
//  "version_label" must name the same version as `version` below. tools/check_site.mjs checks it.
//
//  To publish 2.5: change the values below, replace config.json + cueline.delta (+ py/ if the
//  builder changed) with the 2.5 ones, run tools/run_test.sh, then deploy the folder.
// ============================================================================================
window.CUELINE_RELEASE = {
  version: '2.5',                               // shown as "Cueline 2.4"
  tag: 'v2.5.0',                                // GitHub release tag (download links)
  buildId: 'Cueline-2.5 fdbcb511',              // what UTILITY > INFO > BUILD shows after installing
  main: '2.68',                                 // device version, MAIN
  gui: '2.62',                                  // device version, GUI
  installsOver: 'Cueline 2.4, 2.3.1, 2.3, 2.2, 2.1.1 or 2.1',   // older versions it installs straight over
  exeSha256: 'a457c3c3d5a3931a1d4e67576dd0860ee9c32f0e6c895dd024a4c37ccb85e89e',   // CuelineBuilder.exe
  macSha256: 'a1879ddcdcff6fa80a7bbb73a965d360d50fc160df061749d9301419857dc181',   // CuelineBuilder-macOS.zip
  summary: 'Bug-fix release: INFO over browse, waveform modes, LINK preview, USB swap. No new features.',
  whatsNew: [                                   // [title, text] pairs for the landing page
    ['INFO over browse (fixed)',
      'Leaving a Cueline screen no longer leaves a white panel. Confirmed on real decks.'],
    ['Waveforms (fixed)',
      '3BAND / RGB / BLUE keep their look after a mode change and a new load; less blink at zooms 3-4.'],
    ['LINK preview (hardening)',
      'A short USB/NFS read no longer drops the preview lookup.'],
    ['USB swap (fixed)',
      'After USB STOP, a new stick no longer reuses the previous database handle.'],
    ['Cueline Sans',
      'Published builds and this Web Builder use Cueline Sans.'],
  ],
  repo: 'https://github.com/feers77/cueline',
};
