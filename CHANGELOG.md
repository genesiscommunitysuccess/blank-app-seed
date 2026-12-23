# Changelog

## [5.37.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.36.4...v5.37.0) (2026-12-23)


### Features

* generated apps install foundation-ui 15.128.0, which has the Private Mind tier GENC-2080 b77a179
* the AI chat proxy serves Private Mind, so a generated app's assistant can run on it GENC-2080 76d3a1c
* the AI chat proxy serves Private Mind, so a generated app's assistant can run on it GENC-2080 (#684) 70c7664
* the Private Mind proxy raises off-thinking and drops images for the models that cannot take them GENC-2080 7e5ee17


### Bug Fixes

* apply the review suggestions on the Private Mind proxy header, comment, README and rewrite checks GENC-2080 1b6d804
* check the Private Mind app end to end and tighten the proxy's rule checks GENC-2080 4337c12
* remove the empty line before declarations in the web-components styles GENC-2080 e765aee
* reword the vendor description in the AI config schema and re-pin its digest GENC-2080 a0e577b
* the AI config schema is 1.10.0 now that its vendor list has Private Mind GENC-2080 d86701b

## [5.36.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.36.3...v5.36.4) (2026-12-18)


### Bug Fixes

* generated apps install foundation-ui 15.123.2, matching Genesis Create GENC-2140 3e90071
* generated apps install foundation-ui 15.123.2, matching Genesis Create GENC-2140 (#683) 9207739

## [5.36.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.36.2...v5.36.3) (2026-12-18)


### Bug Fixes

* an entity manager set to sizeColumnsToFit false keeps its configured column widths instead of fitting the grid GENC-2096 dfacd5b
* grid columns fit the grid and stay resizable, as every grid starts from autoSizeStrategy instead of grid-autosizing GENC-2096 370c454
* grid columns fit the grid and stay resizable, as every grid starts from autoSizeStrategy instead of grid-autosizing GENC-2096 (#682) a57d7fb

## [5.36.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.36.1...v5.36.2) (2026-12-17)


### Bug Fixes

* move GSF to 10.0.7 and Auth to 10.0.2 GSF-9474 373da06
* move GSF to 10.0.7 and Auth to 10.0.2 GSF-9474 (#681) 8c034c3

## [5.36.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.36.0...v5.36.1) (2026-12-16)


### Bug Fixes

* generated apps install foundation-ui 15.120.0 GENC-2029 (#680) e7dbe59
* generated apps install foundation-ui 15.120.0, with the overflow filter row, filter strip and Rapid fixes GENC-2029 a4f068d

## [5.36.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.35.3...v5.36.0) (2026-12-16)


### Features

* charts grouped by a linked key label their groups with the linked table's names GENC-2096 039fc0f
* enum charts take their tones, values are compact, pie slices are labelled GENC-2096 f333c3d
* enum tones can name palette colours, and values match by their alias GENC-2096 3312af3
* generated screens show enum labels and tones, amounts in their currency and state-gated actions GENC-2096 547ac65
* generated screens show enum labels and tones, amounts in their currency and state-gated actions GENC-2096 (#678) 971eb1e


### Bug Fixes

* a failed link-label lookup waits out its cooldown instead of retrying on every render GENC-2096 94af43c
* bar charts group by their category, helpers match enum values by label, formatAmount for custom screens GENC-2096 e301037
* blankWhenEmpty leaves an empty enum cell empty instead of drawing an empty pill GENC-2096 89a6c0f
* entity manager grids fit their columns with gridAutosizing, which the current grid reads GENC-2096 ce7e9ab
* every chart showing a linked key gets its name, text keys stay text, and a failed lookup is retried GENC-2096 66bb4cf
* gates read their own enum, create defaults come only when asked, link labels look up only shown keys, and apps install foundation-ui 15.119.0 GENC-2096 c31999e
* generated apps pass the new oxlint and oxfmt, and the full app covers link labels and empty enum cells GENC-2096 c31a646

## [5.35.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.35.2...v5.35.3) (2026-12-10)


### Bug Fixes

* generated apps install foundation-ui 15.115.0, with the document manager polish [FUI-2463](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2463) 33a015d
* generated apps install foundation-ui 15.115.0, with the document manager polish [FUI-2463](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2463) (#677) 0eedeb7

## [5.35.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.35.1...v5.35.2) (2026-12-10)


### Bug Fixes

* PBC elements at the layout's end float over the page, so the alerts flyout opens in place [FUI-2675](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2675) 19beb95
* the alerts flyout opens over the page, not below it [FUI-2675](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2675) (#676) 69cc900

## [5.35.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.35.0...v5.35.1) (2026-12-10)


### Bug Fixes

* React FlexLayout pages have one gutter, the content area's [FUI-2675](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2675) feea31f
* React FlexLayout pages have one gutter, the content area's [FUI-2675](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2675) (#675) 308d630

## [5.35.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.34.0...v5.35.0) (2026-12-09)


### Features

* client templates use Rapid's modern style on a flex scaffold [FUI-2675](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2675) d5c29f5
* client templates use Rapid's modern style on a flex scaffold [FUI-2675](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2675) (#674) 467d5de
* the page scrolls in the content area, with room for shadows and a themed scrollbar [FUI-2675](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2675) 2c1ad51


### Bug Fixes

* generated apps install foundation-ui 15.113.0, the release with Rapid's modern style [FUI-2675](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2675) 3010b2e
* React apps pin ag-grid 36.3.0, and the web components layout passes oxfmt [FUI-2675](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2675) ec4d44c

## [5.34.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.33.1...v5.34.0) (2026-12-09)


### Features

* an AI chat app generated with no vendor starts on Anthropic, as Create does GENC-2049 4211ce9
* an AI chat app generated with no vendor starts on Anthropic, as Create does GENC-2049 (#673) 11e1ff8

## [5.33.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.33.0...v5.33.1) (2026-11-26)


### Bug Fixes

* move GSF to 10.0.4 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) a53e6e7
* move GSF to 10.0.4 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#671) b027b67

## [5.33.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.32.7...v5.33.0) (2026-11-24)


### Features

* an exported app's AI chat offers every vendor whose key is set on its server GENC-2038 aa079bc
* the AI chat proxy serves every vendor whose key is set, OpenAI and the Claude 5.5 models included GENC-2038 (#670) 16f72d1
* the AI chat proxy talks to OpenAI, for an app whose chat uses it GENC-2038 a644ad0


### Bug Fixes

* generated apps install foundation-ui 15.109.0, the release with OpenAI tiers, the Claude 5.5 tiers and the vendor picker GENC-2038 cd235d6
* generated apps run the Claude 5.5 tier models with the FUI that ships them GENC-2038 0acf3f3
* the AI chat proxy passes on the Claude 5.5 beta header and keeps its models in step with FUI's tier table GENC-2038 2fa45a3

## [5.32.7](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.32.6...v5.32.7) (2026-11-19)


### Bug Fixes

* update FUI to 15.99.3 so charts with a meta entry on their series or colour field render GENC-1951 290d254
* update FUI to 15.99.3 so charts with a meta entry on their series or colour field render GENC-1951 (#667) 75a3fd4

## [5.32.6](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.32.5...v5.32.6) (2026-11-18)


### Bug Fixes

* move GSF to 10.0.2 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 38806f5
* move GSF to 10.0.2 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#666) 88c26d9

## [5.32.5](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.32.4...v5.32.5) (2026-11-16)


### Bug Fixes

* update FUI to 15.96.2 so grids fed by rowData render GENC-0 a97a636
* update FUI to 15.96.2 so grids fed by rowData render GENC-0 (#665) 5a6e819

## [5.32.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.32.3...v5.32.4) (2026-11-12)


### Bug Fixes

* update FUI to 15.95.1 so grids save their column state GENC-1876 265c997
* update FUI to 15.95.1 so grids save their column state GENC-1876 (#664) 66563df

## [5.32.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.32.2...v5.32.3) (2026-11-10)


### Bug Fixes

* the BDD tests' reply checks pass again on BDD framework 4.0.1 GENC-0 f72340d
* the BDD tests' reply checks pass again on BDD framework 4.0.1 GENC-0 (#663) 8b600d2

## [5.32.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.32.1...v5.32.2) (2026-11-09)


### Bug Fixes

* move GSF to 10.0.1 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 11152e7
* move GSF to 10.0.1 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#662) 0e405de

## [5.32.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.32.0...v5.32.1) (2026-11-06)


### Bug Fixes

* the BDD tests' Allure tasks work on Gradle 9 GENC-0 723e854
* the BDD tests' Allure tasks work on Gradle 9 GENC-0 (#661) ee4b92d

## [5.32.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.31.1...v5.32.0) (2026-11-06)


### Features

* give an app on GSF 10 its MCP server GENC-1615 86bfcd3


### Bug Fixes

* address release workflow review comments 67ce8c3
* address second round of release workflow review comments 4a1c5f5
* Artifactory-first resolution, and restore mavenLocal scoped to the PBC (GSF-8370) 5260bf2
* Artifactory-first resolution, and restore mavenLocal scoped to the PBC (GSF-8370) (#630) 0f42829
* backport main to prerelease [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#599) 841793f
* backport main to prerelease [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#616) 545eb21
* Bump BDD framework (bddVersion) from 3.5.30 to 3.5.73 GENC-0 (#609) 4b8bb58
* Bump BDD framework (bddVersion) from 3.5.73 to 3.5.75 GENC-0 c7b9c8f
* Bump BDD framework (bddVersion) from 3.5.73 to 3.5.75 GENC-0 (#635) 8311f42
* **client:** resolve the client buildscript from Artifactory (GSF-8370) aa79998
* **client:** resolve the client buildscript from Artifactory (GSF-8370) (#631) c636679
* default dist-tag to latest when semantic-release channel is null ce5a216
* gate mavenLocal behind useMavenLocal instead of a group filter (GSF-8370) 4f65722
* merge main into prerelease GENC-1362 (#589) c7eed71
* point the commented-out pipeline process at the 10.0 package and pipelines script GSF-8575 865828e
* point the commented-out pipeline process at the 10.0 package and pipelines script GSF-8575 (#648) 535462b
* restore the genesisDeploy toggle so the Docker image gets genesis-home [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) d8f0399
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0ea031d
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) b1155f0
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 2b31d47
* use jakarta.inject in scaffolded EventHandlerTest (GSF-7926) 6a99497

## [5.31.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.31.0...v5.31.1) (2026-11-05)


### Bug Fixes

* update FUI to 15.92.0 GENC-1829 d409dfa
* update FUI to 15.92.0 GENC-1829 (#660) af2c443

## [5.31.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.30.7...v5.31.0) (2026-11-02)


### Features

* every generated app ships the FDC3 helper and package GENC-1812 dec6f11
* every generated app ships the FDC3 helper and package GENC-1812 (#657) c9b0b5e


### Bug Fixes

* the FDC3 helper reuses one DefaultFDC3, built on first use GENC-1812 4d12979

## [5.30.7](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.30.6...v5.30.7) (2026-11-02)


### Bug Fixes

* update FUI to 15.90.0 [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 2f2f28c
* update FUI to 15.90.0 [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#656) 4d67c2e

## [5.30.6](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.30.5...v5.30.6) (2026-10-28)


### Bug Fixes

* update FUI to 15.86.1 GENC-1739 (#654) 7f2593b
* update FUI to 15.86.1 so the AI assistant draws its own Close button GENC-1739 c7adfaa

## [5.30.5](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.30.4...v5.30.5) (2026-10-23)


### Bug Fixes

* update FUI version GENC-1742 99ebde2
* update FUI version GENC-1742 (#653) a706a2a

## [5.30.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.30.3...v5.30.4) (2026-10-23)


### Bug Fixes

* keep the header mounted while the socket reconnects GENC-1742 1adc6ee
* keep the header mounted while the socket reconnects GENC-1742 (#652) 688d803

## [5.30.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.30.2...v5.30.3) (2026-10-14)


### Bug Fixes

* update FUI to 15.72.0 so lazily imported PBC deps don't re-optimize mid-load GENC-0 46b0a42
* update FUI to 15.72.0 so lazily imported PBC deps don't re-optimize mid-load GENC-0 (#651) f4a3dee

## [5.30.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.30.1...v5.30.2) (2026-10-14)


### Bug Fixes

* stop generated apps depending on the zero design system [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 30475a7
* stop generated apps depending on the zero design system [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#650) 4ef62ff

## [5.30.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.30.0...v5.30.1) (2026-10-13)


### Bug Fixes

* keep the AI chat proxy compiling next to an app's RESULT enum GENC-1681 bdb8bb1
* keep the AI chat proxy compiling next to an app's RESULT enum GENC-1681 (#649) 3253624

## [5.30.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.29.0...v5.30.0) (2026-10-09)


### Features

* give an app that asks for one an MCP server, reads only on GSF 8.15 GENC-1615 10c2763
* give an app that asks for one an MCP server, reads only on GSF 8.15 GENC-1615 (#646) 84d8129


### Bug Fixes

* accept more punctuation in MCP contexts, publish the MCP port in Docker, and warn before a GSF upgrade GENC-1615 a5b724d

## [5.29.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.28.1...v5.29.0) (2026-10-07)


### Features

* check the declared row-action shapes against the installed assistant GENC-1611 d53350c
* declare that the seed's assistant runs key-row actions GENC-1611 02a2ab8
* let the AI chat run key-only handlers as key-row actions GENC-1611 (#645) bcd9d57


### Bug Fixes

* pin ag-grid-community 36.2.0 in a React app, the version FUI 15.54.0 peers on GENC-1611 9e7d56e
* update FUI version to 15.54.0, which runs key-row actions GENC-1611 8841afb

## [5.28.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.28.0...v5.28.1) (2026-10-05)


### Bug Fixes

* update FUI version GENC-1611 cacf246
* update FUI version GENC-1611 (#644) a2812ea

## [5.28.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.27.1...v5.28.0) (2026-10-02)


### Features

* add desktop and headless Genesis Start scripts to the client GENC-1609 2806180
* add the AI assistant to an AI app, in a chat bubble GENC-1611 (#638) 5a04d57
* add the AI chat panel to an AI app, loading the assistant the first time it opens GENC-1611 b6d31f5
* always depend on the AI assistant in a React app, so a preview base already has it GENC-1611 393c84b
* copy Create's schema 1.6.0 and cases 1.8.0, with modifies and deletes named by key GENC-1611 65f4621
* copy to the AI config only what the seed declares its assistant reads GENC-1611 b07cf57
* copy to the AI config only what the seed declares its assistant reads GENC-1611 (#642) 4385268
* give an AI app the assistant package and build it with AI switched on GENC-1611 660ca45
* keep a key only where it names a row, and check a modify's key through CI GENC-1611 c238ab3
* move Genesis Start to 0.1.15, the first launcher that can run headless GENC-1609 81136ae
* open the AI assistant from a chat bubble GENC-1611 212bce1
* pass queries, references and row actions to the AI chat GENC-1611 (#643) 92d7c5e
* pin UI 15.47.0 and pass its queries and references to the chat GENC-1611 37ebdfd
* pin UI 15.50.0 and pass row actions and keys to the chat GENC-1611 6aafccd
* ship the AI chat proxy with a React app that asks for it GENC-1609 4b67a7a
* ship the AI chat proxy with a React app that asks for it GENC-1609 (#636) 76dabeb
* write a row action's fields as the chat reads them, and check them through CI GENC-1611 fa0f782
* write the chat panel's configuration into an AI app GENC-1611 6eff2c2


### Bug Fixes

* accept a lowercase content-type from a proxy GENC-1609 8002275
* allow the reasoning tier's models in the proxy GENC-1609 0a9c11d
* answer 424 when the AI key cannot be read, never an exception GENC-1609 6cdb268
* answer the chat panel as JSON whatever it accepts GENC-1609 9c3cbb7
* ask Google's repository only for the launcher's androidx artifacts, after Genesis's own GENC-1609 1788d9b
* bound what the proxy will parse from a request body GENC-1609 032f00b
* build the AI limits into the proxy so a rewritten sysdef cannot drop them GENC-1609 8144dec
* document only the environment route for the AI keys GENC-1609 f56f8e0
* fail the AI declaration check on a GENESIS_AI_CONSUMES it cannot use GENC-1611 35ab208
* give each user their own assistant session and check the right on every mount GENC-1611 aedc3e3
* hold Gemini to one candidate so the token cap is the real cap GENC-1609 f238852
* keep a bad key and failed calls out of replies and logs GENC-1609 2da7ed6
* keep the key out of vendor replies and bare model ids in the proxy GENC-1609 1865ad5
* move the UI packages to 15.45.0 GENC-1611 9f85173
* put the AI settings in the system definition the server reads GENC-1609 8082946
* raise the router body cap above the chat proxy's 5 MiB limit GENC-1609 42d8bca
* read the AI keys from the environment, never the system definition GENC-1609 32d5249
* refuse a nonsense AI_MAX_OUTPUT_TOKENS instead of guessing, and never clamp below 1 GENC-1609 ae9cadc
* refuse every model when the allow-list is empty GENC-1609 be10603
* refuse fallback models instead of vetting them GENC-1609 a32f906
* refuse Gemini's snake_case spellings of the capped fields GENC-1609 83401f7
* reply through the router's stateless JSON writer GENC-1609 8bc9148
* run chat calls outside a database transaction GENC-1609 97784a2
* say plainly that a sent vendor call runs to completion GENC-1609 7fa161f
* stop holding a thread for the whole vendor call GENC-1609 6ab3e9b
* stop logging every chat request with the caller's session GENC-1609 4c1eaf9
* use inject, not the deprecated injector, in the proxy GENC-1609 f0fae49
* warn against requiresAuth and make the auth checks exact GENC-1609 399ea9b

## [5.27.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.27.0...v5.27.1) (2026-09-24)


### Bug Fixes

* move the UI packages to 15.39.0 and onto the stable grid they ship GENC-1611 (#637) f7314a5
* register the Angular grid with the stable grid's own styles, not the legacy ones GENC-1611 740cdbc

## [5.27.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.26.0...v5.27.0) (2026-09-18)


### Features

* update FUI to 15.34.1 and drop ag-grid-enterprise GENC-0 18eba80
* update FUI to 15.34.1 and drop ag-grid-enterprise GENC-0 (#626) 1c75f00

## [5.26.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.25.0...v5.26.0) (2026-09-17)


### Features

* consume flexlayout-react via the platform export [FUI-2626](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2626) d5f63d1
* consume flexlayout-react via the platform export [FUI-2626](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2626) (#625) 15312e0


### Bug Fixes

* type angular tile gridOptions concretely so ng build passes [FUI-2626](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2626) 528b116
* use the RapidGridProBeta react wrapper for grid-pro tiles [FUI-2626](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2626) 95cbfb9

## [5.25.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.24.0...v5.25.0) (2026-09-10)


### Features

* enable column selection by default on create tiles [FUI-2601](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2601) 615dd5d
* enable column selection by default on create tiles [FUI-2601](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2601) (#624) 501c90d

## [5.24.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.23.4...v5.24.0) (2026-09-04)


### Features

* update FUI version GENC-1581 06a7d4d
* update FUI version GENC-1581 (#622) 086cb9b

## [5.23.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.23.3...v5.23.4) (2026-09-01)


### Bug Fixes

* bump versions.UI to 15.19.5 for the event-type-codegen enum-collision fix GENC-0 a948edd
* bump versions.UI to 15.19.5 for the event-type-codegen enum-collision fix GENC-0 (#621) 07cf830

## [5.23.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.23.2...v5.23.3) (2026-09-01)


### Bug Fixes

* correct the placeholder comment now that nothing sets the class GENC-0 bc08e96
* drop the React tile className wiring for now GENC-0 386865e
* make the React tile style placeholder target a real selector GENC-0 17f00ac
* make the React tile style placeholder target a real selector GENC-0 (#620) 70b82a6
* make the smart-form tile always render multi-line to satisfy oxfmt GENC-0 24622f7
* set the tile's className so the style placeholder selector matches GENC-0 656b18b

## [5.23.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.23.1...v5.23.2) (2026-08-28)


### Bug Fixes

* drop the post-login watcher superseded by the foundation-auth fallback fix [PTC-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 2c142f0
* give the auth hostPath a leading slash when no base path is set [PTC-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 450a2fe
* give the auth hostPath a leading slash when no base path is set [PTC-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#619) 1b4fd2c
* re-assert the post-login destination while the auth router tears down [PTC-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 2c175e7

## [5.23.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.23.0...v5.23.1) (2026-08-25)


### Bug Fixes

* bump versions.UI to 15.18.0 for event-type date and wire-name fixes GENC-1526 b093abe
* bump versions.UI to 15.18.0 for event-type date and wire-name fixes GENC-1526 (#617) aafb04f
* satisfy new oxlint react rules in seed template and route generator GENC-0 b5b12af

## [5.23.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.22.1...v5.23.0) (2026-08-18)


### Features

* CI builds the react app; react jest stack repaired; store uses slice initial state [FUI-2489](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2489) 62db073
* oxlint/oxfmt as default linters [FUI-2489](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2489) 7ec4e78
* oxlint/oxfmt as default linters [FUI-2489](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2489) 6496554
* oxlint/oxfmt as default linters [FUI-2489](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2489) (#575) b64f8b9


### Bug Fixes

* address code review - serializer robustness, permission semantics, tooling hardening [FUI-2489](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2489) 565c9ce
* address follow-up review - empty gridOptions, react CI coverage, husky invocation [FUI-2489](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2489) c529d7e
* document-title fallback uses the app name, not 'React App' [FUI-2489](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2489) 5d099a7
* e2e tests actually navigate; template escaping and dead-code cleanups [FUI-2489](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2489) b43ae68
* generated apps lint-clean out of the box for all frameworks, tiles and layouts [FUI-2489](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2489) f8ee12f
* pre-commit lint fixes to convergence before gating [FUI-2489](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2489) d9dc184
* quiet oxlint-staged fix passes and surface spawn failures [FUI-2489](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2489) 33ccf58
* schema import gating, FDC3 width pin, generated-dir glob alignment [FUI-2489](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2489) dfbfd2a
* type-check and build cleanliness for generated apps [FUI-2489](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2489) 8838670

## [5.22.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.22.0...v5.22.1) (2026-08-06)


### Bug Fixes

* update FUI version for modal/dialog fixes [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) f02e9d3
* update FUI version for modal/dialog fixes [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#613) 94ac8e2

## [5.22.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.21.1...v5.22.0) (2026-08-04)


### Features

* bump versions.UI to 15.4.1 for the Button appearance type fix GENC-1473 (#611) 001f51d

## [5.21.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.21.0...v5.21.1) (2026-07-27)


### Bug Fixes

* Bump BDD framework (bddVersion) from 3.5.30 to 3.5.73 GENC-0 (#610) 46bf5e4

## [5.21.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.20.0...v5.21.0) (2026-07-27)


### Features

* **react:** migrate template routing to foundation-react-utils/router primitives [PTC-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 28bb768
* **react:** migrate template routing to foundation-react-utils/router primitives [PTC-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#607) 1d8f13e


### Bug Fixes

* **react:** add foundation-react-utils dep + avoid inline style double-brace [PTC-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 7e5d676
* **react:** theme single-component via FUI modal-theme (active-theme) not legacy design-tokens [PTC-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 020d99e

## [5.20.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.19.2...v5.20.0) (2026-07-23)


### Features

* generate typed event DETAILS via event-type-codegen GENC-0 236a8f0
* generate typed event DETAILS via event-type-codegen GENC-0 (#606) 3a36492

## [5.19.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.19.1...v5.19.2) (2026-07-21)


### Bug Fixes

* replace foundation-login with foundation-auth dependency GENC-0 fd4d102
* replace foundation-login with foundation-auth dependency GENC-0 (#604) 4964197

## [5.19.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.19.0...v5.19.1) (2026-07-21)


### Bug Fixes

* update FUI version GENC-0 62a99e6
* update FUI version GENC-0 (#603) ccc1cb0

## [5.19.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.18.0...v5.19.0) (2026-07-10)


### Features

* adopt FUI modal theme API for theme selection GENC-0 (#602) 8ee122a
* apply UX default theme to the seed default GENC-0 e6e68de
* migrate theming to the FUI modal theme API ([FUI-2575](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2575)) GENC-0 60fd54a


### Bug Fixes

* align modal theming with FUI review-fixes PR 2384 GENC-0 f326bca

## [5.18.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.17.3...v5.18.0) (2026-07-08)


### Features

* update FUI version GENC-0 6a22eb7
* update FUI version GENC-0 (#601) bf73353

## [5.17.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.17.2...v5.17.3) (2026-07-07)


### Bug Fixes

* update FUI version GENC-0 80c1350
* update FUI version GENC-0 (#600) 746b025

## [5.17.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.17.1...v5.17.2) (2026-07-03)


### Bug Fixes

* correct colors for bar charts GENC-1412 a66dc07
* correct colors for bar charts GENC-1412 (#598) 7100dd4

## [5.17.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.17.0...v5.17.1) (2026-07-02)


### Bug Fixes

* support BIGDECIMAL in charts GENC-1412 ba5801b
* support BIGDECIMAL in charts GENC-1412 (#597) e047eba

## [5.17.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.16.1...v5.17.0) (2026-06-25)


### Features

* theme flexlayout-react via platform single source of truth GENC-0 e5b3319
* theme flexlayout-react via platform single source of truth GENC-0 (#593) 06e349e

## [5.16.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.16.0...v5.16.1) (2026-06-17)


### Bug Fixes

* disable flexlayout render-on-demand to prevent duplicate tile mounts GENC-0 e7454dd
* disable flexlayout render-on-demand to prevent duplicate tile mounts GENC-0 (#587) 74c5357

## [5.16.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.15.2...v5.16.0) (2026-06-15)


### Features

* include PBC UI packages in the React seed GENC-0 777ea97
* include PBC UI packages in the React seed GENC-0 (#586) aa5eb38

## [5.15.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.15.1...v5.15.2) (2026-06-09)


### Bug Fixes

* update FUI version GENC-0 65d62a6
* update FUI version GENC-0 (#585) 396c2fd

## [5.15.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.15.0...v5.15.1) (2026-06-03)


### Bug Fixes

* fix Windows compatibility issues during genx init [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 565690c
* Windows compatibility and path handling during init [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#584) 9068086

## [5.15.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.14.0...v5.15.0) (2026-06-03)


### Features

* report error boundary failures to genesis-telemetry GENC-1272 b7f2ded
* report error boundary failures to genesis-telemetry GENC-1272 (#582) 3eb3588

## [5.14.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.13.5...v5.14.0) (2026-06-03)


### Features

* bump UI to use ag grid 35 GENC-1288 e10d73b
* bump UI to use ag grid 35 GENC-1288 (#583) 375a74f

## [5.13.5](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.13.4...v5.13.5) (2026-06-02)


### Bug Fixes

* update FUI version to 14.450.0 [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) a7fe57f
* update FUI version to 14.450.0 [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#580) febc6f1

## [5.13.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.13.3...v5.13.4) (2026-05-28)


### Bug Fixes

* guard Navigate import in AppRoutes when no routes are defined GENC-0 84d5b33
* guard tile-only declarations in route template GENC-0 de6efd9
* more react template guards for empty routes/tiles GENC-0 (#579) c88d1a5

## [5.13.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.13.2...v5.13.3) (2026-05-28)


### Bug Fixes

* drop composite/tsBuildInfoFile + explicit src glob in react tsconfig bced9bc
* gracefully handle no routes in react template GENC-0 c961415
* small tweaks for react setup GENC-0 (#578) 03c9272

## [5.13.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.13.1...v5.13.2) (2026-05-25)


### Bug Fixes

* intelligently pick the best mode based on available space [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#576) efe51d3
* intelligently picks the best mode based on available space [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 2b08f84

## [5.13.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.13.0...v5.13.1) (2026-05-12)


### Bug Fixes

* apply datasource config only for entity-manager and grid-pro [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 67021b5
* apply datasource config only for entity-manager and grid-pro [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#573) 5c541c5

## [5.13.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.12.0...v5.13.0) (2026-05-08)


### Features

* update FUI/GSF version + resolve TS errors [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#572) 46b94b7


### Bug Fixes

* backport main to prerelease GENC-0 (#571) 3674a0f
* **react:** resolve TypeScript errors in generated React app templates [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ab0903c
* resolve TypeScript errors in generated React app templates [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#570) 5e3a583

## [5.12.1-prerelease.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.12.0...v5.12.1-prerelease.1) (2026-05-08)


### Bug Fixes

* backport main to prerelease GENC-0 (#571) 3674a0f
* **react:** resolve TypeScript errors in generated React app templates [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ab0903c
* resolve TypeScript errors in generated React app templates [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#570) 5e3a583

## [5.12.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.11.0...v5.12.0) (2026-05-05)


### Features

* add default error boundary for components [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0353f8d
* add default error boundary for react apps [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#569) de91d5f
* add default error boundary for React generated apps (#567) fd39752


### Bug Fixes

* backport main [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#568) 2ef601d

## [5.12.0-prerelease.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.11.0...v5.12.0-prerelease.1) (2026-05-05)


### Features

* add default error boundary for components [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0353f8d
* add default error boundary for React generated apps (#567) fd39752


### Bug Fixes

* backport main [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#568) 2ef601d

## [5.11.0-prerelease.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.11.0-prerelease.3...v5.11.0-prerelease.4) (2026-05-04)


### Features

* add default error boundary for components [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0353f8d
* add default error boundary for React generated apps (#567) fd39752

## [5.11.0-prerelease.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.11.0-prerelease.2...v5.11.0-prerelease.3) (2026-04-29)


### Bug Fixes

* FUI update [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 8a984be
* GSF update [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 4ffdbe6
* update GSF versions [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) c771f3f
* update GSF versions [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#564) def3ad3

## [5.11.0-prerelease.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.11.0-prerelease.1...v5.11.0-prerelease.2) (2026-04-28)


### Features

* update FUI version [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 13373e5
* update FUI version [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#562) 9aa31ba


### Bug Fixes

* update slack notifications [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 19dd19a
* update slack notifications [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#563) 8f51a0b

## [5.11.0-prerelease.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.10.4-prerelease.1...v5.11.0-prerelease.1) (2026-04-27)


### Features

* replace foundation-layout with flex-layout in React [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#561) 13a521f
* replace foundation-layout with flex-layout in React templates [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 9c13246
* update FUI version [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 11096f0


### Bug Fixes

* hide close button in layout items [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 58dd5ec

## [5.10.4-prerelease.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.10.3...v5.10.4-prerelease.1) (2026-04-22)


### Bug Fixes

* backport main [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#560) f956a18

## [5.10.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.10.2...v5.10.3) (2026-04-21)


### Bug Fixes

* add correct typescript dependency [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) da22334
* add correct typescript dependency for React [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#559) 08a19f1

## [5.10.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.10.1...v5.10.2) (2026-04-16)


### Bug Fixes

* correct import of chart components + strong typings [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 18d331b
* correct import of chart components + strong typings [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#558) 6d19b3e
* correct import of forms [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 390bfa4

## [5.10.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.10.0...v5.10.1) (2026-04-15)


### Bug Fixes

* correct import of grid component [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 38170d1
* correct import of grid component [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#557) 527d1fe

## [5.10.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.9.0...v5.10.0) (2026-04-15)


### Features

* FUI update + react wrappers for components + API_HOST fix [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#556) 6277e5d
* update react components and FUI version [FUI-2483](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2483) 304c654
* update react components and FUI version [FUI-2483](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2483) (#555) 12aa503


### Bug Fixes

* remove hardcoded API_HOST env [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) d6be00e
* update version.json [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 7f6d858
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) a7768e9
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 35ef0e3
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) c209644
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0ffdb64
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 06349a7
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ab81158
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 5d23e91
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) c2f38cb
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 968e0a3

## [5.10.0-prerelease.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.9.1-prerelease.1...v5.10.0-prerelease.1) (2026-04-15)


### Features

* update react components and FUI version [FUI-2483](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2483) 304c654
* update react components and FUI version [FUI-2483](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2483) (#555) 12aa503


### Bug Fixes

* remove hardcoded API_HOST env [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) d6be00e
* update version.json [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 7f6d858

## [5.9.1-prerelease.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.9.0...v5.9.1-prerelease.1) (2026-03-03)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) a7768e9
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 35ef0e3
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) c209644
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0ffdb64
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 06349a7
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ab81158
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 5d23e91
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) c2f38cb
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 968e0a3

## [5.9.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.8.1...v5.9.0) (2026-03-03)


### Features

* PBC version consistency and render timing + 8.15 update [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#552) 93db030


### Bug Fixes

* PBC render timing [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 413bd3f

## [5.8.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.8.0...v5.8.1) (2026-02-13)


### Bug Fixes

* add missing changeCase for filterFormSchema [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 30621d4
* add missing changeCase for filterFormSchema [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#551) c47aded

## [5.8.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0...v5.8.0) (2026-02-12)


### Features

* add ability to set design tokens for generated application GENC-1232 bfcf676
* add ability to set design tokens for generated application GENC-1232 (#526) c01a7f3
* bump fui versions to receive light mode fixes 6f244c5
* bump fui versions to receive light mode fixes (#530) 3df2a30
* configure foundation header logo during init GENC-1232 fa452b4
* fix setting fonts and set css used for handlers GENC-1232 de493e3
* grid interactions web-components/react/angular GENC-1211 ddcf44c
* grid interactions web-components/react/angular GENC-1211 (#527) a9a112b
* handle foundation-filters in entity-management GENC-1241 d124c7f
* handle foundation-filters in entity-management GENC-1241 (#538) 76bf4b8
* optionally set fonts in generated app via genx GENC-1232 (#531) 596f933
* optionally set header logo during genx init GENC-1232 (#528) 86c8950
* set logo styles GENC-1232 950a6b6
* update GSF and Auth versions to 8.14.0 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 1e45d1e
* update GSF and Auth versions to 8.14.0 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#534) f7cf87a
* update to 8.14 [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#550) 0bd17bb


### Bug Fixes

* add checkbox selection for publishers GENC-1211 187915f
* add checkbox selection for publishers GENC-1211 (#535) afde343
* add proxy for vite with react ff07e8f
* add proxy for vite with react adb23b4
* add proxy for vite with react (#518) 65bab7f
* apply logo styles by default GENC-1232 00814d8
* backport main [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#549) d807320
* build issues after FUI update [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 4bb8376
* bump fui version to fix modal regression 4594a2d
* bump fui version to fix modal regression (#532) ad41045
* change selected row background GENC-1211 72eb6ae
* change selected row background GENC-1211 (#537) e00b3d1
* correct cleanup for foundation-store [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 89bd39b
* correct mounting of FUI components in react [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ea48597
* correct mounting of FUI components in react [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#546) a69ed2a
* correct reduxStore provider [FUI-2470](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2470) 76788ea
* correct reduxStore provider [FUI-2470](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2470) (#547) f1bb8b7
* erronous ifAny check in react for datasourceConfig GENC-1232 c109583
* handling of optional headerlogo GENC-1232 ece95a3
* handling of optional headerlogo GENC-1232 (#529) 88ed8d6
* lint error [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 742ac0f
* linting error in generated app GENC-1232 4c176cc
* linting error in generated app react and angular GENC-1232 a95c6a5
* logic applying design token option GENC-1232 a42f6b6
* logic applying design token option GENC-1232 760e6c1
* logic applying design token option GENC-1232 7e25e01
* logic applying design token option GENC-1232 f11fd09
* logic applying design token option GENC-1232 54b2e75
* logic applying design token option GENC-1232 63faf22
* logic applying design token option GENC-1232 6de63aa
* logic applying design token option GENC-1232 d721477
* logic applying design token option GENC-1232 a66eada
* logic applying design token option GENC-1232 3c72211
* logo configuration in angular GENC-1232 14445fc
* revert add checkbox selection for publishers GENC-1211 2bfba25
* revert add checkbox selection for publishers GENC-1211 (#536) c2a362a
* Revert GSF version changes in versions.json [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#540) f174314
* simple store configuration for notify [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) f0c8786
* simple store configuration for notify [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#548) bbdeff9
* simple store configuration for notify + useDocumentTitle hook [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) d27a1d6
* simple store configuration for notify + useDocumentTitle hook [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 3de0f0a
* simple store configuration for notify + useDocumentTitle hook [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#543) 261fa8d
* template example shoudl be using light mode value GENC-1232 b87024f
* Trigger release f3cea2d
* Trigger release (#545) ddbc132
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 73e9d9c
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) affe2d8
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 307d126
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 6b27022
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 9b0d2cf
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) a597461
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) b666a8b
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) db1cff2
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) de06d08
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 63dc737
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 6dc9f8f
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 353a334
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 8d05c98
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 7e4d994
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 80b9ac5
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) f1c7a32
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) bc1fc15
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 24510a4
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 3ebdac7
* use component in tabsLayout GENC-0 41a53ac
* use component in tabsLayout GENC-0 (#539) e4f164e
* use relative logo source instead of absolute GENC-1232 1002762
* use relative logo source instead of absolute GENC-1232 (#533) 71a9b23

## [5.8.0-prerelease.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0...v5.8.0-prerelease.1) (2026-02-12)


### Features

* add ability to set design tokens for generated application GENC-1232 bfcf676
* add ability to set design tokens for generated application GENC-1232 (#526) c01a7f3
* bump fui versions to receive light mode fixes 6f244c5
* bump fui versions to receive light mode fixes (#530) 3df2a30
* configure foundation header logo during init GENC-1232 fa452b4
* fix setting fonts and set css used for handlers GENC-1232 de493e3
* grid interactions web-components/react/angular GENC-1211 ddcf44c
* grid interactions web-components/react/angular GENC-1211 (#527) a9a112b
* handle foundation-filters in entity-management GENC-1241 d124c7f
* handle foundation-filters in entity-management GENC-1241 (#538) 76bf4b8
* optionally set fonts in generated app via genx GENC-1232 (#531) 596f933
* optionally set header logo during genx init GENC-1232 (#528) 86c8950
* set logo styles GENC-1232 950a6b6
* update GSF and Auth versions to 8.14.0 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 1e45d1e
* update GSF and Auth versions to 8.14.0 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#534) f7cf87a


### Bug Fixes

* add checkbox selection for publishers GENC-1211 187915f
* add checkbox selection for publishers GENC-1211 (#535) afde343
* add proxy for vite with react ff07e8f
* add proxy for vite with react adb23b4
* add proxy for vite with react (#518) 65bab7f
* apply logo styles by default GENC-1232 00814d8
* backport main [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#549) d807320
* build issues after FUI update [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 4bb8376
* bump fui version to fix modal regression 4594a2d
* bump fui version to fix modal regression (#532) ad41045
* change selected row background GENC-1211 72eb6ae
* change selected row background GENC-1211 (#537) e00b3d1
* correct cleanup for foundation-store [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 89bd39b
* correct mounting of FUI components in react [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ea48597
* correct mounting of FUI components in react [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#546) a69ed2a
* correct reduxStore provider [FUI-2470](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2470) 76788ea
* correct reduxStore provider [FUI-2470](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2470) (#547) f1bb8b7
* erronous ifAny check in react for datasourceConfig GENC-1232 c109583
* handling of optional headerlogo GENC-1232 ece95a3
* handling of optional headerlogo GENC-1232 (#529) 88ed8d6
* lint error [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 742ac0f
* linting error in generated app GENC-1232 4c176cc
* linting error in generated app react and angular GENC-1232 a95c6a5
* logic applying design token option GENC-1232 a42f6b6
* logic applying design token option GENC-1232 760e6c1
* logic applying design token option GENC-1232 7e25e01
* logic applying design token option GENC-1232 f11fd09
* logic applying design token option GENC-1232 54b2e75
* logic applying design token option GENC-1232 63faf22
* logic applying design token option GENC-1232 6de63aa
* logic applying design token option GENC-1232 d721477
* logic applying design token option GENC-1232 a66eada
* logic applying design token option GENC-1232 3c72211
* logo configuration in angular GENC-1232 14445fc
* revert add checkbox selection for publishers GENC-1211 2bfba25
* revert add checkbox selection for publishers GENC-1211 (#536) c2a362a
* Revert GSF version changes in versions.json [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#540) f174314
* simple store configuration for notify [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) f0c8786
* simple store configuration for notify [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#548) bbdeff9
* simple store configuration for notify + useDocumentTitle hook [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) d27a1d6
* simple store configuration for notify + useDocumentTitle hook [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 3de0f0a
* simple store configuration for notify + useDocumentTitle hook [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#543) 261fa8d
* template example shoudl be using light mode value GENC-1232 b87024f
* Trigger release f3cea2d
* Trigger release (#545) ddbc132
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 73e9d9c
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) affe2d8
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 307d126
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 6b27022
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 9b0d2cf
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) a597461
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) b666a8b
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) db1cff2
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) de06d08
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 63dc737
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 6dc9f8f
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 353a334
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 8d05c98
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 7e4d994
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 80b9ac5
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) f1c7a32
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) bc1fc15
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 24510a4
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 3ebdac7
* use component in tabsLayout GENC-0 41a53ac
* use component in tabsLayout GENC-0 (#539) e4f164e
* use relative logo source instead of absolute GENC-1232 1002762
* use relative logo source instead of absolute GENC-1232 (#533) 71a9b23

## [5.7.0-prerelease.42](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.41...v5.7.0-prerelease.42) (2026-02-12)


### Features

* handle foundation-filters in entity-management GENC-1241 d124c7f
* handle foundation-filters in entity-management GENC-1241 (#538) 76bf4b8

## [5.7.0-prerelease.41](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.40...v5.7.0-prerelease.41) (2026-02-12)


### Bug Fixes

* correct cleanup for foundation-store [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 89bd39b
* simple store configuration for notify [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) f0c8786
* simple store configuration for notify [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#548) bbdeff9

## [5.7.0-prerelease.40](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.39...v5.7.0-prerelease.40) (2026-02-11)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 73e9d9c

## [5.7.0-prerelease.39](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.38...v5.7.0-prerelease.39) (2026-02-11)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 63dc737

## [5.7.0-prerelease.38](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.37...v5.7.0-prerelease.38) (2026-02-10)


### Bug Fixes

* correct reduxStore provider [FUI-2470](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2470) 76788ea
* correct reduxStore provider [FUI-2470](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2470) (#547) f1bb8b7

## [5.7.0-prerelease.37](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.36...v5.7.0-prerelease.37) (2026-02-05)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) affe2d8

## [5.7.0-prerelease.36](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.35...v5.7.0-prerelease.36) (2026-02-05)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 6dc9f8f

## [5.7.0-prerelease.35](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.34...v5.7.0-prerelease.35) (2026-02-04)


### Bug Fixes

* correct mounting of FUI components in react [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ea48597
* correct mounting of FUI components in react [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#546) a69ed2a

## [5.7.0-prerelease.34](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.33...v5.7.0-prerelease.34) (2026-01-30)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 307d126

## [5.7.0-prerelease.33](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.32...v5.7.0-prerelease.33) (2026-01-30)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 353a334

## [5.7.0-prerelease.32](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.31...v5.7.0-prerelease.32) (2026-01-30)


### Bug Fixes

* build issues after FUI update [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 4bb8376
* lint error [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 742ac0f
* simple store configuration for notify + useDocumentTitle hook [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) d27a1d6
* simple store configuration for notify + useDocumentTitle hook [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 3de0f0a
* simple store configuration for notify + useDocumentTitle hook [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#543) 261fa8d

## [5.7.0-prerelease.31](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.30...v5.7.0-prerelease.31) (2026-01-29)


### Bug Fixes

* Trigger release f3cea2d
* Trigger release (#545) ddbc132

## [5.7.0-prerelease.30](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.29...v5.7.0-prerelease.30) (2026-01-27)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 6b27022

## [5.7.0-prerelease.29](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.28...v5.7.0-prerelease.29) (2026-01-27)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 8d05c98

## [5.7.0-prerelease.28](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.27...v5.7.0-prerelease.28) (2025-11-26)


### Bug Fixes

* Revert GSF version changes in versions.json [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#540) f174314

## [5.7.0-prerelease.27](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.26...v5.7.0-prerelease.27) (2025-11-25)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 7e4d994

## [5.7.0-prerelease.26](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.25...v5.7.0-prerelease.26) (2025-11-14)


### Bug Fixes

* use component in tabsLayout GENC-0 41a53ac
* use component in tabsLayout GENC-0 (#539) e4f164e

## [5.7.0-prerelease.25](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.24...v5.7.0-prerelease.25) (2025-11-11)


### Bug Fixes

* change selected row background GENC-1211 72eb6ae
* change selected row background GENC-1211 (#537) e00b3d1

## [5.7.0-prerelease.24](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.23...v5.7.0-prerelease.24) (2025-11-07)


### Bug Fixes

* revert add checkbox selection for publishers GENC-1211 2bfba25
* revert add checkbox selection for publishers GENC-1211 (#536) c2a362a

## [5.7.0-prerelease.23](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.22...v5.7.0-prerelease.23) (2025-11-05)


### Bug Fixes

* add checkbox selection for publishers GENC-1211 187915f
* add checkbox selection for publishers GENC-1211 (#535) afde343

## [5.7.0-prerelease.22](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.21...v5.7.0-prerelease.22) (2025-11-04)


### Features

* update GSF and Auth versions to 8.14.0 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 1e45d1e
* update GSF and Auth versions to 8.14.0 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#534) f7cf87a

## [5.7.0-prerelease.21](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.20...v5.7.0-prerelease.21) (2025-10-31)


### Bug Fixes

* use relative logo source instead of absolute GENC-1232 1002762
* use relative logo source instead of absolute GENC-1232 (#533) 71a9b23

## [5.7.0-prerelease.20](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.19...v5.7.0-prerelease.20) (2025-10-29)


### Bug Fixes

* bump fui version to fix modal regression 4594a2d
* bump fui version to fix modal regression (#532) ad41045

## [5.7.0-prerelease.19](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.18...v5.7.0-prerelease.19) (2025-10-28)


### Features

* bump fui versions to receive light mode fixes 6f244c5
* bump fui versions to receive light mode fixes (#530) 3df2a30

## [5.7.0-prerelease.18](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.17...v5.7.0-prerelease.18) (2025-10-28)


### Features

* fix setting fonts and set css used for handlers GENC-1232 de493e3
* optionally set fonts in generated app via genx GENC-1232 (#531) 596f933

## [5.7.0-prerelease.17](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.16...v5.7.0-prerelease.17) (2025-10-24)


### Bug Fixes

* handling of optional headerlogo GENC-1232 ece95a3
* handling of optional headerlogo GENC-1232 (#529) 88ed8d6

## [5.7.0-prerelease.16](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.15...v5.7.0-prerelease.16) (2025-10-23)


### Features

* configure foundation header logo during init GENC-1232 fa452b4
* optionally set header logo during genx init GENC-1232 (#528) 86c8950
* set logo styles GENC-1232 950a6b6


### Bug Fixes

* apply logo styles by default GENC-1232 00814d8
* erronous ifAny check in react for datasourceConfig GENC-1232 c109583
* linting error in generated app GENC-1232 4c176cc
* linting error in generated app react and angular GENC-1232 a95c6a5
* logo configuration in angular GENC-1232 14445fc

## [5.7.0-prerelease.15](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.14...v5.7.0-prerelease.15) (2025-10-22)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 9b0d2cf

## [5.7.0-prerelease.14](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.13...v5.7.0-prerelease.14) (2025-10-22)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 80b9ac5

## [5.7.0-prerelease.13](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.12...v5.7.0-prerelease.13) (2025-10-22)


### Features

* add ability to set design tokens for generated application GENC-1232 bfcf676
* add ability to set design tokens for generated application GENC-1232 (#526) c01a7f3


### Bug Fixes

* logic applying design token option GENC-1232 a42f6b6
* logic applying design token option GENC-1232 760e6c1
* logic applying design token option GENC-1232 7e25e01
* logic applying design token option GENC-1232 f11fd09
* logic applying design token option GENC-1232 54b2e75
* logic applying design token option GENC-1232 63faf22
* logic applying design token option GENC-1232 6de63aa
* logic applying design token option GENC-1232 d721477
* logic applying design token option GENC-1232 a66eada
* logic applying design token option GENC-1232 3c72211
* template example shoudl be using light mode value GENC-1232 b87024f

## [5.7.0-prerelease.12](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.11...v5.7.0-prerelease.12) (2025-10-22)


### Features

* grid interactions web-components/react/angular GENC-1211 ddcf44c
* grid interactions web-components/react/angular GENC-1211 (#527) a9a112b

## [5.7.0-prerelease.11](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.10...v5.7.0-prerelease.11) (2025-10-21)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) a597461

## [5.7.0-prerelease.10](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.9...v5.7.0-prerelease.10) (2025-10-21)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) f1c7a32

## [5.7.0-prerelease.9](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.8...v5.7.0-prerelease.9) (2025-10-21)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) b666a8b

## [5.7.0-prerelease.8](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.7...v5.7.0-prerelease.8) (2025-10-21)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) bc1fc15

## [5.7.0-prerelease.7](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.6...v5.7.0-prerelease.7) (2025-10-20)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) db1cff2

## [5.7.0-prerelease.6](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.5...v5.7.0-prerelease.6) (2025-10-20)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 24510a4

## [5.7.0-prerelease.5](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.4...v5.7.0-prerelease.5) (2025-10-17)


### Bug Fixes

* add proxy for vite with react ff07e8f
* add proxy for vite with react adb23b4
* add proxy for vite with react (#518) 65bab7f

## [5.7.0-prerelease.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.3...v5.7.0-prerelease.4) (2025-10-17)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) de06d08

## [5.7.0-prerelease.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.2...v5.7.0-prerelease.3) (2025-10-17)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 3ebdac7

## [5.7.0-prerelease.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.7.0-prerelease.1...v5.7.0-prerelease.2) (2025-10-16)


### Bug Fixes

* update GSF and Auth versions in versions.json GENC-1220 (#525) ca996c8

## [5.7.0-prerelease.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.6.0...v5.7.0-prerelease.1) (2025-10-16)


### Features

* allow configuration of route button icons GENC-1220 4f0680e
* allow configuration of route button icons GENC-1220 (#522) e8167d3
* backport main (#523) f3583d3
* update pr template with icons to test with GENC-1220 356eee0


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 218eeb2
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 33007d7
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) d8a2da5
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) d6dfc69

## [5.6.0-prerelease.6](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.6.0-prerelease.5...v5.6.0-prerelease.6) (2025-10-15)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 218eeb2

## [5.6.0-prerelease.5](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.6.0-prerelease.4...v5.6.0-prerelease.5) (2025-10-15)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) d8a2da5

## [5.6.0-prerelease.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.6.0-prerelease.3...v5.6.0-prerelease.4) (2025-10-14)


### Features

* allow configuration of route button icons GENC-1220 4f0680e
* allow configuration of route button icons GENC-1220 (#522) e8167d3
* update pr template with icons to test with GENC-1220 356eee0

## [5.6.0-prerelease.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.6.0-prerelease.2...v5.6.0-prerelease.3) (2025-10-07)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 33007d7

## [5.6.0-prerelease.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.6.0-prerelease.1...v5.6.0-prerelease.2) (2025-10-07)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) d6dfc69

## [5.6.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.5.0...v5.6.0) (2025-10-07)


### Features

* add position + customEvents in angular GENC-1213 38ddcf4
* handle custom actions by entity-management GENC-1213 b78bf5d
* handle custom actions by entity-management GENC-1213 (#519) e96b445
* handle custom actions with entity-management + update genesisStart GENC-1213 (#521) 4fb11c4


### Bug Fixes

* backport main to prerelease GENC-0 (#520) 59c1ac5
* remove index-federated.ts file 769b154
* remove index-federated.ts file (#515) 7f4b431
* update genesisStart version GENC-0 f483e15
* update genesisStart version GENC-0 (#517) cb37824
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0a1f905
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 3a3fc53
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) f2cf4ba
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ae21109
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 56405a7
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 96831c7
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 7b6670e
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0d5e2bc

## [5.6.0-prerelease.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.5.0...v5.6.0-prerelease.1) (2025-10-07)


### Features

* add position + customEvents in angular GENC-1213 38ddcf4
* handle custom actions by entity-management GENC-1213 b78bf5d
* handle custom actions by entity-management GENC-1213 (#519) e96b445


### Bug Fixes

* backport main to prerelease GENC-0 (#520) 59c1ac5
* remove index-federated.ts file 769b154
* remove index-federated.ts file (#515) 7f4b431
* update genesisStart version GENC-0 f483e15
* update genesisStart version GENC-0 (#517) cb37824
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0a1f905
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 3a3fc53
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) f2cf4ba
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ae21109
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 56405a7
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 96831c7
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 7b6670e
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0d5e2bc

## [5.4.0-prerelease.27](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.26...v5.4.0-prerelease.27) (2025-10-06)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0a1f905

## [5.4.0-prerelease.26](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.25...v5.4.0-prerelease.26) (2025-10-06)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 56405a7

## [5.4.0-prerelease.25](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.24...v5.4.0-prerelease.25) (2025-10-06)


### Features

* add position + customEvents in angular GENC-1213 38ddcf4
* handle custom actions by entity-management GENC-1213 b78bf5d
* handle custom actions by entity-management GENC-1213 (#519) e96b445

## [5.4.0-prerelease.24](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.23...v5.4.0-prerelease.24) (2025-10-02)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 3a3fc53

## [5.4.0-prerelease.23](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.22...v5.4.0-prerelease.23) (2025-10-02)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 96831c7

## [5.4.0-prerelease.22](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.21...v5.4.0-prerelease.22) (2025-09-30)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) f2cf4ba

## [5.4.0-prerelease.21](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.20...v5.4.0-prerelease.21) (2025-09-30)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 7b6670e

## [5.4.0-prerelease.20](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.19...v5.4.0-prerelease.20) (2025-09-26)


### Bug Fixes

* remove index-federated.ts file 769b154
* remove index-federated.ts file (#515) 7f4b431

## [5.4.0-prerelease.19](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.18...v5.4.0-prerelease.19) (2025-09-22)


### Bug Fixes

* update genesisStart version GENC-0 f483e15
* update genesisStart version GENC-0 (#517) cb37824

## [5.4.0-prerelease.18](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.17...v5.4.0-prerelease.18) (2025-09-19)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ae21109

## [5.4.0-prerelease.17](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.16...v5.4.0-prerelease.17) (2025-09-19)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0d5e2bc

## [5.4.0-prerelease.16](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.15...v5.4.0-prerelease.16) (2025-09-17)


### Bug Fixes

* update auth version [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#513) 1d4027a

## [5.4.0-prerelease.15](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.14...v5.4.0-prerelease.15) (2025-09-17)


### Features

* support cucumber tags in bdd tests cc918ff
* support cucumber tags in bdd tests (#512) 652dcf1

## [5.4.0-prerelease.14](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.13...v5.4.0-prerelease.14) (2025-09-11)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 82124e1

## [5.4.0-prerelease.13](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.12...v5.4.0-prerelease.13) (2025-09-11)


### Bug Fixes

* bump fui version with vite fixes GENC-1187 817d471
* bump fui version with vite fixes GENC-1187 (#511) bc6983c

## [5.4.0-prerelease.12](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.11...v5.4.0-prerelease.12) (2025-09-02)


### Bug Fixes

* bdd tests config to run against the server rather than via the UI GENC-1012 36566f2
* bdd tests config to run against the server rather than via the UI GENC-1012 (#509) a11bc20

## [5.4.0-prerelease.11](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.10...v5.4.0-prerelease.11) (2025-08-29)


### Bug Fixes

* update BDD framework version GENC-0 (#507) 233103d

## [5.4.0-prerelease.10](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.9...v5.4.0-prerelease.10) (2025-08-20)


### Bug Fixes

* bump fui version with stacking notification fix PA-1745 ce6ad4d
* bump fui version with stacking notification fix PA-1745 (#505) 0002d5d

## [5.4.0-prerelease.9](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.8...v5.4.0-prerelease.9) (2025-08-19)


### Features

* support confirmation message for event on entity manager GENC-1185 ea27d49
* support confirmation message for event on entity manager GENC-1185 (#503) d2b4448


### Bug Fixes

* e2e test for wc GENC-1185 9b4dc53
* react event setup GENC-1185 80e20fd
* syntax error setting confirmation message GENC-1185 10b2835
* tweak react syntax GENC-1185 07cf6dd
* use smart-form-modal for message display GENC-1185 22f7968

## [5.4.0-prerelease.8](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.7...v5.4.0-prerelease.8) (2025-08-13)


### Bug Fixes

* added logout endpoint in confog.properties GENC-0 (#502) aa02828

## [5.4.0-prerelease.7](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.6...v5.4.0-prerelease.7) (2025-08-12)


### Bug Fixes

* escape commas in CSV files GENC-1188 c25aab1
* escape commas in CSV files GENC-1188 (#501) 7c32c98

## [5.4.0-prerelease.6](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.4.0-prerelease.5...v5.4.0-prerelease.6) (2025-08-11)


### Bug Fixes

* Add foundation-auth:defined selector for Chrome 139 compatibility ed79e1f
* Add foundation-auth:defined selector for Chrome 139 compatibility (#499) 9260d22
* backport main to prerelease [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#500) 4b8dd8d

## [5.3.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.3.1...v5.3.2) (2025-08-11)


### Bug Fixes

* Add foundation-auth:defined selector for Chrome 139 compatibility ed79e1f
* Add foundation-auth:defined selector for Chrome 139 compatibility (#499) 9260d22

## [5.3.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.3.0...v5.3.1) (2025-08-07)


### Bug Fixes

* override analytics [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) c568129
* override analytics [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#497) f1adb41

## [5.3.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.2.0...v5.3.0) (2025-07-07)


### Features

* advanced custom events (react/web-components) GENC-1002 (#477) baccafb
* advanced events [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#483) ba96e02


### Bug Fixes

* check if custom events exist GENC-1002 (#478) 89d293c
* show server errors in form GENC-1116 (#479) d6a1291
* show title in custom events modal GENC-0 (#480) 554f141

## [5.2.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.2...v5.2.0) (2025-06-24)


### Features

* advanced custom events - react GENC-1002 13c6bda
* advanced custom events (react/web-components) GENC-1002 (#472) 2117a89
* advanced custom events GENC-1002 e31a875
* bump GSF to 8.12 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) abfa76c
* bump GSF to 8.12 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#474) 33f5d7c
* bump GSF to 8.12 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#476) 1f4849d


### Bug Fixes

* addressed PR feedback GENC-1002 fca014a
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) 7b0804f
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#470) 4ab2bd3
* lint errors GENC-1002 08e5d58
* react bug fixes fd97f2b
* react bug fixes (#471) b3bafdb
* react router fixes b6d4754
* react router fixes (#469) 12e9d1e
* removed deprecated package inbox 118fb20
* removed deprecated package inbox (#468) a6f2e42
* removed deprecated package login 04aa0bc
* removed deprecated package login 5870b1a
* revert advanced custom events [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#473) 892042b
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 278a23a
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 231a029
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 6c2de4b
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 24ff468
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 19f16a4
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 5dc228c
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0f969da
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 9c6249c
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 8f014d9
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) c46e67f

## [5.2.0-prerelease.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.2.0-prerelease.3...v5.2.0-prerelease.4) (2025-06-24)


### Features

* bump GSF to 8.12 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) abfa76c
* bump GSF to 8.12 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#474) 33f5d7c

## [5.2.0-prerelease.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.2.0-prerelease.2...v5.2.0-prerelease.3) (2025-06-24)


### Bug Fixes

* revert advanced custom events [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#473) 892042b

## [5.2.0-prerelease.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.2.0-prerelease.1...v5.2.0-prerelease.2) (2025-06-24)


### Bug Fixes

* update GSF version [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#467) 7ee25b6

## [5.2.0-prerelease.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.2-prerelease.15...v5.2.0-prerelease.1) (2025-06-16)


### Features

* advanced custom events - react GENC-1002 13c6bda
* advanced custom events (react/web-components) GENC-1002 (#472) 2117a89
* advanced custom events GENC-1002 e31a875


### Bug Fixes

* addressed PR feedback GENC-1002 fca014a
* lint errors GENC-1002 08e5d58

## [5.1.2-prerelease.15](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.2-prerelease.14...v5.1.2-prerelease.15) (2025-06-13)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 278a23a

## [5.1.2-prerelease.14](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.2-prerelease.13...v5.1.2-prerelease.14) (2025-06-13)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 5dc228c

## [5.1.2-prerelease.13](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.2-prerelease.12...v5.1.2-prerelease.13) (2025-06-13)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 231a029

## [5.1.2-prerelease.12](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.2-prerelease.11...v5.1.2-prerelease.12) (2025-06-13)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0f969da

## [5.1.2-prerelease.11](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.2-prerelease.10...v5.1.2-prerelease.11) (2025-06-11)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 6c2de4b

## [5.1.2-prerelease.10](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.2-prerelease.9...v5.1.2-prerelease.10) (2025-06-11)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 9c6249c

## [5.1.2-prerelease.9](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.2-prerelease.8...v5.1.2-prerelease.9) (2025-06-11)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 24ff468

## [5.1.2-prerelease.8](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.2-prerelease.7...v5.1.2-prerelease.8) (2025-06-11)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 8f014d9

## [5.1.2-prerelease.7](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.2-prerelease.6...v5.1.2-prerelease.7) (2025-06-09)


### Bug Fixes

* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 19f16a4

## [5.1.2-prerelease.6](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.2-prerelease.5...v5.1.2-prerelease.6) (2025-06-09)


### Bug Fixes

* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) c46e67f

## [5.1.2-prerelease.5](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.2-prerelease.4...v5.1.2-prerelease.5) (2025-06-02)


### Bug Fixes

* react bug fixes fd97f2b
* react bug fixes (#471) b3bafdb

## [5.1.2-prerelease.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.2-prerelease.3...v5.1.2-prerelease.4) (2025-06-02)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) 7b0804f
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#470) 4ab2bd3

## [5.1.2-prerelease.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.2-prerelease.2...v5.1.2-prerelease.3) (2025-05-30)


### Bug Fixes

* react router fixes b6d4754
* react router fixes (#469) 12e9d1e

## [5.1.2-prerelease.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.2-prerelease.1...v5.1.2-prerelease.2) (2025-05-26)


### Bug Fixes

* removed deprecated package inbox 118fb20
* removed deprecated package inbox (#468) a6f2e42
* removed deprecated package login 04aa0bc
* removed deprecated package login 5870b1a

## [5.1.2-prerelease.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.1...v5.1.2-prerelease.1) (2025-05-21)


### Bug Fixes

* update GSF version [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 8c7a465
* update GSF version [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#466) 4a3fe05

## [5.1.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.0...v5.1.1) (2025-05-16)


### Bug Fixes

* tweak unnecessarily big max heap settings for gradle daemon (GENC-0) 3470a8e
* tweak unnecessarily big max heap settings for gradle daemon (GENC-0) (#462) f191f03
* tweak unnecessarily big max heap settings for gradle daemon (GENC-0) (#464) 51ed518

## [5.1.1-prerelease.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.1.0...v5.1.1-prerelease.1) (2025-05-16)


### Bug Fixes

* tweak unnecessarily big max heap settings for gradle daemon (GENC-0) 3470a8e
* tweak unnecessarily big max heap settings for gradle daemon (GENC-0) (#462) f191f03

## [5.0.1-prerelease.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.0.1-prerelease.1...v5.0.1-prerelease.2) (2025-05-16)


### Bug Fixes

* tweak unnecessarily big max heap settings for gradle daemon (GENC-0) 3470a8e
* tweak unnecessarily big max heap settings for gradle daemon (GENC-0) (#462) f191f03

## [5.0.1-prerelease.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v5.0.0...v5.0.1-prerelease.1) (2025-05-13)


### Bug Fixes

* add missing files + remove webpack GENC-0 27c51f0
* add missing files + remove webpack GENC-0 (#458) 923e16c
* lint error GENC-0 c9612b8

## [5.0.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v4.0.2...v5.0.0) (2025-05-12)


### ⚠ BREAKING CHANGES

* **deps:** update Gradle to version 8.10.2 (#443)
* **deps:** update Gradle to version 8.10.2

### Features

* 8.11 Release (GENC-0) (#457) e5963d5
* Add new REPORTING profile to seed (RPT-0) 3741569
* Add new REPORTING profile to seed (RPT-0) (#453) a2b88a5
* update to 8.11.0 GSF PDS-0 998a093
* update to 8.11.0 GSF PDS-0 (#456) e3075f7


### Bug Fixes

* add missing gradle files cf014af
* add missing gradle files (#454) 4d6c6d5
* add missing import for react 94dc8a8
* add tabulator dependencies 3719dd7
* adding the deploy plugin instructions [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ebabb63
* adding the deploy plugin instructions [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#448) 608b8e9
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) 4599e1c
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) e5e0be7
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) 915104f
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9)  (#440) b5d9c20
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9)  (#441) f5ef40a
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#444) 4aee519
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#450) d1d27d2
* correct path for login redirect 7aa1a2e
* correct path for login redirect d2f5be8
* downgrade fui e3455c4
* downgrade fui (#455) 76701cd
* lint UI errors [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) fbaa3a5
* proxy fixes for angular 9ab6a4e
* proxy fixes for angular (#452) 074802b
* proxy fixes for angular and react to support base path 75f6bb8
* proxy fixes for react 5dadf2b
* proxy fixes for react (#451) 70e4bb4
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 14aced8
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 1b14b07
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ca2c47c
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) cd218d9
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) e89838d
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 6353214
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ddd50f3
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 26fbe38
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 70c1642
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 7c83e14
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) e012493
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 04c963c
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 4f91206
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 882ca11
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 285a901
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 6ff0642
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) dce3d63
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 3a63f11
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) bc2ccf7
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 262376a
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) a2c634b
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) a6406e3
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 040de3f
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 2e81c63
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ba72ef9
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) df42df6


### Build System

* **deps:** update Gradle to version 8.10.2 d6db442
* **deps:** update Gradle to version 8.10.2 (#443) d36be4d

## [5.0.0-prerelease.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v4.0.2...v5.0.0-prerelease.1) (2025-05-12)


### ⚠ BREAKING CHANGES

* **deps:** update Gradle to version 8.10.2 (#443)
* **deps:** update Gradle to version 8.10.2

### Features

* Add new REPORTING profile to seed (RPT-0) 3741569
* Add new REPORTING profile to seed (RPT-0) (#453) a2b88a5
* update to 8.11.0 GSF PDS-0 998a093
* update to 8.11.0 GSF PDS-0 (#456) e3075f7


### Bug Fixes

* add missing gradle files cf014af
* add missing gradle files (#454) 4d6c6d5
* add missing import for react 94dc8a8
* add tabulator dependencies 3719dd7
* adding the deploy plugin instructions [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ebabb63
* adding the deploy plugin instructions [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#448) 608b8e9
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) 4599e1c
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) e5e0be7
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) 915104f
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9)  (#440) b5d9c20
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9)  (#441) f5ef40a
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#444) 4aee519
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#450) d1d27d2
* correct path for login redirect 7aa1a2e
* correct path for login redirect d2f5be8
* downgrade fui e3455c4
* downgrade fui (#455) 76701cd
* lint UI errors [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) fbaa3a5
* proxy fixes for angular 9ab6a4e
* proxy fixes for angular (#452) 074802b
* proxy fixes for angular and react to support base path 75f6bb8
* proxy fixes for react 5dadf2b
* proxy fixes for react (#451) 70e4bb4
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 14aced8
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 1b14b07
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ca2c47c
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) cd218d9
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) e89838d
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 6353214
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ddd50f3
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 26fbe38
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 70c1642
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 7c83e14
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) e012493
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 04c963c
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 4f91206
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 882ca11
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 285a901
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 6ff0642
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) dce3d63
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 3a63f11
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) bc2ccf7
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 262376a
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) a2c634b
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) a6406e3
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 040de3f
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 2e81c63
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ba72ef9
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) df42df6


### Build System

* **deps:** update Gradle to version 8.10.2 d6db442
* **deps:** update Gradle to version 8.10.2 (#443) d36be4d

## [4.0.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v4.0.1...v4.0.2) (2025-04-08)


### Bug Fixes

* webpack version change 19402bb
* webpack version change (#447) eb33a82

## [4.0.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v4.0.0...v4.0.1) (2025-04-07)


### Bug Fixes

* use socket url that supports base path 7d349c0
* use socket url that supports base path (#446) 39cbcab

## [4.0.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.41.3...v4.0.0) (2025-04-04)


### ⚠ BREAKING CHANGES

* **deps:** update Gradle to version 8.10.2 (#443)

### Features

* release 8.10 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) bd080aa
* release 8.10 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#445) 702fa54


### Build System

* **deps:** update Gradle to version 8.10.2 (#443) 3bfd4c8

## [3.41.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.41.2...v3.41.3) (2025-03-21)


### Bug Fixes

* react conflicting dependency ([FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0))  (#442) f950451
* react dependency conflict 0e69189

## [3.41.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.41.1...v3.41.2) (2025-03-20)


### Bug Fixes

* correct path for login redirect 4b06ecb
* fix angular router e92e502
* react and angular router fix (#439) 6c7a4da
* react router fixes 1fd1742

## [3.41.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.41.0...v3.41.1) (2025-03-18)


### Bug Fixes

* revert changes e50c69a
* revert cookies (#438) 754f30a

## [3.41.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.40.1...v3.41.0) (2025-03-06)


### Features

* bump GSF to 8.9 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#436) 1295e2b
* release 8.9 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#437) 1172438
* use foundation-auth as default login [FUI-2196](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2196) (#427) abd0c48
* use foundation-auth as default login [FUI-2196](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2196) (#427) b8c1d13
* use public path for navigation when available [FUI-2071](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2071) (#410) 5e6c1af


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) 7229060
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#414) bca5113
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#426) d3751d1
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#429) 7f512d2
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#431) c2eb359
* customEvent tooltip update GENC-847 (#419) 80f5e8e
* include auth in config [FUI-2196](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2196) 1c549d5
* revert changes 65040e4
* revert changes from 8.9 (#430) 4133d7e, closes FUI-2196 PSD-9
* update versions build trigger f8783d3
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) e897283
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) d5fd0da
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) eb67c93
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) d7d9ecb
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) c456aad
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) e84d97f
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 761fc00
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 266dfd6
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 520e1bb
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0772186
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) ff4366b
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 6f4446a
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) f4b429c
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 7dc3ae2
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) e95345c
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) bcff53d
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 1992fef
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 9decda0
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) b63f98e

## [3.40.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.40.0...v3.40.1) (2025-02-17)


### Bug Fixes

* navigate to correct route when logout PA-1578 (#435) 5912467

## [3.40.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.39.4...v3.40.0) (2025-02-07)


### Features

* release 8.8 (#434) 70c3337, closes PSD-0 PSD-0 PSD-0 PSD-0 PSD-0 FUI-2071 PSD-0 PSD-0 PSD-0 PSD-9 PSD-0 PSD-0 PSD-0 PSD-0 PSD-0 PSD-0 PSD-0 PSD-0 PSD-0 PSD-0 PSD-0 PSD-0 PSD-0 PSD-9 PSD-9

## [3.39.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.39.3...v3.39.4) (2025-01-16)


### Bug Fixes

* update versions.json [FUI-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#424) 11c9ce5

## [3.39.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.39.2...v3.39.3) (2025-01-10)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#421) 4f286fb

## [3.39.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.39.1...v3.39.2) (2025-01-09)


### Bug Fixes

* customEvent tooltip update GENC-847 (#420) 32b1ca4

## [3.39.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.39.1...v3.39.2) (2025-01-08)


### Bug Fixes

* customEvent tooltip update GENC-847 (#420) 32b1ca4

## [3.39.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.39.0...v3.39.1) (2025-01-08)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#418) 5b03334

## [3.39.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.38.2...v3.39.0) (2025-01-07)


### Features

* ability to add custom events in entity-manager GENC-956 (#415) bb88d5c
* bump to stable react 19 - [FUI-2273](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2273) (#407) 3e9df73
* changes to upgrade to Kotlin 2.1.0 (GSF-5489) (#403) 37a8ac5
* update main with 8.7 release ([PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0)) (#417) 638caf3
* Upgrading genesisStart to latest version (GENC-0) (#400) a66da20


### Bug Fixes

* add tooltip to customEvent GENC-956 (#416) 8f302ec
* adjust pre-release version [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) 0bcfdaa
* adjust pre-release version [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) 38b707d
* adjusting pre-release version (#411) 38c90ae
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#409) 43ba7f5
* bump prerelease version [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#412) ad8cbee
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) b744a95
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 8132cb0
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 76586e1
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 1a02119
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0234ea4
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) e68b7f4
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 8b9d6ae
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 1270506

## [3.38.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.38.1...v3.38.2) (2025-01-02)


### Bug Fixes

* adjust version [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#413) 9be3ef5

## [3.38.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.38.0...v3.38.1) (2025-01-02)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#406) bd4f629

## [3.38.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.37.0...v3.38.0) (2024-12-10)


### Features

* changes to upgrade to Kotlin 2.1.0 (GSF-5489) (#404) 821a9bf

## [3.37.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.36.0...v3.37.0) (2024-12-04)


### Features

* Upgrade Genesis Start version (GENC-0) (#401) b997a5f

## [3.36.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.35.2...v3.36.0) (2024-12-03)


### Features

* support base path in react app GENC-892 (#381) 388a44d
* upgrading gsf 8.6.0 and fui 14.218.2 (#398) ee8fe72


### Bug Fixes

* align UI todo/comment code generation output with server code GENC-898 (#394) 7b4b3fa
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#375) a5d9161
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#378) e4f3afb
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#385) ac33c5a
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#395) f97ef08
* back-porting todo formatting fix to prerelease branch GENC-853 (#377) 8d6f214
* react client - route level permissions - [FUI-2244](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2244) (#392) 6062254
* references in grid layout template GENC-910 (#390) 64280fa
* script name for react template (GENC-892) (#388) (#389) 5764840
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 3f499f6
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 4c4361c
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 1ef5436
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 9f87b1e
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 5be508f
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 4178771
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 4f65917
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 44a331b
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) a5a99e5
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 8c6bf54
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 04c62fb
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) a52ad4e
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 58044ba
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 5e77a41
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 10f2ab7

## [3.35.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.35.1...v3.35.2) (2024-11-07)


### Bug Fixes

* references in grid layout template GENC-910 (#391) 25fa964

## [3.35.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.35.0...v3.35.1) (2024-11-07)


### Bug Fixes

* script name for react templat (GENC-892) (#388) 04e6935

## [3.35.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.34.4...v3.35.0) (2024-11-07)


### Bug Fixes

* support base path in react app GENC-892 (#386) 71b299a

## [3.34.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.34.3...v3.34.4) (2024-11-06)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#384) 1606cc6

## [3.34.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.34.2...v3.34.3) (2024-11-06)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#379) 801dea5

## [3.34.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.34.1...v3.34.2) (2024-11-04)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#372) 5ca7166

## [3.34.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.34.0...v3.34.1) (2024-11-04)


### Bug Fixes

* todo and comment formatting (GENC-853) (#376) 56a375c

## [3.34.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.33.3...v3.34.0) (2024-11-01)


### Features

* 8.5 release (#374) 6317469
* add genesis launcher (#356) 236417d
* add webpack builder in react  (#350) 69c4c6b, closes FUI-2173 FUI-2173 FUI-2173 FUI-2157 FUI-2157 origin/ak/FUI-2173 ak/FUI-2157 FUI-2157 FUI-2157 FUI-2140 FUI-2140 FUI-2140 FUI-2140 FUI-2140 FUI-2140 FUI-2140 FUI-2140 FUI-2140 FUI-2140 FUI-2140 FUI-2140 FUI-2140 FUI-2140 FUI-2140 FUI-2140 FUI-2140
* adding support for comments/todos in generated UI files GENC-857 (#364) ba999e8
* allow excluding Gradle wrappers GENC-824 (#357) 5d90d1d
* allow to simply control layout persistence in dev [FUI-2211](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2211) / GENC-871 (#363) c6fd6f5
* pbc support in react [FUI-2140](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2140) (#347) 4c41243, closes FUI-2173 FUI-2173 FUI-2173 FUI-2157 FUI-2157 origin/ak/FUI-2173 ak/FUI-2157 FUI-2157 FUI-2157
* update react version (#358) 22bb0ad


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#354) d5b0de0
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#355) a33c5e8
* home page url - react (#369) 388cf04
* ignore project-zips folder CIDE-53 (#360) ddb86d5
* reduce apiHost steps when using genx in prompt mode - [FUI-2207](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2207) (#343) f6ce411
* reformat ReadMe layout & allow markdown in description GENC-845 (#361) a1b8972
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 6f17702
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 31595f3
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 3ed1109
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) d26e635
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 9dbc341
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) a324936

## [3.33.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.33.2...v3.33.3) (2024-10-30)


### Bug Fixes

* prefix todo comment GENC-857 (#371) 1a0e8bf

## [3.33.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.33.1...v3.33.2) (2024-10-30)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#370) ea23afa

## [3.33.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.33.0...v3.33.1) (2024-10-24)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#365) 7e32096

## [3.33.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.32.0...v3.33.0) (2024-10-22)


### Bug Fixes

* allow excluding Gradle wrappers GENC-824 (#366) 0980ff2, closes FUI-2211 FUI-2211

## [3.32.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.31.1...v3.32.0) (2024-10-16)


### Bug Fixes

* add genesis launcher (#362) b4a6f7e

## [3.31.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.31.0...v3.31.1) (2024-10-01)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#353) f3e5550

## [3.31.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.30.2...v3.31.0) (2024-10-01)


### Features

* add unit tests - [FUI-2173](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2173) (#332) a4168f3
* integrate TypeScript support into react - [FUI-2157](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2157) (#338) ac55e1f
* product name specified with settings plugin property (#331) 082cea0
* release 8.4.0 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#352) 8f3144e
* replaced karma with jest in angular (#348) 805d7ec


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#341) 1d38563
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#342) d255814
* update --nav-height value - [FUI-2207](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2207) (#345) 83894b1
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) d7eab5a
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 09ba9a2
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) eabf8c7
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 5d4f8da

## [3.30.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.30.1...v3.30.2) (2024-09-13)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#344) 96e08ca

## [3.30.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.30.0...v3.30.1) (2024-09-09)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#340) 2780e56

## [3.30.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.29.2...v3.30.0) (2024-09-06)


### Features

* add entityLabel so toast popups tell us the type of entity added GENC-762 (#333) 692bda0
* update to GSF 8.3 [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#339) 442d9c7


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#314) 5070baa
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#321) b5d9dd9
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#323) aea0500
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#328) 626c48b
* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#334) 3af309b
* handling multiple hyphens when generating DB namespace PA-1361 (#317) ceda4bb
* update GSF and Auth dependency versions [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#336) d5d69e6
* update unit test commands in package.json (#329) 290a3ab
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 9e491e3
* updating server version information for Auth [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 940ebbc
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) a9473e4
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) fea6c6f
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 0fbf0b3
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) f18c4cf
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) a2c959c
* updating server version information for GSF [PSD-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) 872539b
* useonlytemplatecols not enabled from create GENC-703 (#316) 93c9e9f

## [3.29.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.29.1...v3.29.2) (2024-08-15)


### Bug Fixes

* handling multiple hyphens when generating DB namespace PA-1361 (#318) 2dbaadb, closes PSD-9 PSD-9 PSD-0 PSD-0 PSD-0 PSD-0 PTC-0

## [3.29.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.29.0...v3.29.1) (2024-08-14)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#313) 2b62917

## [3.29.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.28.6...v3.29.0) (2024-08-13)


### Features

* Implement the generated UI code structure proposal (react) - [FUI-2139](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2139) (#305) 6054353

## [3.28.6](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.28.5...v3.28.6) (2024-08-12)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#303) 7e258fc

## [3.28.5](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.28.4...v3.28.5) (2024-08-12)


### Bug Fixes

* sanitise db namespace to avoid breaking postgres [PTC-0](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/0) (#307) 399b265

## [3.28.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.28.3...v3.28.4) (2024-08-09)


### Bug Fixes

* removing node versions from client build (PA-1349) (#306) 851800e

## [3.28.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.28.2...v3.28.3) (2024-08-01)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#301) 51c6226

## [3.28.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.28.1...v3.28.2) (2024-08-01)


### Bug Fixes

* rename {{appName}}-data-pipeline.kts to {{appName}}-data-pipelines.kts (#300) 4643a82

## [3.28.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.28.0...v3.28.1) (2024-07-29)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#297) cc8ede5

## [3.28.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.27.3...v3.28.0) (2024-07-29)


### Features

* pbc support in angular [FUI-2065](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2065) (#289) 7662cde

## [3.27.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.27.2...v3.27.3) (2024-07-29)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#295) a4bf7fa

## [3.27.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.27.1...v3.27.2) (2024-07-26)


### Bug Fixes

* react grid template (#293) 26fcd14

## [3.27.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.27.0...v3.27.1) (2024-07-26)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#292) 33cf11d

## [3.27.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.26.0...v3.27.0) (2024-07-25)


### Features

* Implement the generated UI code structure proposal (angular) (#287) 6d61502, closes FUI-2099 FUI-2099 FUI-2099

## [3.26.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.25.2...v3.26.0) (2024-07-24)


### Features

* sso in angular [FUI-2069](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2069) (#282) 577c5a3

## [3.25.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.25.1...v3.25.2) (2024-07-23)


### Bug Fixes

* move formatters to platform [FUI-2064](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2064) (#285) ff712dd

## [3.25.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.25.0...v3.25.1) (2024-07-22)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#284) 7481358

## [3.25.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.24.0...v3.25.0) (2024-07-18)


### Features

* FDC3 support in angular - [FUI-2068](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2068) (#281) 8d30d4c

## [3.24.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.23.0...v3.24.0) (2024-07-16)


### Features

* add auto headerCaseType to grid/entity-manager GENC-654 (#280) 47b0520

## [3.23.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.22.0...v3.23.0) (2024-07-15)


### Features

* react blank-app-seed (#278) 83b1767

## [3.22.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.21.0...v3.22.0) (2024-07-15)


### Features

* angular handle route, component view/update permissions - [FUI-2066](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2066) (#273) 8c73b16

## [3.21.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.20.5...v3.21.0) (2024-07-09)


### Features

* implement the generated UI code structure proposal GENC-533 (#275) 9bc3847

## [3.20.5](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.20.4...v3.20.5) (2024-07-09)


### Bug Fixes

* bump GSF to 8.1.3 [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#276) 6c9904f

## [3.20.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.20.3...v3.20.4) (2024-07-08)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#274) 581c96b

## [3.20.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.20.2...v3.20.3) (2024-07-05)


### Bug Fixes

* compactProcessesStrategy in the correct place (#272) b0b7b15

## [3.20.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.20.1...v3.20.2) (2024-07-03)


### Bug Fixes

* update PROFILE_USER.csv GENC-606 (#271) 51f558e

## [3.20.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.20.0...v3.20.1) (2024-07-02)


### Bug Fixes

* adding missing formatting helpers GENC-547 (#269) b8c0e8c

## [3.20.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.19.0...v3.20.0) (2024-07-01)


### Features

* compactProcessStrategy set for DEV in GSF 8.1 (#265) 982e756

## [3.19.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.18.3...v3.19.0) (2024-06-28)


### Features

* upgrade angular client to v18 - [FUI-2054](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2054) (#264) d5c2480

## [3.18.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.18.2...v3.18.3) (2024-06-28)


### Bug Fixes

* move serializers to single file GENC-0 (#268) 9016d47

## [3.18.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.18.1...v3.18.2) (2024-06-27)


### Bug Fixes

* correct updateRight for form component GENC-574 (#267) c82b626

## [3.18.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.18.0...v3.18.1) (2024-06-27)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#266) e91328e

## [3.18.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.17.1...v3.18.0) (2024-06-25)


### Features

* tile support in angular [FUI-1969](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/1969) (#253) 2812af6

## [3.17.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.16.1...v3.17.0) (2024-06-21)


### Features

* initial angular support [FUI-1967](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/1967) (#211) 9dac381

## [3.16.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.16.0...v3.16.1) (2024-06-21)


### Bug Fixes

* Fix issue with test not trigger assemble itself GENC-543 (#261) ff38c00

## [3.16.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.15.0...v3.16.0) (2024-06-20)


### Features

* Add test dependencies to server in blank-app-seed GENC-543 (#259) d87c4f9

## [3.15.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.14.1...v3.15.0) (2024-06-20)


### Features

* ability to add/append data to csv files GENC-473 (#260) 7b337ff

## [3.14.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.14.0...v3.14.1) (2024-06-18)


### Bug Fixes

* do not use foundation layout autosave during dev GENC-528 (#258) ac4b2fd

## [3.14.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.13.1...v3.14.0) (2024-06-17)


### Features

* handle component view/update permissions GENC-470 (#257) 7c3c3b6

## [3.13.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.13.0...v3.13.1) (2024-06-17)


### Bug Fixes

* foundation-ui resource and datasource enhancements [skip-ci] [FUI-1993](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/1993) (#256) 2e64739

## [3.13.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.12.4...v3.13.0) (2024-06-14)


### Features

* support for route permissions based on right codes GENC-469 (#255) c7f4358

## [3.12.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.12.3...v3.12.4) (2024-06-07)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#254) 4a681aa

## [3.12.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.12.2...v3.12.3) (2024-06-04)


### Bug Fixes

* pinning down ajv version [FUI-2027](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2027) (#252) 5e90a9f, closes PSD-9

## [3.12.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.12.1...v3.12.2) (2024-06-03)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#251) 1887971

## [3.12.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.12.0...v3.12.1) (2024-05-30)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#246) ed746f4

## [3.12.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.11.3...v3.12.0) (2024-05-30)


### Features

* upgrade to GSF 8.0.0 GENC-513 (#244) 73b250b

## [3.11.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.11.2...v3.11.3) (2024-05-29)


### Bug Fixes

* fdc3 file to unix file endings and fix linting error GENC-292 (#242) 50471e0

## [3.11.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.11.1...v3.11.2) (2024-05-29)


### Bug Fixes

* adding foundation-fdc3 - GENC-292 (#239) fb1676d

## [3.11.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.11.0...v3.11.1) (2024-05-29)


### Bug Fixes

* various Rapid fixes [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#238) 771f414

## [3.11.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.10.8...v3.11.0) (2024-05-29)


### Features

* rapid design system and web-core [FUI-1948](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/1948) (#234) 3646837

## [3.10.8](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.10.7...v3.10.8) (2024-05-28)


### Bug Fixes

* Add USER_ATTRIBUTES record for admin user (GENC-0) (#236) f887543

## [3.10.7](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.10.6...v3.10.7) (2024-05-28)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#230) a94d95b

## [3.10.6](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.10.5...v3.10.6) (2024-05-23)


### Bug Fixes

* ability to set position in search-bar GENC-498 (#227) 279093b, closes PSD-9

## [3.10.5](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.10.4...v3.10.5) (2024-05-22)


### Bug Fixes

* Using stripping out bigints - GENC-500 (#220) a1e7d84

## [3.10.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.10.3...v3.10.4) (2024-05-22)


### Bug Fixes

* overflow-wrap for long string in snackbar GENC-494 (#219) d5f4f58

## [3.10.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.10.2...v3.10.3) (2024-05-21)


### Bug Fixes

* snackbar auto-close/stacking/height tweaks [FUI-2010](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/2010) (#217) b4d0c55

## [3.10.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.10.1...v3.10.2) (2024-05-21)


### Bug Fixes

* bigdecimal number formatting GENC-496 (#215) df6c8ba

## [3.10.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.10.0...v3.10.1) (2024-05-20)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#214) e54dfdd

## [3.10.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.9.3...v3.10.0) (2024-05-17)


### Features

* automated dependency version update [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#213) c16ed52

## [3.9.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.9.2...v3.9.3) (2024-05-17)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#212) b052b6f

## [3.9.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.9.1...v3.9.2) (2024-05-15)


### Bug Fixes

* upgrade grid-tabulator to v6 [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#208) 0ec9fb5

## [3.9.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.9.0...v3.9.1) (2024-05-13)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#206) 0a4494d

## [3.9.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.8.0...v3.9.0) (2024-05-08)


### Features

* handle reqrep datasource types for grid and em GENC-436 (#205) 7b0ae77

## [3.8.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.7.1...v3.8.0) (2024-05-08)


### Features

* Delete fields dictionary file (GENC-411) (#204) 8b3f5a8

## [3.7.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.7.0...v3.7.1) (2024-05-07)


### Bug Fixes

* handle json forms default values [skip-ci] PA-1207 (#203) 60903c0

## [3.7.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.6.0...v3.7.0) (2024-05-02)


### Features

* upgrading to GSF 7.2.1 - always start evaluator. (GENC-415) (#201) 3fb4277

## [3.6.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.5.2...v3.6.0) (2024-04-30)


### Features

* upgrading to GSF 7.2 (#200) b2db27c

## [3.5.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.5.1...v3.5.2) (2024-04-30)


### Bug Fixes

* updated default user details + added profiles. (GENC-357) (#193) 044f0f4

## [3.5.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.5.0...v3.5.1) (2024-04-29)


### Bug Fixes

* add hostPath to login configuration (AUTH-422) (#199) d51825e

## [3.5.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.4.2...v3.5.0) (2024-04-29)


### Features

* added project description to README. (GENC-356) (#191) b5fd5df

## [3.4.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.4.1...v3.4.2) (2024-04-29)


### Bug Fixes

* default HTML page title to app name GENC-375 (#197) 5134fd4

## [3.4.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.4.0...v3.4.1) (2024-04-29)


### Bug Fixes

* remove side-bar menu contents GENC-371 (#194) b28e908

## [3.4.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.3.1...v3.4.0) (2024-04-27)


### Features

* Add PrimaryIfSingleNode system definition setting to automatically set a cluster node as primary if no other hosts are defined (GSF-6789) (#196) 667bf30

## [3.3.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.3.0...v3.3.1) (2024-04-26)


### Bug Fixes

* add webpack to plugin ui command. (GENC-372) (#195) 930bab3

## [3.3.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.2.0...v3.3.0) (2024-04-23)


### Features

* add getDateFormatter GENC-318 (#190) 2008ee6

## [3.2.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.1.0...v3.2.0) (2024-04-23)


### Features

* add support for number formatting GENC-265 (#189) cf6aeae

## [3.1.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v3.0.0...v3.1.0) (2024-04-22)


### Features

* enable cell/row flashing in grids GENC-311 (#188) 9cce9df

## [3.0.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.11.1...v3.0.0) (2024-04-22)


### ⚠ BREAKING CHANGES

* reversing logic to check for artifacts in the release repo by default (DVOP-630) (#187)

### Bug Fixes

* reversing logic to check for artifacts in the release repo by default (DVOP-630) (#187) 6212261

## [2.11.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.11.0...v2.11.1) (2024-04-18)


### Bug Fixes

* copying auth data folder to genesis-home and license report plugin version (GSF-6771) (#186) d1369cc, closes PSD-9

## [2.11.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.10.0...v2.11.0) (2024-04-15)


### Features

* Add parent folder for h2 database GENC-289 (#181) ee8b51c

## [2.10.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.9.0...v2.10.0) (2024-04-12)


### Features

* new layout types GENC-286 (#182) 06a6641

## [2.9.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.8.0...v2.9.0) (2024-04-12)


### Features

* FDC3 support GENC-224 (#180) ac35e42

## [2.8.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.7.0...v2.8.0) (2024-04-11)


### Features

* global foundation-ui error handling - overlays [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#179) 4eff966

## [2.7.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.6.0...v2.7.0) (2024-04-10)


### Features

* support for overriding default column definitions and form schemas GENC-242 (#176) 297c408

## [2.6.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.5.10...v2.6.0) (2024-04-10)


### Features

* support to generate empty data csvs (GENC-280) (#175) a992a91

## [2.5.10](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.5.9...v2.5.10) (2024-04-09)


### Bug Fixes

* update genesis dependency to fix multiple files shown in intellij search GENC-205 (#174) 857b90e, closes PSD-9

## [2.5.9](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.5.8...v2.5.9) (2024-04-05)


### Bug Fixes

* update .idea module files for exclusions GENC-205 (#172) e6fb5ec

## [2.5.8](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.5.7...v2.5.8) (2024-04-04)


### Bug Fixes

* create unique layout autosave key attribute GENC-266 (#171) 8fd91ec

## [2.5.7](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.5.6...v2.5.7) (2024-04-03)


### Bug Fixes

* support lowercase characters and spaces in route generation GENC-259 (#170) fd34c05

## [2.5.6](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.5.5...v2.5.6) (2024-03-27)


### Bug Fixes

* switching to Webpack dev build for PBC compatibility NOTIFY-119 (#165) 72c7f98

## [2.5.5](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.5.4...v2.5.5) (2024-03-25)


### Bug Fixes

* automated dependency version update [skip-ci] [PSD-9](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/9) (#159) ae7c062

## [2.5.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.5.3...v2.5.4) (2024-03-22)


### Bug Fixes

* note about loading as Gradle project GENC-122 (#158) 14593b7

## [2.5.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.5.2...v2.5.3) (2024-03-19)


### Bug Fixes

* add SqlEnableSequenceGeneration as true GENC-197 (#155) aeabbf2

## [2.5.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.5.1...v2.5.2) (2024-03-19)


### Bug Fixes

* make absolute app paths work with local seeds GENC-183 (#152) 67d0c41

## [2.5.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.5.0...v2.5.1) (2024-03-19)


### Bug Fixes

* consistent route file and web component naming GENC-176 (#151) 14a3b2a

## [2.5.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.4.0...v2.5.0) (2024-03-15)


### Features

* routes and components generation GENC-68  (#149) d85c86d

## [2.4.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.3.2...v2.4.0) (2024-03-15)


### Features

* shipping intellij in order to improve inntelisense experience (#148) 6634a34

## [2.3.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.3.1...v2.3.2) (2024-03-14)


### Bug Fixes

* handling uppercase characters in app name PA-1156 (#146) 0ce062e

## [2.3.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.3.0...v2.3.1) (2024-03-14)


### Bug Fixes

* add version to gradle.properties. (PBC-101) (#147) bb04aab

## [2.3.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.2.0...v2.3.0) (2024-03-14)


### Features

* route generation GENC-57 (#144) 5374330

## [2.2.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.1.0...v2.2.0) (2024-03-11)


### Features

* add ui pbc compatibility [PLAT-1028](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/1028) (#139) 2a1f927

## [2.1.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.0.2...v2.1.0) (2024-03-11)


### Features

* Make H2 the default DB in blank app seed([PSD-50](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/50)) (#142) 8bd473b

## [2.0.2](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.0.1...v2.0.2) (2024-03-11)


### Bug Fixes

* consolidator as gpal and interpolate variables in xml files DVOP-620 (#143) 5a33dff

## [2.0.1](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v2.0.0...v2.0.1) (2024-03-11)


### Bug Fixes

* add kotlin folder for kotlin scripts are recognised correctly by intellij [PLAT-1165](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/1165) (#141) 5d9cc3e

## [2.0.0](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v1.5.5...v2.0.0) (2024-03-07)


### ⚠ BREAKING CHANGES

* simplified server folder structure

### Features

* simplified server folder structure (DVOP-620) (#133) 17a58c4

## [1.5.5](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v1.5.4...v1.5.5) (2024-02-01)


### Bug Fixes

* ensure .gitignore is included in NPM artifact [PSD-47](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/47) (#124) c9e2d78

## [1.5.4](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v1.5.3...v1.5.4) (2024-02-01)


### Bug Fixes

* make .gitignore and .npmignore consistent [PSD-46](https://github.com/genesiscommunitysuccess/blank-app-seed/issues/46) (#123) 2eb8617

## [1.5.3](https://github.com/genesiscommunitysuccess/blank-app-seed/compare/v1.5.2...v1.5.3) (2024-01-30)


### Bug Fixes

* updated .npmignore DVOP-591 (#120) 6c3f939

## 1.0.0 (2023-08-21)


### Features

* add alternate listAllFiles that traverses subdirs (GSF-5947) 0547c90
* added dsconfig CLI for design-system-configurator npm task FUI-1075 (#48) 7e29219
* set up prettier with eslint PTC-435 ed9d5f0
* set up prettier.js PTC-435 33e979a
* bump server version to 6.5.1 FUI-1130 9fcbe39
* enable initSSO configuration in genx FUI-899 5d6b2ea
* initSSO without the full bundle FUI-899 6a27a9b
* lockdown genesis, deployment plugin, kotlin and auth version and remove related questions from genx to reduce support issues with users entering in incorrect or incompatible values PTC-445 4172736
* lockdown genesis, deployment plugin, kotlin and auth version and remove related questions from genx to reduce support issues with users entering in incorrect or incompatible values PTC-445 db90124
* remove styles for entity manager that are part of library PTC-801 506d6ef
* switching Web client to the Genx CLI build FUI-1382 (#62) 2977141
* update deps and fix login breaking change 4c1b756


### Bug Fixes

* add functionality to luminance toggle button FUI-898 dfbeb2c
* Add genesis-config dependency so sysdef compiles on the IDE. PTC-694 (#24) 6fd30aa
* Add genesis-config dependency so sysdef compiles on the IDE. PTC-694 (#24) (#25) c39e911
* address npx lerna using v7 and failing - FUI-1407 (#59) 1a362db
* body font not being picked up issue resolved FUI-1390 (#64) 0b9b187
* ensuring ENABLE_SSO env var is processed correctly PSD-4 (#68) eb29eaf
* excluding all zip files in the lib's distribution folder. PTC-688 (#26) 599ebed
* Fixed an issue where the dependencies weren't being copied to the expected place for the docker-compose (#21) 8cc8367
* improve filter for file writing so no files are missed (GSF-5947) a79e97d
* make sure line endings are in unix format in .sh file PA-324 (#27) 0896a95
* overwrites files based on configuration c2f9ec7
* proper way to include library 4a7852e
* removed alpha and fast ds registration FUI-1433 (#65) 0a90c3f
* site specific publication now uses app name instead of being hardcoded (GSF-5947) 23b4248
* stop duplicate error appearing in project: PTC-809 (#30) d4d6fe5
* update login route configs to match latest foundation-login - FUI-1025 2a62f2f
* using fs-extra in the seed instead of as exported dependency from the foundation-cli cb39aba
* using latest fs-extra version a1e34e1
* using the move function 4555360
