# Progress tracker

Session 008 — 2026-12-10. Checkpoint: latest main (git rev-parse HEAD).
Implemented = code committed; partial = incomplete; accepted = applicable tests and runtime evidence.

| Task | Status | Evidence / next action |
| --- | --- | --- |
| MG-001 | Partial | Initial upstream and DSH audit; per-kind audit remains |
| MG-002 | Implemented | Core import, provenance, master plan, design contract |
| MG-003 | Partial | CI passed at 53932cb, 856a2ef and f45f6de; user reports local running. Lockfile is present at 2cb3ef3; CI passed at that checkpoint. Frozen install gate to be verified. |
| MG-101 | Partial | Native client now injects both `slots` and `sidebarRightTabs`, matching the working Mindmap integration. `pnpm check` passes (44 tests); live server publishes bundle revision `a6d97e620a39` with HTTP 200. User confirms DSH integration works; individual acceptance steps still pending. |
| MG-102 | Partial | Four views, import/export; new/import reset history and warn before replacing edited drafts |
| MG-103 | Partial | Responsive inspector, toolbar and keyboard controls; mobile acceptance pending |
| MG-201 | Partial | 13 shapes, add/duplicate/delete/connect, fit and layout |
| MG-202 | Partial | Label/shape/fill/stroke, edge label, style and arrowhead; no groups, class styles or advanced edge syntax |
| MG-203 | Partial | Session-only drag positions survive source/visual edits and view switches; direction/reset clears layout; undo/redo source only |
| MG-301–303 | Partial | Strict grammar adapter with semantic signature guard, supported compact/quoted node forms, chain/duplicate links, 13 shapes, labels, hex styles; regression corpus extended; unsupported comments/groups/classes/advanced syntax remain source-only |
| P04–P05 | Pending | See master plan |
| MG-601 | Implemented | Optional Better Sidebar viewer, file/tab actions, dedicated tab; runtime pending |
| MG-602 | Partial | Workspace read/save/reload, scoped route, revision preflight and expectedMtimeMs; host acceptance pending |
| MG-603–604 | Pending | Markdown editing and agent tools |
| P07–P08 | Pending | See master plan |

Baseline CI: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48450191082 (success). User confirms prior version runs locally; exact environment/DSH host scope unspecified. Local dependency installation unavailable in assistant environment. Session 002 final CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48453023683. Session 003 final CI passed at 2cb3ef3 (run 48461120910). No stable release. pnpm-lock.yaml and pnpm-workspace.yaml now exist.

Next: complete CP-04/06/07 pointer verification in supported CI and real DSH/device acceptance; GR-05 also remains partial until live host/device acceptance. Keep host checks separate from standalone browser results.

Follow-up: guarded stale async mutations/import, reset dirty tracking against opened document, pruned deleted-node position memory, reserved unsafe object-key IDs, fixed shape palette labels with punctuation.

Session 003 follow-up: added mocked host-route contract tests (session/path payload, expected revision, error/binary/size rejection), prevented redo during pending file transactions, and ensured the host toolbar reflects reload busy state. These are not live host tests.

## Release task tracker — Session 004
Baseline: 2cb3ef33d601948ab7403502ae9a7c4c4d9e4a6c; [CI](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48461120910) passed. User confirms DSH integration; full workspace/mobile checks not claimed.
| Task | Status | Evidence / next |
|---|---|---|
| Roadmap / commit convention | Implemented | ROADMAP.md and AGENTS.md added/updated |
| FP-01–02 | In progress | Next implementation slice |
| FP-03–09 | Planned | See roadmap |
| DW-01 | Partial | User confirms integration; actual conflict test outstanding |
| DW-02–07, SD, ED, AI, QP, RL | Planned | See roadmap |

Session 004 handoff: prioritize palette, panel collapse, quick edit and layout-safe insertion; preserve DSH APIs. Update tracker after implementation. CI result of documentation commit pending; no runtime changes in that commit.

### Session 004 — implementation slice 1 (FP-01/02 and partial FP-03)
Parent: 781a7bc (roadmap and commit convention). Main checkpoint is the commit containing this entry.
- FP-01 partial: scoped three-panel visual workspace; collapsible Elements and Inspector; horizontal scroll palette in narrow and split views. Full shell/resizing and real host acceptance remain.
- FP-02 implemented: 13 graphical shape buttons; click (touch/keyboard) and drag/drop; validated candidate placement with session memory; double-click selects node and focuses label field. Inspector Apply remains explicit. Runtime drag/focus acceptance pending.
- FP-03 partial: minimap and snap toggles; context menu, search, additional shortcut scoping pending.
- Regression tests for shape labels/payload and immutable placement added; CI pending for this commit.
- Next: review CI, test in DSH wide/narrow and browser, continue FP-03 context menu and search, then FP-04 multi-selection. FP-05 groups remain pending. No stable release or persisted workspace layout claimed.

### Session 005 — FP-03 commands and search
Parent: 8bd218abae0b01912053cdbf7d767d2b458866e8. Checkpoint: commit containing this entry (see git log).
- Previous slice CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48462124566.
- FP-03 implemented (acceptance pending): scoped node/edge context actions, search by ID/label with zoom-to-node, explicit shortcuts, Escape and outside-pointer dismissal. Search and selection do not rewrite source. Existing minimap/snap retained.
- Added pure command/search regression tests. Local check unavailable: environment has Node 22.16, no pnpm and cannot resolve github.com; new commit CI pending. No browser/live DSH/mobile tests performed.
- FP-01 remains partial (resizing/host acceptance); FP-02 implemented; next FP-04 multi-select and atomic graph actions, then FP-05. DW-01 still needs real workspace acceptance.

### Session 005 — FP-04 atomic graph actions
Parent: b27b7f6d798ef851a75ca48cf0ef3d939b0d1581. Checkpoint: commit containing this entry (see git log).
- FP-03 CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48462706529. Browser and DSH focus/shortcuts remain unverified.
- FP-04 implemented initial group workflow: explicit multi-select mode, canvas click and keyboard/touch selection list, select all/clear, local copy/paste/duplicate with remapped IDs and internal edges, atomic delete including incident edges. Source actions use one validated commit/history entry; alignment and distribution update session-only positions, not source or source undo history.
- Added unit cases for fragment copy/remapping, deletion, limits and coordinates, plus shortcut tests. New CI pending; local and live DSH/mobile not run. Clipboard scoped to mounted canvas, not OS clipboard; marquee selection and layout undo remain deferred (FP-07), runtime multi-drag acceptance pending.
- Next: verify CI, continue FP-05 strict nested subgraph grammar and visual editing; FP-01 resizing, FP-02/03/04 runtime acceptance and DW-01 host conflicts remain outstanding.

### Session 005 — FP-05 strict subgraph slice
Parent: cb48b32ee5c7a5907e04862534cf8559bb01269b. Checkpoint: commit containing this entry (see git log).
- FP-04 CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48462986436. Multi-drag and live interaction still pending.
- FP-05 partial: strict explicit quoted-ID group grammar, nested membership/direction, root-level node links, node styles, semantic round-trip. Reject ambiguous implicit membership, inline group edges, group endpoints, group styles, duplicate IDs, empty or cyclic groups; unsupported input stays source-only.
- Added group manager: create from selected nodes, choose parent for nesting, move members, select direct members, rename and dissolve with explicit reparenting. Dagre clusters members and node badges show group path; group frames/direct group drag/reparent group controls still deferred. Group removal never deletes nodes or edges.
- Added grouped corpus and graph action tests. CI pending. Local, browser, live DSH and mobile not run. No claim of complete FP-05 acceptance.
- Next: verify CI, complete group frame visual/editing acceptance and broaden syntax only with semantic proof; then FP-06 comments/styles. FP-01 resizing and live DSH gates remain outstanding.

### Session 006 — FP-05 group frames and direct manipulation
Parent: 3cde9a1f57240f27376c28f40c447f32d373a8dd. Checkpoint: commit containing this entry.
- Prior FP-05 CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48463403838 (78 tests, typecheck/build).
- FP-05 implementation extended: nested world-coordinate frames, selectable/drag-enabled headers, descendant translation, keyboard/touch nudge controls, fit group, cycle-safe reparenting and direction editing. Positions remain session-only; source edits use existing validated gate.
- New pure geometry and reparenting tests authored; CI pending. Browser/DSH/mobile pointer, layering and focus acceptance not executed.
- Scope remains the explicit grouped grammar documented above; unsupported Mermaid syntax remains source-only. Next FP-06 comment/class/style safety; runtime acceptance still required at FP-09.

### Session 006 — FP-06 safe comments and explicit classes
Parent: c148948b53b5070ea1c82c556e26cfddd8b662b4. Checkpoint: commit containing this entry.
- FP-05 group-frame CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48464427258. Live pointer/host acceptance outstanding.
- FP-06 implemented bounded comment/class support: standalone plain comment text and order retained; leading comments stay before header and body comments canonicalize to graph tail after GUI mutations. Class definitions use six-digit hex fill/stroke only; explicit root-level memberships, one class per node, no mixed direct style. Class manager creates/updates/applies/removes unused classes; inspector assigns/unassigns, canvas previews class colors.
- Unsupported inline comments, directives, arbitrary CSS, class shorthand/multiple assignments, mixed styles remain source-only. Existing renderer policy unchanged. Added regression corpus for comments, class round-trip and graph mutations. New CI pending; local/browser/live DSH/mobile not run.
- Next FP-07 versioned layout metadata and history. FP-01 resizing and runtime acceptance remain outstanding; no stable release.

### Session 006 — FP-07 explicit layout metadata and history
Parent: 38aa3469e809666bf018bf1551d3afb875ce243a. Checkpoint: commit containing this entry.
- FP-06 CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48464651269.
- FP-07 implemented initial layout persistence: explicit version-1 JSON import/export, bounded coordinates/count/size, exact-source mismatch detection using a portable noncryptographic source key, direction/node-ID validation, no source text or path stored and no automatic workspace/localStorage writes.
- Independent 50-step layout undo/redo for node/group dragging, alignment, distribution, nudge, reset and import. Layout history survives mode switches but resets on source revision/open/reload, avoiding stale graph snapshots. Source history unchanged; palette placement accompanies a source mutation.
- Added codec/history regression tests. CI pending. Browser file picker/download, pointer history, DSH/mobile not executed.
- Next: FP-08 source editor/diagnostics/export, FP-01 resizing, frozen CI and live acceptance at FP-09.

### Session 006 — FP-08 source editor and local exports
Parent: ddf9b49fb704783d097494c970cfe34dc3d9a942. Checkpoint: commit containing this entry.
- FP-07 CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48464881449.
- FP-08 implemented: native source editor with synchronized line gutter, line/character count and explicit line navigation, renderer diagnostic jump where a line is reported, separate validation/GUI errors, safe Markdown fencing, clipboard MMD/Markdown and bounded local PNG rasterization from sanitized SVG. Invalid source drafts remain editable and downloadable. PNG rejects stale draft changes and uses no external service.
- Added pure tests for line ranges, diagnostics, Markdown fence safety and raster dimensions. New CI pending. Clipboard permissions, line scrolling, SVG-to-PNG browser rasterization and live DSH/mobile remain untested; do not mark export runtime accepted.
- Next FP-01 resizing follow-up, FP-09 frozen install/browser/host gate. No stable release or version bump yet.

### Session 006 — FP-01 bounded panel resizing
Parent: f38206d2d197aaf3549b01ec09134208d54f2819. Checkpoint: commit containing this entry.
- FP-08 CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48465131069 (106 tests across 11 files, typecheck/build).
- FP-01 implementation completed with desktop Elements/Inspector separators, pointer capture, keyboard resize (arrows/Home/End), double-click/Enter reset, bounded widths and retained canvas space. Compact/split views preserve stacked panels. No source changes, persistence or host APIs involved.
- Added sizing regression tests. New CI pending. Actual desktop/touch/keyboard resize acceptance remains unexecuted.
- Next: FP-09 frozen install and browser/live-host release gate. No stable release.

### Session 006 — FP-09 reproducible CI gate
Parent: e6dbc587b2db0a0bb4503e187ca1d5fe7f87a48a. Checkpoint: commit containing this entry.
- FP-01 CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48465351880 (109 tests across 12 files, typecheck/build).
- CI now requires pnpm install --frozen-lockfile against the committed lockfile. New CI pending. No dependency version change in this commit.
- Implementation scope FP-01 through FP-08 is available on main (bounded grammar, not full Mermaid feature parity). Browser and DSH desktop/mobile acceptance remain blocked in this environment; FP-09 release gate stays partial. Do not publish or bump stable version without evidence.
- Next: verify frozen CI, add browser smoke/regression coverage under QP-05, then execute real native/Better Sidebar conflict and mobile acceptance under DW-01/FP-09. Continue later adapter milestones by dependency.

### Session 007 — QP-05 standalone Chromium smoke
Parent: 322256b67f346520128ebf9055dffe53e50083ce. Checkpoint: commit containing this entry.
- FP-09 frozen CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48465465581 (frozen install, typecheck/test/build).
- Added independent Chromium browser job using isolated pinned Playwright tooling (no production dependency/lockfile changes), desktop and narrow touch-emulated viewports, screenshots and browser assertions for insertion, undo/redo, invalid draft export, unsupported fallback, search, SVG/PNG/Markdown and panel resize. New browser CI pending; screenshots are evidence, not visual-diff baselines.
- Real native DSH/Better Sidebar/mobile hardware acceptance remains unverified; DW-01 and FP-09 partial. Next verify browser run, correct failures, extend host contract regression.

### Session 007 — QP-05 browser runner compatibility
Parent: 83c71513f44014c59a31aea2328ff90c94891af4. Checkpoint: commit containing this entry.
- CI run 48466747354: frozen typecheck/unit/build passed; browser job failed before smoke execution because Playwright 1.51.1 does not support ubuntu26.04-x64 (ubuntu-latest). Pin browser runner to ubuntu-24.04. No browser tests claimed passed yet.
- Next: inspect rerun, expand mock host save/conflict coverage. Live DSH acceptance remains blocked.

### Session 007 — DW-01 mocked browser workspace acceptance
Parent: 5ffd5c8f0ab11dab3a27c8d64d09aed54938f92a. Checkpoint: commit containing this entry.
- Added isolated workspace fixture bundled only during browser testing (not a production entry). Exercises actual WorkspaceStudio and workspaceAccess client with mocked Better Sidebar routes, validates exact session/cwd/path, save, stale preflight, cancelled/confirmed reload, draft download, and server rejection when revision changes after preflight. Screenshot evidence attached by CI. New CI pending.
- This is mock-host browser coverage, not live DSH or proof that Better Sidebar enforces expectedMtimeMs in production. DW-01 remains partial/host-blocked; do not broaden workspace writes until host evidence exists. Next verify browser job, then SD-01 independent adapter registry while DW-01 awaits live acceptance.

### Session 007 — SD-01 adapter registry and template picker
Parent: 2e2928d949a86f21b77feea08a357bbc1d970391. Checkpoint: commit containing this entry.
- QP-05 standalone browser CI passed after runner pin: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48466863411. Mock-host browser CI pending at start of this slice.
- Added descriptive registry for 15 Mermaid families and unknown fallback, adapter dispatch for strict flowchart only, shared source/preview shell and explicit template picker (flowchart, sequence, class, ER, state, mindmap). Templates open as new standalone drafts only after dirty confirmation; other kinds visibly source-only until their adapters exist. Added registry unit and template browser smoke cases.
- New CI pending. DW-01 live DSH evidence remains blocked, so no Markdown/Save As host behavior added. SD-01 implementation available; next SD-02 sequence adapter, while keeping host acceptance separate.

### Session 007 — SD-02 structured sequence adapter
Parent: 7e499ce2963785146b6caad394ee5c1a88be451b. Checkpoint: commit containing this entry.
- DW-01 mocked browser workspace CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48466961017; SD-01 registry/template CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48467182410.
- SD-02 initial implementation: strict explicit participant/actor declarations and aliases, ordered messages (four arrow kinds), nested alt/else, opt, loop and par/and fragments with round-trip checks and limits. Structured editor supports participant/message/fragment creation, editing, order and removal; referenced participants protected. Shared renderer validation and source-history transaction remain required.
- Unsupported implicit participants, notes, activation, autonumber, directives, comments, advanced arrows and other fragments stay source/preview only. No draggable timeline; form editor plus official Mermaid preview. Added sequence fixtures and browser mutation/undo smoke. New CI pending. Real DSH/mobile and visual-diff acceptance still outstanding.
- Next verify CI, then SD-03 class adapter; DW-02–07 remain host-gated.

### Session 008 — SD-03/SD-04 class and ER adapters
Parent: 6dffbc817db102310629361b4776d34dc80dd2a8. Checkpoint: commit containing this entry.
- SD-02 full CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48467532617 (129 tests, frozen install, typecheck/build, Chromium). User explicitly requests overall live acceptance after implementation rather than stopping at each milestone. Continue independent implementation; no stable release until acceptance.
- Added shared structured Class/ER editor and strict independent grammar: explicit declarations; typed fields/methods with visibility, simple parameters and return types; ER attributes, PK/FK/UK and comments; relationship types, endpoint cardinalities and labels. Add/edit/remove, atomic rename updates references, referenced declarations protected. Canonical writer round-trip and Mermaid validation before source commit. New unit and browser cases; CI pending.
- Unsupported implicit declarations, namespace, generics, annotations, class directives, complex types and advanced ER syntax remain source-only. No canvas dragging for these editors. Next SD-05 state; host-specific write features still need verified API semantics.

### Session 008 — SD-05 state editor
Parent: a745f71b296bc2153a8b1e12199afe43cf656306. Checkpoint: commit containing this entry.
- Implemented explicit state/alias declarations, local transitions, start/end markers and nested composite states with bounded strict parse/write semantic validation. Recursive editor adds, renames and removes states and transitions; referenced states protected, rename updates local endpoints, composite removal requires confirmation.
- Updated state template, registry, unit fixtures and browser mutation/undo checks. New CI pending. Cross-scope transitions, implicit state declarations, notes, choice/fork/join and arbitrary directives stay source-only. No timeline/canvas dragging.
- SD-01–05 implementation available; SD-06 overall gate still needs automated and eventual real DSH evidence. Next ED-01 mindmap, then extended editors; user deferred hands-on acceptance to the end.

### Session 008 — SD-05 typecheck correction
Parent: 8b62f25a987fb9596e986c94acbc7c58c75e8791. Checkpoint: commit containing this entry.
- SD-03/04 CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48468140527.
- SD-05 run 48468315709 check failed: TypeScript inferred state writer line array as a header-only literal union. Explicitly type it string[]. Browser job not yet confirmed. New CI pending; continue independent ED-01 after the correction.

### Session 008 — ED-01 mindmap editor
Parent: 2eb79b0628a9879fc4d535f06063f5fe43661fb6. Checkpoint: commit containing this entry.
- Added strict indentation-based single-root tree with explicit IDs for supported shapes, unique plain node identities, bounded depth/count and semantic round-trip. Recursive branch editor supports labels/shapes, add/remove children, sibling order, indent and outdent with subtree preservation and explicit destructive confirmation. Shared source history and local preview.
- Updated registry, added unit and browser mutation tests. New CI pending. Icons, classes, advanced shape syntax, comments, duplicate identities and inconsistent indentation remain source-only. No mindmap canvas drag; user defers live acceptance until overall implementation.
- Next ED-02 Gantt/Kanban, then ED-03/04; verify SD-05 corrected CI and ED-01 CI.

### Session 008 — ED-02 planning editors
Parent: 842a994d0669ec6e4a88337c857eefdded7a9a4f. Checkpoint: commit containing this entry.
- SD-05 correction full CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48468403114. ED-01 code checks passed at start of this slice; browser CI pending.
- Added strict Gantt and Kanban models/templates and structured editors. Gantt: explicit ISO date format, sections, ordered tasks, unique IDs, dates/durations/status and earlier-task dependencies; guarded deletion and atomic dependency rename. Kanban: explicit columns/cards, ordered moves across columns and edit/remove controls. Both preserve source via bounded semantic round-trip and local validation.
- Added unit corpus and Chromium mutation smoke; new CI pending. Complex date directives, implicit tasks, multi-task dependencies, Kanban card metadata, arbitrary directives and advanced nesting remain source-only, not silently discarded. No timeline or card drag yet. Next ED-03 architecture/block and ED-04 charts.

### Session 008 — ED-02 type narrowing and Kanban identity correction
Parent: fe488d54147f94477f8c307fbc2381ddd043ec40. Checkpoint: commit containing this entry.
- ED-01 full CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48468583144. ED-02 run 48468909511 failed typecheck due to combined kind discriminator; split the Gantt/Kanban result cases to ensure correct UI narrowing. Use a separate Kanban ID policy so a column named Done is not rejected as a Gantt status token. New CI pending.
- Next verify ED-02 and continue ED-03/04; live DSH acceptance deferred by user.

### Session 009 — ED-02 browser regression selector
Parent: f0c1a3965110557baea8502baa00c5122ee88974. Checkpoint: commit containing this entry.
- Previous run [48468991934](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48468991934): frozen install, check (typecheck/unit/build) succeeded; Chromium failed at Kanban Completed because the text locator matched the column heading and two select options. Scope to the actual column heading; retain source/undo assertions. No production behavior changed.
- New CI pending. Live DSH/mobile acceptance remains deferred. Next ED-03 architecture/block; verify corrected browser run.

### Session 009 — ED-03 architecture and block editors
Parent: 14925f716b44adaa604ccdfad2d6ced2648db043. Checkpoint: commit containing this entry.
- ED-02 selector correction CI at start of commit: Run 48503847073: completed, success.
- ED-03 bounded structured adapters: architecture groups/services/junctions and directional links, block columns/spans/spaces/links. Forms add/edit/reorder/remove, atomic reference rename, round-trip rejection for unresolved references and unsupported metadata. Added templates, unit corpus and browser mutation/undo cases. Renderer validation remains shared.
- CI pending for this commit; local and live DSH/mobile not executed. Composite blocks, additional icon packs, group-edge syntax, advanced styling and drag layout remain source-only/deferred. ED-03 implementation partial until renderer/browser evidence. Next verify CI then ED-04 charts; SD-06/ED-05 release gates remain partial.

### Session 009 — ED-03 browser script correction
Parent: e35687568a502a0ec084de7c581b5d8e1c55f015. Checkpoint: commit containing this entry.
- ED-03 run [48504146631](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48504146631) check passed (183/183 tests, typecheck/build). Browser failed before execution due to an invalid JS token introduced by replacement-string interpolation in the newly inserted test. Reconstruct the script from the preceding passing version with literal insertion, preserve ED-03 assertions.
- New browser CI pending; live DSH/mobile not run. Next verify ED-03 regression and continue ED-04.

### Session 009 — ED-04 chart adapters
Parent: 66b09979919009078fafa4ebf83cf7bab759e9bd. Checkpoint: commit containing this entry.
- ED-03 corrected browser run at start of this slice: Run 48504386121: completed, success.
- Implemented bounded Pie, XY, Radar, Sankey and Quadrant structured forms/templates, ordered chart rows, duplicate and numeric validation, series length/scale checks and Sankey acyclicity. All five use strict semantic generation and shared renderer/history gate. Added ten unit cases and Chromium mutation/undo checks.
- New CI pending; live DSH/mobile not run. Advanced syntax and other diagram families remain source-only; ED-04 partial until renderer/browser and remaining-kind audit. ED-05/SD-06 release gates outstanding. Next verify ED-03/04 CI, audit remaining Mermaid kinds and capability matrix.

### Session 009 — ED-04 smoke assertion isolation
Parent: 49712a87be39225cd89c0f23bf30c6f41a578623. Checkpoint: commit containing this entry.
- ED-03 corrected full CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48504386121. ED-04 check job passed 193/193 unit tests across 20 files, frozen install, typecheck/build (run 48504733232); browser still pending at review.
- Sankey mutation fixture now adds a unique source label Archive, not Output which is already present in the template; undo assertion therefore actually checks removal of the new edge. Add early node --check on the browser script before build and browser tooling installation.
- New CI pending. Next inspect browser runs; ED-04 remaining-family audit and ED-05/SD-06 gates pending. Live DSH/mobile not run.

### Session 009 — ED-04 further diagram families / ED-05 capability matrix
Parent: 1e3f3aa32b317a9e653df6e6e72b154a0b7bb58f. Checkpoint: commit containing this entry.
- ED-04 correction full CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48504927790 (193/193 tests, typecheck/build and Chromium). Original run failed only the known Sankey undo assertion; correction verified.
- Added bounded Journey and Timeline adapters with ordered section/entry editing, validated scores/actors and period/event continuations, templates, six unit cases and Chromium mutation/undo cases. Added descriptive source-only registry entries for eleven remaining families, capability matrix and a registry fallback unit case.
- New CI pending. ED-04 remains partial: remaining-family visual editors not implemented and pinned-renderer compatibility must be verified per family. ED-05/SD-06 release gates partial: matrix and fixtures present, live host/mobile not run. Next verify new CI; continue further family adapters or independent DW-02 pure fence primitives and AI-01 inspection by dependency; host writes remain gated.

### Session 009 — DW-02 pure Markdown fence index and surgical replacement
Parent: 3de0f6625a7076dfda7ef0d663b395fb02a59d56. Checkpoint: commit containing this entry.
- Journey/Timeline and capability registry full CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48505421427. ED-04 further-family adapters and ED-05/SD-06 gates remain partial.
- DW-02 pure core: closed exact Mermaid fence index (backtick/tilde, indentation, CRLF, multiple fences), opaque other-fence skipping, bounded frontmatter handling, exact snapshot+mtime check and surgical body-only replacement. Reject delimiter collisions, invalid IDs, oversized input, raw HTML ambiguity and stale revisions; tests cover these behaviors. No host integration or write paths changed.
- New CI pending. DW-02 partial: complex Markdown container/HTML parser semantics and live host acceptance not implemented. DW-03–07 remain host-gated; no invented APIs. Next verify CI, continue independent AI-01 read-only tools and/or remaining ED-04 adapters.

### Session 009 — AI-01 read-only inspection foundation
Parent: 6035e4eea8c6ad02d1e27f44cc0bcc1dc9088573. Checkpoint: commit containing this entry.
- DW-02 pure fence full CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48505779193. No host integration claim.
- Added versioned inspect/analyze/validate core functions with per-kind counts for all editable families, separated security/adapter/renderer states, bounded diagnostics, local validator injection and flowchart observations. Shared renderer security policy now enforces UTF-8 byte limit. Read-only Inspect panel and browser assertion; six unit tests. No file or agent side effects.
- New CI pending. AI-01 partial: tool contract/core and UI available; DSH agent registration/API and live tests not verified. Next AI-02 explicit candidate validation/diff/confirm and continue remaining diagram editors; DW-03–07 remain host-gated.

### Session 010 — AI-02 controlled candidate review
Parent: 2c96f89040cfba34163e1f3525c7ffffd2d9b1f9. Checkpoint: commit containing this entry.
- AI-01 full CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48506197575 (216 tests across 23 files, typecheck/build, Chromium).
- Added explicit draft-scoped source proposal, strict adapter formatting, exact changed-span diff, local sanitized preview and confirmation against current document/revision/source. Cancel or edit invalidates pending response; Apply is one undoable draft change; workspace save remains separate. Seven unit cases and desktop/narrow browser review/cancel/apply/undo checks.
- New CI pending. AI-02 partial until agent/tool integration and live host evidence; no host APIs invented. Next verify CI, continue ED-04 additional adapters and AI-04 safe conversion.

### Session 010 — ED-04 Git graph, Packet and Treemap
Parent: 7a14aa200add3d9738fdbaaafcd8f6f9fb279559. Checkpoint: commit containing this entry.
- AI-02 CI at start: Run 48510463465: completed, success.
- Added strict ordered Git graph, contiguous Packet and hierarchical Treemap adapters, forms, templates, inspection counts, nine unit cases and browser mutation/undo cases. Updated capability matrix. Unsupported metadata and advanced syntax remain source-only. Documentation references public Mermaid syntax; pinned tag could not be retrieved, CI uses the committed lockfile.
- New CI pending. Live DSH/mobile not run. ED-04 partial; next Requirement and C4, remaining family audit, AI-04 conversion and release gates.

### Session 010 — ED-04 Requirement and C4
Parent: 36665d041310816da8d730115ecdb29b5e1ddb6b. Checkpoint: commit containing this entry.
- Previous data adapter CI at start: Run 48510858435: completed, success.
- Added strict requirement fields and typed links, flat C4 Context/Container/Component declarations and relationships, node rename, guarded deletion, forms/templates, inspection metrics, six unit cases and Chromium mutation/undo tests. Updated capability matrix. No nested C4 boundaries or advanced metadata; fallback preserves source.
- New CI pending. Live host/mobile not run. Next verify all new CI, audit remaining six families, strengthen tree operations and AI-04 conversion.

### Session 010 — ED-04 Treemap subtree safety
Parent: 568643958511dafdcdf756aa1d81e8a9a0cb0c2c. Checkpoint: commit containing this entry.
- Git graph/Packet/Treemap full CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48510858435 (232 tests). Requirement/C4 CI at review: Run 48511246490: completed, failure.
- Treemap now moves entire sibling subtrees, removes descendants only after confirmation, prevents implicit depth edits, and creates a new section with its first leaf. Three pure subtree tests. New CI pending; no live DSH/mobile evidence.
- Next verify CI, AI-04 conversion and remaining diagram families.

### Session 010 — ED-04 registry syntax correction
Parent: add8cff8b9b1c3df2d3a2ca352d6edfa43be5db0. Checkpoint: commit containing this entry.
- Requirement/C4 run 48511246490 failed TypeScript/build because the final registry error string gained a stray quote during dispatch insertion. Corrected the literal; no semantic changes. Treemap subtree changes are preserved.
- New CI pending. No runtime acceptance claimed. Next verify check/browser, then AI-04 conversion.

### Session 010 — AI-04 bounded tree conversion
Parent: 04c7effc49f61065869601eaf6c2741b5e7474e0. Checkpoint: commit containing this entry.
- Corrected ED-04 CI at start: Run 48511506474: in_progress, pending.
- Added explicit Flowchart↔Mindmap conversion only for compatible rooted-tree semantics, metadata rejection, collision-free ID mapping, visible loss report and shared candidate validation/confirmation. Hardened review provenance and per-instance draft scope. Five conversion tests, one provenance test, desktop conversion/refusal/apply/undo smoke.
- New CI pending; AI-04 partial until broader validated conversions, tool/host acceptance. No agent API assumed. Next verify CI, address any ED-04 errors, continue QP and remaining diagram family audit.

### Session 010 — AI-04 conversion report JSX correction
Parent: 83a82f625b0047ebec6d564beb519a05ba32ea3b. Checkpoint: commit containing this entry.
- Corrected ED-04 full CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48511506474. AI-04 run 48511766610 failed typecheck/build due to missing closing JSX expression brace in the loss report. Fixed the syntax; new CI pending. No runtime acceptance claimed yet.
- Next verify unit/browser tests, then continue host-independent quality/workflow tasks.

### Session 010 — DW-06 workspace conflict review
Parent: a2c7bd45b8f60550dcb17d095e550a981eb6edeb. Checkpoint: commit containing this entry.
- AI-04 corrected CI at start: Run 48511978603: completed, success.
- Added bounded three-way line-span merge, exact snapshot/revision review, manual conflict choice, Compare disk UI and explicit adoption with fresh read. No host write during review/adoption; existing Save route and revision check remain unchanged. Six unit tests and mock browser overlap/adoption/no-write/explicit-save assertions.
- New CI pending. DW-06 partial: persistent recovery and actual host acceptance not implemented; DW-03/04/05/07 remain host-gated. Next verify CI and continue QP-04, QP-05, remaining family audit.

### Session 010 — QP-04/QP-05 static SVG and browser hardening
Parent: 6bf57bb2d5c81fbdd26aad061f69df05f3f21a2e. Checkpoint: commit containing this entry.
- DW-06 conflict review full CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48512270417. AI-04 full CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48511978603 (247 tests).
- Hardened source and static SVG resource policy, inert fragment sanitization, local-only href/CSS references and renderer limits. Added four pure policy tests and browser resource-request check; require actual SVG image decoding rather than visibility alone. No host writes or new dependencies.
- New CI pending; QP-04/QP-05 partial. Need production host and security acceptance, further accessibility/localization/performance, and remaining diagram-family renderer audit. Next verify CI and update current handoff.

### Session 010 — QP-04 sanitizer fragment guard
Parent: 24bb7d5274e55faa21075b0556a252e796964cac. Checkpoint: commit containing this entry.
- QP-04 run 48512635393 check failed TS18047: DOMPurify's fragment return can be null. Explicitly reject null before accessing elements. Browser result not yet confirmed at correction time. New CI pending.

### Session 011 — QP-01/QP-02 responsive shell and preferences
Parent: 5a33d2765cbf4645f6f8cfea45a8249c15232f55. Checkpoint: commit containing this entry.
- Previous sanitizer correction full CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48512753725 (257 tests, typecheck/build and Chromium).
- Added English/Vietnamese shell translation, host/light/dark theme controls, scoped focus-visible rules, touch targets and narrow form improvements. Added locale unit case, desktop/narrow language/theme assertions and screenshots. Preferences are instance-local; editor form/diagnostic localization and real mobile/theme acceptance remain outstanding.
- New CI pending. Next QP-03 build profiling, renderer scheduling, remaining family capability audit and release checklist. No stable release.

### Session 011 — ED-04 remaining beta-family subsets
Parent: 8640e8fe36e63b03038cbf55c2ff816623a4fac1. Checkpoint: commit containing this entry.
- QP-01/02 prior CI at review: Run 48513836172: completed, success.
- Added six bounded beta-family models/forms/templates and inspection metrics, eight unit cases and per-family browser mutation/undo/decoded-preview tests. All registry families now have a strict adapter implementation; this is not full grammar coverage. Advanced syntax remains source-only; CI pending for new families. Next verify pinned renderer compatibility and complete release/host-independent hardening.

### Session 011 — QP-03 renderer scheduling and measurement
Parent: 62692c67057fb2451d5bc55989ae85bb5a2bbdb4. Checkpoint: commit containing this entry.
- Six beta-family CI at review: Run 48514278534: completed, success.
- Deferred Mermaid module initialization, added serial cancellable queue for stale preview/proposal requests, two queue tests, raw/gzip bundle size profile and browser readiness measurements. Preserved single-file host module-loader packaging; not claiming network chunk splitting or hard cancellation. New CI pending.
- Next verify beta and QP-03 CI; package/acceptance evidence, portable draft recovery and host API compatibility audit.

### Session 011 — DW-02/03/06 portable workflow
Parent: 419c7d225c289b3209d52899e7d40fcec2b39bff. Checkpoint: commit containing this entry.
- QP-03 prior CI at review: Run 48514557072: completed, success.
- Added standalone local Markdown import/fence selection/surgical export; reject ambiguous list/quote contexts; explicit bounded portable backup and standalone recovery, no private path/session metadata or silent persistence. Three unit cases and browser Markdown/backup export checks. New CI pending.
- DW-03 host chat/Markdown hook and DW-04/05 actual workspace create/explorer remain gated; DW-06 recovery now available through user-controlled files, live host acceptance pending. Next release packaging and acceptance documentation.

### Session 011 — RL-01/RL-02/QP-06 private package and acceptance gates
Parent: 26644dcf063c93025978d6e26920f2c0dfc742b5. Checkpoint: commit containing this entry.
- Portable workflow CI at review: Run 48514859051: completed, success. QP-03 full CI passed run 48514557072 (268 tests, 32 files; client 3,934,000 bytes / gzip 1,106,299 bytes; demo 4,074,742 / gzip 1,151,424). Six beta-family full CI passed run 48514278534.
- Added changelog, full live acceptance record, rollback and host API audit, package file allowlist, deterministic two-pack SHA256 verification and CI artifact upload; browser recovery import assertion. Package remains private 0.1.1, no release/tag/market submission. CI pending.
- RL-01 implementation available; RL-02 package verification partial until new CI and actual install; RL-03 and all host-dependent gates remain not accepted. Target DSH source/version mismatch prevents safe agent/new workspace integration. Next verify package/browser CI and perform live acceptance with actual host.

### Session 011 — AI-01/QP-04 bounded input and confidential diagnostics
Parent: 3080fa40f9ac1e12249e726d3c1fe8b8185d6cbb. Checkpoint: commit containing this entry.
- Package/acceptance CI at review: Run 48515224300: completed, success. Portable workflow full CI passed run 48514859051 (271 tests, 33 files). Private package verification check passed in run 48515224300 (two matching archives; SHA256 cddbf67da7c61b6014adb7208f4d8c50bca21a13fac1622823c8ddf13921b90e).
- Added fixed structured inspection diagnostics (no arbitrary renderer/source snippets), UTF-8 bound before draft history, decoded import and GUI validation, two diagnostic unit tests and browser oversized-draft preservation. New CI pending; live DSH/mobile not run.
- Next verify final CI/package and use ACCEPTANCE.md on actual host. No stable release or host APIs invented.

### Session 012 — QP-01/FP-01 mobile canvas-first redesign
Parent: 717a698a64fdd54524dc5d475eb1bc1c99ee5ffe. Checkpoint: commit containing this entry.
- Session 011 final full CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48515486465 (273 tests). User reports real functional spot tests generally OK and supplied mobile screenshot: toolbar wraps, canvas too small. This is feedback, not blanket live acceptance.
- Added actual pane dimension detection, compact primary header and action menu, four mode buttons, compact Split switch, canvas tools/search menus, on-demand overlay palette/inspector/managers, touch handles and reduced footer; kept desktop command access. Added real viewport geometry and touch assertions to Chromium smoke. New CI pending.
- Next verify CI and refine responsive preview/scroll/panel interactions and actual DSH mobile feedback. No host API or release changes.

### Session 012 — QP-01 touch editing and responsive preview
Parent: a34f439eb1a6cd6d954e4050b3deff0cce9c6e2a. Checkpoint: commit containing this entry.
- Canvas-first CI at review: Run 48517135889: completed, success. Added Pan only mode, explicit Connect to node alternative, compact keyboard shortcuts/overlay close, fit on breakpoint transition, zoom/scroll Preview and measured menu height. Added short/large/landscape/embedded pane geometry, touch connection/undo and zoom assertions. New CI pending.
- Next verify both CI jobs and capture measured canvas occupancy; live DSH/iOS retest pending. No host or release changes.

### Session 013 — DW-03/DW-04/DW-05 workspace navigation and Markdown editing
Parent: 0994d7d970211ad8e8861d944680c39c64c7c84f. Checkpoint: commit containing this entry.
- Mobile full CI passed run 48517607870 (273 tests; 390×844 canvas 78.6%). Verified Better Sidebar v0.32.1 annotated tag → commit 06d21351a50b60063010c178590fc24ecd76fb74: service.ts, api.ts, fs-operations.ts, index.ts, fs-create-file and write-route tests. Scoped session.cwd/fs.tree/fs.createFile are documented and implemented; create uses wx. Write has mtime preflight but not a fully atomic CAS.
- Added scoped Open from Workspace / Save to Workspace / Save As picker, explicit exclusive-create then guarded save, optional native session context and visible Workspace Mermaid Studio tab; Markdown file/tab actions open explicit fence selection without overriding default viewer, whole-document stale guard, surgical replacement and read-back verification. Six core tests. New CI pending. No actual DSH execution. Host scope is not a filesystem sandbox; picker follows non-symlink direct children of session root, no arbitrary path input. Create+save is two steps; failure may leave empty file, never auto-delete.
- Next verify CI, add mocked browser coverage and actual host acceptance. Chat inline hook not implemented. No release/version change.

### Session 013 — DW-04/DW-07 workspace copy verification and mobile regression
Parent: 19d56f15e1f36f410bb2d087ee92be319565d9da. Checkpoint: commit containing this entry.
- Prior workspace CI at review: Run 48527197969: completed, success. Revalidate root and each selected non-symlink folder before create, preserve failure notice, read back the saved copy before reporting success. Add narrow mobile mocked navigation test covering scoped listing, symlink omission, creation, existing name refusal, unchanged original draft, Markdown fence-only save and external conflict. New CI pending; host filesystem TOCTOU/atomicity and actual DSH acceptance remain unverified.

### Session 014 — UX-01/02/03 (FP-01–04/QP-01)
Parent: 2d435628445e7e59ba86529e64e7e701c52b1652. Checkpoint: commit containing this entry.
- Previous full CI 48527443159 passed; user reports workspace workflow works on actual DSH. Added approved eight-phase interaction roadmap.
- Added atomic quick graph actions, contextual node/edge toolbar, quick label/shape, next/previous/branch/insert/reverse/reconnect, tap-connect, wider edge hit region, quick add/layout, scoped shortcuts and Shift-click. Four unit tests and desktop quick-add/next/undo smoke. CI pending; live DSH/mobile not run. Tab focus retained rather than using Tab for node creation. Long press and full gesture acceptance pending. Next UX-04/05 and shared editors.

### Session 014 — UX-04/05 (FP-03/08/DW-04/05)
Parent: 2f35e0dd9bc6a03595509b0edbb517aae09d6a19. Checkpoint: commit containing this entry.
- Added searchable command palette, Ctrl/Cmd+K/O/Shift+S, primary standalone Save, New template selector/search, compact Export group, session-instance recent paths revalidated before opening, current-folder Save As, Save and open. Added browser command and export regression adaptations. CI pending. Recent list deliberately not global or persistent. Unified import and favorite templates deferred; no hidden writes or weaker destination checks. Next UX-06/07.

### Session 014 — UX-06/07 (SD-02–05/ED-01–05/QP-01)
Parent: f7b2df9a37a41ecdde91641ff1fb17464e02d835. Checkpoint: commit containing this entry.
- Full CI for quick actions 48534014658 and command/workspace 48534287721 passed. Added shared scoped Jump to add/Top across structured editors; Mindmap named child/sibling and collapse; Sequence repeated message entry retaining endpoints and clearing text after success; Class/ER repeated member entry and contextual relationship; Kanban auto IDs, Gantt task duplicate, State connected next state, chart batch table, Timeline/Journey add after and Architecture/Block endpoint selectors. Existing guarded mutations remain authoritative. New CI pending; all actual host/mobile acceptance pending. More family-specific direct manipulation and gesture work still open. Next verify full CI and add interaction measurements.

### Session 014 — UX-03/04/05/08 interaction completion and regression
Parent: 6baed87edc7a362d80f5c484fe20636099c61ada. Checkpoint: commit containing this entry.
- Structured editor check passed, browser run 48534889384 failed because broad Extra locator resolved to a hidden option introduced by contextual link forms; narrowed to visible entity heading. Added canvas commands to searchable palette, touch hold selection/menu and hold-add palette (cancel on movement or additional pointer), Ctrl/Cmd+Enter next and Shift variant previous instead of Tab, unified file extension import, instance-local template favorites, scoped recent state and alive guard. Fixed standalone quick add inheriting selected group. Added dedicated desktop/mobile quick creation/edit/next/undo/command checks and canvas geometry, screenshots. New CI pending. Real iOS gestures and host acceptance still needed; not a full direct-manipulation redesign for all 28 kinds.

### Session 014 — UX-01/02/03 final quick actions
Parent: f8f9ae9011a5313951acbae88b142554cf1bf94f. Checkpoint: commit containing this entry.
- Previous run 48535478663 at review: browser: completed success, check: completed success. Added named node and connected/insert creation, edge style shortcuts, compact group actions and connect-mode drag guard. Extended desktop/mobile smoke to named creation and wait for validated mutation before source assertion. New CI pending. Native iOS/DSH and complete per-family direct manipulation remain outstanding.

### Session 014 — UX-01/03/08 connection accessibility and final regression
Parent: b5e04d4be2a068473258538401a43ba1a7387ccd. Checkpoint: commit containing this entry.
- Full CI 48535889122 passed (284 tests / 36 files, typecheck, build, reproducible package, Chromium). Quick add=1, quick label=2 actions plus input, next=1 after selection, one undo; named creation passed on both viewports. Canvas heights unchanged (desktop 605 px, mobile 390×844 663.5 px). Added node connection list, accessible edge names, compact selection strip as default, desktop palette preservation, three core preservation tests and mobile connection/delete/undo interaction. New CI pending; actual iOS/DSH acceptance and remaining per-family refinement required. Tab navigation intentionally preserved. No stable release.

### Session 015 — DW-01/DW-06 Windows atomic save contention
Parent: 3c549042a47758211169154cba9b91a95ac17db8. Checkpoint: commit containing this entry.
- Previous full CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48536544770. User reported EPERM renaming a Better Sidebar temporary sibling to an existing .mmd on Windows.
- Verified pinned Better Sidebar v0.32.1 src/fs-operations.ts: writeWorkspaceText uses direct rename, removes temp on failure and reports 400 fs-error; Studio already serializes file actions per mounted instance. Added narrow typed recognition of explicit EPERM/EBUSY temporary-sibling rename errors, up to three delayed retries with exact content/mtime revalidation and unchanged expectedMtimeMs; all other errors remain non-retryable. Exhaustion leaves draft and baseline unchanged with recovery guidance. No host changes or direct filesystem fallback.
- Added core and mocked route regressions for successful retry, changed snapshots, bounded failure, ambiguous transport failure and error classification. New CI pending; local check and actual Windows/DSH reproduction not run. Host compare-and-rename is still not a true atomic CAS; persistent locks/permissions require host/OS remediation. Next: verify CI and retest the reported file in DSH.

### Session 016 — DW-01/UX-05 save availability and visual edit regression
Parent: 948ada92ea711e22371a25455c2d2f7dcf6f8c16. Checkpoint: commit containing this entry.
- Previous Windows rename mitigation CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48571232530. User reports Save is disabled after editing; exact edit action and host state unknown. Source audit: only committed Mermaid text changes enable file Save; inspector requires Apply, layout coordinates are intentionally separate, missing mtime disables writes, and async mutations temporarily block Save. Host's outer save control and Studio use the same guarded save callback.
- Unified bound dirty tracking with authoritative disk baseline; expose localized save availability in file header and tooltip, distinguish layout-only operations and pending validation/IO, and give actionable feedback for outer toolbar/shortcut no-op saves. Keep expected revision and source-only write policy intact. Added mocked workspace browser regression for actual visual quick add, label Apply, enabled Save, disk content, and clean state after save. No automatic layout sidecar or host modification.
- New CI pending; actual reported workflow not reproduced on Windows. Next verify CI and determine whether the user is changing layout, uncommitted form fields, or Mermaid text; live host acceptance remains required.

### Session 017 — FP-07/DW-01 workspace flowchart layout Save
Parent: 468be5af955bfd522ad5c1b1657dd485b9b5d130. Checkpoint: commit containing this entry.
- Previous save availability CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48576000039. User screenshot confirms layout-only dragging is the disabled Save path. User expects drag → Save → reopen to restore positions.
- Implemented single-file versioned inert Mermaid comment for explicit workspace .mmd/.mermaid flowchart Save. Canvas layout changes update the in-memory file draft; existing guarded Save persists source and layout together. Restore on initial load/reload and source metadata changes. Portable JSON remains available. No sidecar, host changes, automatic writes or bypass of conflict checks. Unknown/malformed/duplicate reserved comments are not silently replaced; unsupported/Markdown/standalone canvas layout remains session-only with explicit JSON export. Official Mermaid preview still computes its own positions. File-local node IDs and direction bind metadata; removed IDs ignored. Source history can restore its prior metadata snapshot; canvas layout history remains separate.
- Added codec tests and mocked desktop drag → enable Save → write → reload → restored coordinates regression. New CI pending; actual Windows/iOS DSH not executed. Next verify CI and live user retest.

### Session 018 — MG-801 repository rebrand compatibility audit (2026-12-11)
Parent: 87ee8763643fc267123a9f53f2d891d78ab3a2a3. Checkpoint: commit containing this entry.
- Previous Session 017 CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48578399105. Live DSH/mobile acceptance remains separate.
- Canonical repository renamed to dsh-mermaid-studio; update package repository URL, master plan, integration guide and CI evidence URLs. Keep legacy package name, Cordis IDs, native/Better Sidebar registration IDs and existing file formats unchanged to avoid an unverified breaking migration.
- Validation: reviewed current metadata, host registration and docs; no source or dependency changes. New CI pending; live upgrade/rollback not executed. Next: user-facing README redesign proposal and explicit migration testing before any installed identifier rename.

### Session 019 — MG-801 / RL-01 DSH-first README redesign (2026-12-11)
Parent: 7224b8711034a8668abdc77af8473d13618fbcc7. Checkpoint: commit containing this entry.
- Previous rebrand CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48683632495.
- Rework English README around the native DeepSeek Harness plugin, integration, grouped capabilities, installation/update, quick tasks and documentation. Add Vietnamese companion, existing logo, CI badge, rendered Mermaid examples and link to real standalone CI screenshot artifacts; no fabricated host screenshots or stable/mobile acceptance claim.
- Align package description and keywords; document future installed-ID migration gate. Keep all installed IDs, existing formats, runtime source, dependencies and package version unchanged.
- GitHub About description/topics require repository settings write access not exposed by the current connector. Suggested description: Native Mermaid Studio plugin for DeepSeek Harness (DSH) — visual diagram editing, live preview, workspace integration and Markdown support. Suggested topics: dsh dsh-plugin deepseek-harness mermaid mermaid-editor diagram-editor flowchart mindmap visual-editor markdown.
- Validation: static local-link target and diagram-family count checks; new CI pending. Actual DSH screenshots/GIF, GitHub About settings and live migration/rollback remain outstanding; RL-01/02 release gates remain partial.

### Session 020 — MG-801/RL-01/RL-02 product identity and bilingual package correction
Parent: ad99cb09c2438d0a02d9436d96c98a5cbb562aed. Checkpoint: commit containing this entry.
- Session 019 CI run https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48691201978: pnpm check and browser smoke passed; pack verification failed on unexpected README.vi.md (npm includes README variants). Explicitly include both READMEs in package files and strict required/allowed verification. No runtime changes.
- Add product identity/media checklist with GitHub About text/topics and real DSH capture instructions; link bilingual READMEs. Repository About editing and real DSH media remain blocked in current environment.
- New CI pending. Next prepare a separate installed-name migration candidate; do not replace main identity before live clean install, upgrade and rollback acceptance.

### Session 021 — FP-01/QP-01/QP-05 desktop docked canvas-first
Parent: 97063da1c6139e70567cfee8220f18a8e413b4b0. Checkpoint: commit containing this entry.
- Canonical repository dsh-mermaid-studio; prior CI 48691523612 completed successfully. User supplied live desktop screenshot with toolbars and both panels crowding the right-side embedded canvas. Old compact threshold 720x460 was too narrow.
- Added pane policy (<1180 width or <620 height), dense fine-pointer desktop docked styling, non-layout-shifting side overlays, primary Expand/Restore and wide Focus canvas toggle; retain mobile touch controls and full wide workbench. Fit refreshes on expansion/restoration. Added policy unit tests and four real embedded desktop geometry checks, overlay invariance, expand/restore and wide mode switching in Chromium. CI pending. Actual host screenshot/acceptance not run. No source/save or host changes. Next verify CI and retest real DSH.

### Session 022 — UX-06/UX-08/QP-01 shared structured editor navigation
Parent: fe1a38a4cc55d4cd5b55fc9ffe82848fa1bdd891. Checkpoint: commit containing this entry.
- Previous packaging correction CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48691523612. Isolated identity candidate CI passed: https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48691743111; draft PR #1 remains host-gated. Preserve Session 021 docked canvas work; its CI was running when reviewed.
- All 27 non-flowchart families use StructuredEditorShell. Add searchable section and add-action navigation, including named actions; filter disabled/hidden destinations, open details on explicit jump, focus the actual control without executing mutations, Escape/close and focus restoration. Keep forms mounted, no parallel mutation path. Narrow form font and width constraints reduce zoom/overflow risk; navigation overlay keeps editor geometry.
- Added Chromium desktop and narrow-touch regression for Sequence, Mindmap, Pie section/add navigation, no-match, Escape, no implicit named-child creation and unchanged editor geometry. Existing desktop all-family mutation suite retained. New CI pending; actual DSH/mobile acceptance and broader per-family UX polish remain outstanding. Next verify CI, assess remaining structured form friction and P4 host acceptance.

### Session 023 — MG-202/FP-01/UX-01/QP-01/QP-05 compact Inspector
Parent: 86af340b5a4ac90d63c3b9f03054e2c01fc6514a. Checkpoint: commit containing this entry.
- User confirmed desktop canvas layout improvement and supplied Inspector screenshot: full-width Close, repeated heading/ID, vertical label/input rows and large connection form. Replaced with compact identity header and accessible close icon, inline property rows, paired color/edge style controls, grouped action row and compact connection form. Fine-pointer overlay width 264px, touch targets remain 44px. Existing explicit Apply, validation, mutation and workspace Save unchanged; no auto-write.
- Previous CI 48692690392 failed short 1400x570 canvas height target (435.5/570 = 76.4%, threshold 77%); other desktop sizes 78.3–82.1% passed. Reduced fine-pointer header/mode/tool/footer padding without lowering the threshold. Session 022 CI 48692881317 failed Jump to add locator during editor readiness; smoke now waits for actual enabled Add control before opening navigation, retains checks for disabled filtering. New CI pending. Added desktop inspector bounding-box, edit/apply source, color and canvas invariance assertions. Actual DSH/mobile remains separate. Next verify CI and real device feedback.

### Session 024 — FP-01/MG-202/QP-01/QP-05 Inspector horizontal layout budget
Parent: 1562c08721a09a071c90d3340fe436b590febaab. Checkpoint: commit containing this entry.
- User clarifies horizontal optimization. Desktop compact side panel now uses existing width state, default 200px (previous 264px), drag/keyboard 180–300px; alternate horizontal top overlay arranges fields across the canvas instead of hiding its right side. Switch preserves the mounted form and unsaved input. Narrow touch sheet pairs Shape/Class when space allows, keeps 44px controls. No mutation/save changes.
- Prior CI 48695060464 check passed 304 tests; browser verified all desktop geometry and compact Inspector 264x293, but failed waiting for a visible Pie Add button inside closed details. Wait for actual Add summary for Pie; retain enabled checks for Sequence/Mindmap. New CI pending. Added checks for side width, resize, horizontal bounds, input preservation and canvas invariance. Real DSH/iOS not executed.

- Session 024 follow-up: named the outer Studio query container and explicitly scoped existing pane queries to it, so the nested Inspector's own width container cannot shadow desktop/touch pane conditions. CI pending; no new source behavior.

### Session 025 — UX-06/UX-08/QP-01/QP-05 inline preview and all-family mobile coverage
Parent: 47de9e9bb346b629ffb35cdd780c0dbf43db3d38. Checkpoint: commit containing this entry.
- Session 024 follow-up CI 48695862439: check/package and browser jobs completed successfully. Preserve desktop dock, side/horizontal Inspector and existing layout changes.
- Add Diagram preview / Back to editor to the shared structured editor shell for 27 non-flowchart families. Render the existing sanitized local SVG preview and keep edit forms mounted; no implicit Apply or Save. Preview shows the last committed Mermaid source, not unapplied form drafts.
- Extend Chromium narrow-touch coverage to all 28 templates, decoded preview, zoom/fit, return to editor, and Sequence unapplied draft preservation/source invariance. Existing desktop mutation and mock workspace regressions retained. New CI pending; real DSH/mobile and migration acceptance remain outstanding. Next package distribution and release evidence gate.

### Session 026 — QP-05/QP-06/RL-01/RL-02/RL-03 product QA and distribution readiness
Parent: 755c6a0269f1cbd7710cc6346ea78969aaa2a656. Checkpoint: commit containing this entry.
- Add Linux/Windows frozen-install check/package CI matrix, exact commit in candidate manifest, package/Cordis/server/client identity assertions and portable SHA-256/commit verification. Preserve private package version and main's legacy identity; no automatic publication.
- Add distribution/rollback guide, P1–P6 readiness matrix, draft release notes and evidence record. Update bilingual quick-start, changelog and stale historical integration/acceptance descriptions (workspace picker and Markdown actions are implemented, live acceptance pending). Keep all technical roadmap gates.
- Validation: Session 024 latest CI passed (48695862439); Session 025 CI pending at implementation. New matrix, artifact verifier and expanded all-family mobile checks await CI. Actual DSH, Windows filesystem host, actual mobile, migration upgrade/rollback, GitHub About writes and real demo media still require external evidence. P6 stable publication is blocked by these gates; no release/tag/publish performed.

### Session 026 follow-up — RL-02 platform and artifact verifier hardening
Parent: 1b3e02a0c9d7dc33e59fa1d52fe69fb3c8b85e16. Checkpoint: commit containing this entry.
- Normalize Cordis patch line endings before identity comparison for Windows Git checkout. Include distribution and release readiness docs in the strict package allowlist; add isolated verifier positive and negative tests (wrong commit, byte tamper, unsafe filename, non-experimental manifest) to CI.
- New CI pending; no live host checks or publication.

### Session 027 — SD-01/FP-01/UX-05/QP-01/QP-05 diagram family catalog
Parent: 746c67fd08f3ba7a058a9be7288a72b35f815900. Checkpoint: commit containing this entry.
- User approved always-visible Diagram families catalog. Added 28 registry-backed entries, bilingual purpose, group/search, selected-only local sanitized SVG example, example source and MMD download; desktop split list/detail and narrow list/detail navigation. No source mutation on browse. Existing Templates retained.
- Better Sidebar v0.32.1 service source confirms openTab meta and createTab multi-instance native behavior. Register hidden draft tab seeded only by validated family kind, no workspace writes; standalone without Sidebar can use existing guarded template replacement or download example. Host-native tab behavior still requires live verification; non-native store branch may lack seed metadata (falls back to normal standalone draft).
- Added catalog unit and mobile preview checks; new CI pending. No release or package identity changes.

- Session 027 follow-up: Ubuntu check for catalog commit 62b92bc passed (run 48696962738); Windows and Chromium pending at review. Missing host template metadata now fails visibly instead of opening an unintended Flowchart. Mock workspace browser scenario opens the catalog from an unsaved Markdown-bound draft, previews Sequence, creates an independent template draft, edits it and returns; verifies original source and write count unchanged. Fixture simulates tab creation; actual Better Sidebar native opening still needs live acceptance. New CI pending.

### Session 028 — QP-02/FP-01/UX-05/QP-05 persist Studio preferences
Parent: 43541d21af18a6741e36032538f829c9a2e11c0b. Checkpoint: commit containing this entry.
- Root cause: locale/theme and canvas display preferences used per-mount useState defaults. Add versioned browser-origin localStorage schema, field validation, safe in-memory fallback, same-page shared store and cross-tab storage events, explicit Reset preferences. Persist locale, theme, focus layout, panel widths, inspector orientation, snap, minimap, template favorites. Do not persist source, paths, recent files, selection, viewport, temporary panels or mode. Settings shared across Studio instances on same browser origin; not cross-device/account sync. Existing source/layout file contract unchanged.
- Previous catalog CI 48697105082 Linux/Windows checks passed; Chromium failed because header More intercepted catalog close button. Raise overlay above header. Add schema unit tests and desktop/mobile reload, cross-tab, favorites and corrupted storage smoke. New CI pending, actual DSH not executed.

### Session 029 — ST-01/02/03 Style Studio initial implementation
Parent: ecb042ad7fdf2a2a0bc5d1fbf39664bf2d00704e. Checkpoint: commit containing this entry.
- Add separate diagram Style Studio in More/commands, 11 theme options, 3 looks, eight palettes, bounded color/font/curve settings, live official Mermaid preview and one browser-local personal preset. Actual theme availability and visual effect depend on pinned renderer/family; no parity claim.
- Store validated style as single inert versioned first-line comment; strip before parsing/rendering and retain on normal visual mutations/layout writes. Apply commits source history; Save explicit; MMD/Markdown preserve metadata, SVG/PNG use styled renderer. Standard external Mermaid ignores the Studio comment. Canvas editing appearance remains independent. No arbitrary frontmatter, URLs or CSS enabled. Serialize initialization per queued render, reset default config for unstyled diagrams.
- Added metadata/adapter/security unit tests. Prior CI 48698303182 Windows/Linux passed, browser failed at preferences assertion; new CI pending; real DSH/mobile and all theme-family render verification outstanding. Next verify runtime compatibility, extend browser tests, address previous preferences regression.

### Session 030 — ST-02/ST-03/ST-04 reusable presets and regression
Parent: cb68b2766a8e224ca71b1b73de6127bb92b8fc6e. Checkpoint: commit containing this entry.
- Extend personal presets to a bounded named list (12, browser-local), reuse/delete, retain style through format and explicit conversion. Add desktop/narrow-touch actual renderer smoke for custom palette, handDrawn, named preset reload, visual mutation, SVG and source metadata. Add unit conversion/format preservation.
- Initial style CI 48712498410 still pending at review. Previous failure was interaction canvas height assertion (565 vs 603), not a style failure; remains separately unresolved. New CI pending, actual DSH and exhaustive theme matrix remain unverified.

### Session 031 — ST-04 apply style directly to Flowchart Visual canvas
Parent: b05573c332fd272dda037247ddba7169e3e0e4b6. Checkpoint: commit containing this entry.
- User reports Apply style has no visible effect in Visual. Root cause: official Mermaid renderer reads style metadata, React Flow canvas did not. Add a scoped editor appearance mapping for all 11 themes, exact custom palette colors, font, edge/marker colors, supported curve approximations and classic/neo/handDrawn appearance. Preserve explicit node/class fill and stroke via existing inline overrides. Host toolbar and settings remain independent.
- Memoize visual adapter by unstyled body so style-only Apply/Undo/Redo does not rebuild graph or reset positions. Add unit palette coverage and desktop/narrow Chromium canvas computed-color and undo/redo checks to existing style smoke.
- Previous CI 48712659198 and 48712498410 passed. New CI pending; actual DSH/mobile not executed. Visual canvas is an editable approximation, not pixel-identical official renderer. Non-flowchart Visual remains structured forms; Diagram preview shows official style.

### Session 032 — ST-04/FP-07/FP-08 synchronize Flowchart preview and exports with editor layout
Parent: a1d4f8b2148716a5bce8cc18fdc200920d799fc0. Checkpoint: commit containing this entry.
- User reports missing text and different node positions in Preview. Official Mermaid independently lays out diagrams; global HTML label setting can produce foreignObject labels removed by static SVG security filter. Force global and flowchart htmlLabels=false, retain existing strict sanitizer.
- Add static SVG renderer for strict editable Flowchart IR using identical Dagre and reconciled manual canvas positions, group frames, shapes, explicit colors, scoped theme and SVG text/tspan labels. Default Preview Studio layout, optional Mermaid auto layout; SVG/PNG export selected layout, layout revision guards async PNG export. No HTML, DOM snapshots, external resources or source rewrites. Other families and source-only syntax use official renderer. Studio preview is an approximation of canvas appearance, not official Mermaid routing or hand-drawn parity.
- Add unit position/text/palette/group checks and browser style smoke asserting Studio and official label output. Existing CI 48712659198 passed; Session 031 CI pending at review; new CI pending. Live DSH/mobile not tested. Standalone/Markdown layout persistence remains session-only unless exported via existing layout mechanism; workspace .mmd uses existing embedded positions.

### Session 032 follow-up — ST-04/FP-07 preview regression and MiniMap type fix
Parent: 587c5661980c3a1d2dad830cb24dc908f3a29919. Checkpoint: commit containing this entry.
- Session 031 browser smoke passed; Windows/Linux typecheck failed on MiniMap generic node color (CI 48713361789). Narrow unknown data.color to string, preserving custom colors. Correct renderer diagnostic offset for first-line style metadata.
- Extend existing workspace drag/save/reload browser case to inspect static SVG node transform and visible text before Save and after reload. No host writes from Preview. New CI pending; actual DSH not run.

### Session 033 — ST-04 confirm Visual style and correct grouped preview fixture
Parent: 27f1b5f977ab241251ee0367feb50434a3173970. Checkpoint: commit containing this entry.
- User asks to complete Apply style in Visual. Session 031 canvas-specific Chromium regression passed in run 48713361789 (computed palette text/background, handDrawn, same position, undo/redo on desktop and narrow touch). Current Session 032 follow-up typecheck passed on Linux/Windows, but its new grouped preview unit fixture incorrectly places a link inside a subgraph; strict editor intentionally requires separate node declarations and root links. Correct fixture to existing supported grammar and exercise actual class fill. No parser relaxation or production behavior changes.
- New CI pending; existing real DSH/mobile acceptance remains not run. Latest integrated browser preview checks still pending at review.

### Session 034 — AD-01–09 foundation and approved roadmap
Parent: d84d28c731b3ec8cfb1211222e927da45869aaeb. Checkpoint: commit containing this entry.
- Baseline full CI 48713943517 passed. Establish bounded versioned advanced design metadata, strict validation, compatible body stripping and format preservation, explicit conversion guard, graph ID reconciliation, per-node size-aware Dagre/group frames, grid and shared connector geometry helpers. No new dependency or arbitrary configuration.
- Foundation only; UI, shared rendering, reference template and regression follow in next commit. New CI pending; live DSH not run. ELK, direct drag resize/waypoints and obstacle avoidance not yet implemented.

### Session 035 — AD-01–07 object design panel and shared rendering
Parent: fb1c96d55222b6f3bd72ad854cbb53b91297b10c. Checkpoint: commit containing this entry.
- Add Advanced Design panel in canvas Tools, node dimensions/position/fill/border/text/size, group frame minima and colors, individual connector color/width/orthogonal bend offset, title/note/text/divider, and grid staging. Apply commits metadata and optional positions to source history; no host write until Save. Visual and Studio SVG use common size/route helpers; existing node drag, graph edits, style and Mermaid auto preview retained.
- Implemented bounded form controls, not direct resize or drag-waypoint handles. Actual route avoidance and ELK still deferred. New CI pending; next template, tests and review.

### Session 036 — AD-01/03/05/08/09 workflow template, ports, resize and regression
Parent: ccd229ecdfb4c4ac6158c5919136f9175255ab4d. Checkpoint: commit containing this entry.
- Foundation CI 48730939001 passed. Session 035 Linux check passed at review; other jobs pending. Add reference-inspired generic workflow template (visible groups, database, decisions, title and original generic note; no attempt to recover obscured text), four-side connector port selection, shared anchor geometry, edge arrow color, node text alignment, selected node resize handles, and explicit embedded positions for advanced standalone/Markdown drafts. Add strict unit and desktop/narrow browser regressions plus live acceptance checklist.
- Advanced Design panel currently English; group size is minimum, routing offset is numeric, no drag waypoint handles, ELK, automatic obstacle avoidance or smart snapping beyond existing grid/snap/alignment. Real host/mobile not run. New CI pending; do not mark AD-01–09 fully accepted.

### Session 037 — AD-02/03/04/05 manual connector points and direct design handles
Parent: b54ba017422f9eb87c4a57d0904bdb01b06ed2c5. Checkpoint: commit containing this entry.
- Session 035 full CI 48731219036 passed. Session 036 Linux check passed at review. Add bounded manual waypoint arrays (12 per connector), numeric editor and selected-edge drag handles, direct group minimum-size and annotation move/resize handles, opt-in edge/center alignment guides and snapping. Shared static path consumes waypoints and includes their coordinates in export bounds. Existing validation and source history retained.
- Actual pointer/touch interaction acceptance and browser regression for new controls remain pending; ELK and automatic obstacle avoidance not implemented. Group resizing is minimum geometry around members; no independent empty group/obstacle model. New CI pending.

### Session 038 — AD-03/05/06/09 bounded automatic routing and documentation
Parent: cfb384a3a2ee56aad606d8b4d196e241c8aee278. Checkpoint: commit containing this entry.
- Session 036 full CI 48731576543 passed (Windows/Linux/browser including design panel). Session 037 CI pending at review. Add optional avoid routing that evaluates a bounded set of horizontal/vertical lanes against inflated node rectangles, reports unresolved routes, shares geometry and path bounds with SVG, retains manual waypoints priority. Unique-endpoint edge design survives label edits. Add route tests, numeric waypoint smoke and bilingual docs.
- ELK not in pinned dependency graph; not integrated. No guarantee of arbitrary maze routing, crossing minimization or exact Draw.io parity. New CI pending. Real DSH/mobile and direct gesture acceptance still not run.

### Session 039 — CP-01–07 native connection ports and development policy
Parent: 1b562c6e24df0a7af98e2a49ec06468010dead12. Checkpoint: commit containing this entry.
- Session 038 full CI 48732182871 passed. Verified pinned React Flow 12.12.1 and native ConnectionMode.Loose/onReconnect API. Replace default directional handles and hidden one-way ports with one native visible bidirectional handle per physical port. Four cardinal default; per-node 2/4/8 (four cardinal plus upper/lower quarter ports) retains referenced ports. Share outline anchor geometry with SVG preview; existing side IDs remain valid. Atomic graph mutation/metadata mapping through validated writer edge order, including parallel edges and reconnect; larger coarse pointer hit targets.
- Record Mermaid First, Library First, Custom Last and backward compatibility policy in AGENTS. Native Mermaid style migration is separate, no arbitrary directives or dependencies added. New CI pending; add regressions next. Actual DSH/touch acceptance not executed.

### Session 040 — CP-07 geometry, parallel-edge and native pointer regression
Parent: 1c3bd4ee2583bd858f9830cd80e7570936941604. Checkpoint: commit containing this entry.
- Add unit tests for all 13 editable shapes at multiple sizes, port counts and retained referenced ports, canonical IDs on parallel edge creation/reconnect, strict metadata, and exact shared SVG anchors. Add desktop pointer drag and mobile emulated tap connection smoke, 8→2 count transition and metadata checks. Document usage and real DSH acceptance.
- Session 039 Linux passed at review; other jobs pending. New tests/CI pending. Native reconnect code wired, actual drag reconnect acceptance not yet verified. No native Mermaid style migration or ELK dependency change in this increment.

### Session 041 — CP-04/06/07 native reconnect pointer check and pan guard
Parent: 3105defca17d835f4e9e0909d648e4fbfe25b695. Checkpoint: commit containing this entry.
- Session 039 full CI 48733867787 passed; Session 040 Windows/Linux passed with the new geometry and persistence unit tests; browser pending at review. Inspect exact React Flow 12.12.1 EdgeUpdateAnchors/XYHandle APIs: loose mode resolves either handle type, native updater carries original endpoint direction. Add actual desktop edge updater drag regression preserving semantic endpoints and changing target port; respect React Flow NodeProps.isConnectable for pan/busy modes.
- New CI pending. Native updater drag on a real touch device remains unverified (library updater uses mouse-down); Advanced Design port selector remains accessible fallback. No release or host acceptance claim.

### Session 042 — GR-01–05 explicit direct membership and nested group interaction
Parent: cd50042b4367677d669992b015f521a13dd16c59. Checkpoint: commit containing this entry.
- Baseline CP CI 48734435818 passed. User needs one Livechat group containing direct Zalo/Website nodes, not an incidental second subgraph. Separate add direct members from create root/child group; create-parent defaults to root independently of current selected group. Add node membership dropdown and hierarchy tree to manager/Inspector. Group context actions and explicit create-child action. Opt-in drag-to-group uses frozen pre-drag frames and rejects cycles; graph+position changes commit together, invalid empty group changes revert. Collapse is session-only Visual focus (hide descendants and incident edges); source and Preview/export remain complete. No automatic metadata or dependency change. Unit regressions added. New CI pending; live DSH/mobile and drag gestures not tested.

### Session 042 follow-up — GR-05 direct membership regression and import correction
Parent: fa1a9660d7c978ce4c2191f120fd591158f77c6c. Checkpoint: commit containing this entry.
- Correct duplicated import from initial patch; focus group name input via instance-local ref and keep mobile group manager accessible when selecting a node in its hierarchy. Add desktop/narrow browser case for one Livechat group, direct Website membership, explicit root default and source-invariant collapse/expand. Documentation for direct members, opt-in drag and live acceptance.
- New CI pending. Actual DSH/drag reparenting not run; group collapse hides incident edges only in Visual; standard Mermaid/exports unchanged.

### Session 043 — GR-05 accessible group selector and browser regression
Parent: 4a451d74e31b000f8c623d94ae383f7658d0e06b. Checkpoint: commit containing this entry.
- Latest main CI run 48736257033 passed Ubuntu/Windows checks but failed the browser job. The Actions log endpoint requires admin access (403); the local Chromium reproduction identified the new group test's `getByLabel('Group')` locator timing out because the select's computed accessible name included its option text. Give the selector an explicit accessible name and assert it by role. Ignore generated `browser-results/` and `release-candidate/` artifacts.
- Validation: `pnpm check` passed (typecheck, 326 tests, build); `node --check scripts/browser-smoke.mjs`, `pnpm pack:verify`, and artifact-verifier rejection tests passed. Local Chromium smoke passed desktop/narrow interactions and GR-05 desktop/mobile cases, then timed out in the later CP connection-drag test on this Windows host; full browser smoke is therefore incomplete. CUA helper still fails to load System.Runtime 8.0, live DSH/mobile acceptance not run. No project log files were found; CI job statuses were inspected, but detailed Actions logs were inaccessible.
- Limitations / next: rerun CI after this correction and verify CP pointer behavior in the supported CI environment; perform actual DSH/mobile acceptance when the CUA helper/runtime is available. GR-05 remains partial until host/device acceptance.

### Session 044 — GR-05 verification and CP-04/06/07 local smoke (2026-12-12)
Parent: 4f82c1866a0f89d35b52c740202270bf66356135. Checkpoint: commit containing this entry.
- Working tree was clean on `main`; local `HEAD` was one commit ahead of GitHub `main`. `git fetch origin main` could not authenticate (Windows Git reported no credentials). GitHub API confirmed current upstream/main remains 4a451d7, the direct parent of local 4f82c18, so no pull/merge delta existed and no history was rewritten.
- Reviewed CI run 48736257033 on 4a451d7: Ubuntu and Windows checks, package verification and artifact check passed; browser smoke failed at the Subgraph manager's `getByLabel('Group')` selector. The local 4f82c18 correction gives that select an explicit accessible name. Local headless Chromium then passed GR-05 direct-membership/collapse checks on desktop and mobile emulation.
- Local validation: `pnpm typecheck`, `pnpm test` (326 tests / 43 files), `pnpm build`, `node --check scripts/browser-smoke.mjs`, `pnpm pack:verify` and `pnpm artifact:check` passed against code commit 4f82c18. The complete standalone browser smoke passed desktop, narrow, workspace, and GR-05 checks, then timed out waiting for a new connection at `scripts/browser-smoke.mjs:728` on Windows; therefore the complete browser suite remains incomplete and mobile CP checks were not reached. Re-running the headless script with its temporary fixture under the workspace avoided an OS temp write denial.
- DSH runtime inspection reports 0.2.3-alpha.4 and a config schema entry for `dsh-mermaid-gui`, but no `sidebarRightTabs` slot is available; it does not establish that DSH is loading this checkout. An older Dec 10 startup log contains an `ui-mermaid` plugin-activation-failure indicator; raw diagnostics may include credentials, so values were not exposed. Live DSH/mobile acceptance was not run.
- Limitations / next: CI for the local commit is pending/unavailable, Git fetch remains blocked by missing credentials, and CP pointer behavior needs a supported CI or authorized live-device retest. No new product-code change was justified by the Windows-only CP smoke failure; preserve it as an unresolved verification issue. GR-05 remains partial pending live acceptance.

### Session 044 follow-up — GR-05/CP-04 CI confirmation
- GitHub Actions run [48916484857](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48916484857) for HEAD `7a64901e0fe536587b92ac9b8fc50998f9e4f899` completed successfully: Ubuntu and Windows frozen-install/check/package/artifact jobs and the headless Chromium browser smoke all passed. This resolves the CI-pending note above for this exact commit; the separate Windows-local CP timeout remains a local environment limitation, not evidence of a product regression.
- This maintenance pass found no additional evidence-backed product-code change. Local `pnpm typecheck` and `node --check scripts/browser-smoke.mjs` passed; `pnpm test`, `pnpm build`, and `pnpm pack:verify` each hit sandbox `spawn EPERM` (the exact command was retried once with workspace permission). `pnpm artifact:check` passed for the existing candidate at this SHA. Do not treat the blocked local build/package commands as passing.
- Git fetch and `git ls-remote` could not authenticate in this Windows environment; the read-only GitHub commit/Actions API confirmed the remote main SHA equals local HEAD, so no integration delta existed. Live DSH runtime is 0.2.3-alpha.4, but the inspected `dsh-mermaid-gui` package directory is a profile installation, not this checkout; the live `sidebar.right` slot is unavailable. No live DSH or mobile acceptance was performed, and no installed profile was modified.
- Next: CP-04/06/07 live host/device acceptance remains outstanding. No code or roadmap status change; this entry records verification evidence only.

### Session 045 — scheduled maintenance check (2026-12-13)
- Initial repository audit: clean `main` at `1461b8c2c2f669064c81ef9c54431b7e4ad028c7`, one docs-only commit ahead of configured `origin/main`; canonical GitHub `main` for `sonhoang23/dsh-mermaid-studio` remains its direct parent `7a64901e0fe536587b92ac9b8fc50998f9e4f899`. `git fetch origin main` and `git ls-remote` are blocked by Windows Git `SEC_E_NO_CREDENTIALS`; no remote, branch, or history changes made. Latest CI for the parent commit, run [48916484857](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48916484857), was inspected through the read-only API: Ubuntu check/package/artifact, Windows check/package/artifact, and headless Chromium jobs all succeeded.
- No new product defect was evidenced: the prior Windows-local CP pointer timeout is separate from the successful supported CI browser run. Local `pnpm typecheck` and `node --check scripts/browser-smoke.mjs` passed. `pnpm test` failed to start Vitest workers (`spawn EPERM`) even after one exact retry with workspace permission; `pnpm build` failed to start esbuild (`spawn EPERM`) on its initial and exact permission retry. Per the sandbox boundary, no alternate worker/build path was attempted. `pnpm pack:verify` was blocked at `spawnSync git EPERM`; `pnpm artifact:check` passed only for the pre-existing candidate, which identifies parent SHA `7a64901` and is not evidence of packaging local HEAD. Headless smoke was attempted but stopped at fixture bundling on the same esbuild `spawn EPERM`; `node --check` is not browser execution.
- DSH inspection: runtime is `0.2.3-alpha.4`; `dsh-mermaid-gui` appears only as a Config schema entry, and `sidebar.right` is unavailable. The newest accessible startup log is from Dec 10; only sanitized keyword counts were inspected (no raw lines or secrets), so no current plugin failure was established. Live DSH/mobile acceptance was not run; no profile was modified. No evidence supports a source-code change or roadmap status change.
- Limitations / next: local process-spawn restrictions prevent full local tests/build/package/browser verification; Git credentials prevent fetch/push. Retry on an authorized supported environment, then verify CP-04/06/07 and GR-05 on live DSH/device. Keep this status commit distinct from product acceptance.

### Session 046 — scheduled maintenance evidence (2026-12-13)
- Repository audit: clean `main` at 7ba9865 before this entry, two local docs-only commits ahead of configured `origin/main`. GitHub API confirms `dsh-mermaid-studio/main` remains 7a64901, the parent of both local commits; configured fetch remote `dsh-mermaid-gui` resolves to that same repository. `git ls-remote` and `git fetch` remain blocked by Windows Git `SEC_E_NO_CREDENTIALS`, so no pull/merge was performed. No uncommitted code or user changes were found.
- Latest accessible CI remains run [48916484857](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48916484857), success for upstream parent 7a64901 (Linux/Windows check, package/artifact verification and headless browser jobs per prior record). No project `logs/` directory exists; this pass did not access raw DSH logs. Prior sanitized DSH/log boundary is recorded above; live host/device acceptance remains unrun.
- Evidence review found no new defect warranting code changes. `pnpm typecheck` and `node --check scripts/browser-smoke.mjs` passed. `pnpm test` failed to start Vitest workers with `spawn EPERM`, including one exact workspace-access retry. `pnpm build` failed to start esbuild with `spawn EPERM`, including one exact workspace-access retry. `pnpm pack:verify` failed at `spawnSync git EPERM`; do not treat it as verified. `pnpm artifact:check` passed only for the pre-existing package candidate whose manifest identifies parent 7a64901, not local HEAD. Browser smoke was not run: the isolated Playwright install is absent and the script requires its directory argument; a bare invocation exited before smoke. No DSH/mobile acceptance.
- Limitations / next: latest CI validates only parent 7a64901; local typecheck is the only substantive local code check completed. No package was rebuilt for local HEAD. `git push origin main` was attempted after the first maintenance commit and failed with `SEC_E_NO_CREDENTIALS`; GitHub API still reports remote `main` at 7a64901. Keep all local commits until authorized Git transport is available. Continue CP-04/06/07 supported pointer verification plus GR-05 live DSH/device acceptance; do not change roadmap acceptance status.

### Session 047 — scheduled maintenance check (2026-12-14)
- Repository audit: clean `main` at 5f0cad7 before this entry, four docs-only commits ahead of the configured `origin/main`. Read-only GitHub API confirms canonical `dsh-mermaid-studio/main` remains 7a64901, the parent of the four local commits. `git fetch origin main` and `git ls-remote origin refs/heads/main` both failed with Windows Git `SEC_E_NO_CREDENTIALS`; no pull, merge, remote change, or history rewrite was performed. There were no uncommitted code changes to commit before syncing.
- Reviewed ROADMAP, PROGRESS, DESIGN_CONTRACT, UPSTREAM and MASTER_PLAN; current acceptance gates remain CP-04/06/07 and GR-05 live host/device verification. The latest recorded CI is run [48916484857](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48916484857), documented successful for parent 7a64901; no new CI for this local docs-only head. No repository-owned logs were found. The newest accessible DSH startup log is Dec 10; only sanitized keyword-match counts were examined (five matches), with no raw lines or secrets surfaced. Runtime inspection reports DSH 0.2.3-alpha.4 and a `dsh-mermaid-gui` Config schema entry, but `sidebar.right.tabs` is unavailable; this does not establish this checkout is loaded. No live DSH/mobile acceptance was run.
- Evidence review found no new product-code defect. `pnpm typecheck` and `node --check scripts/browser-smoke.mjs` passed. `pnpm test` failed to start Vitest workers (`spawn EPERM`) after the exact workspace-permission retry. `pnpm build` failed to start esbuild (`spawn EPERM`) after the exact retry. `pnpm pack:verify` failed to spawn Git (`spawnSync git EPERM`) after the exact retry. `pnpm artifact:check` passed only for the pre-existing candidate at parent SHA 7a64901, not local HEAD. No isolated Playwright installation is present, so browser smoke was not run; script syntax check is not browser evidence.
- Limitations / next: package bundle and package verification for local HEAD remain unverified; local process-spawn restrictions prevent tests/build/package checks, and Git credentials prevent fetch/push. Preserve all local commits. Retry on an authorized supported environment, then verify CP-04/06/07 pointer behavior and GR-05 on live DSH/device. No source change or roadmap acceptance-status change is justified by this pass.

### Session 048 — scheduled maintenance check (2026-12-14)
- Repository audit: clean `main` at `a011940` before this entry, five docs-only commits ahead of configured `origin/main`. GitHub read-only API confirms canonical `dsh-mermaid-studio/main` remains `7a64901`, direct parent of the local commits; configured `git fetch origin main` failed with `SEC_E_NO_CREDENTIALS`. No uncommitted code or user changes existed to commit before integration. No merge or history rewrite was performed.
- Read ROADMAP, PROGRESS, DESIGN_CONTRACT, UPSTREAM, MASTER_PLAN and AGENTS; reviewed the five ahead commits (all update only this progress record). Latest accessible CI is still run [48916484857](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48916484857), successful on upstream parent `7a64901`; no CI for the local docs-only series. No repository-owned log directory exists. Existing sanitized DSH evidence in this tracker remains the only accessible log/runtime context; this pass did not inspect raw logs or assert the checkout is loaded. No live DSH/mobile acceptance.
- Evidence review found no new product defect or improvement supported by current test/runtime evidence. `pnpm typecheck` passed. `pnpm test` failed to start Vitest workers (`spawn EPERM`) on initial and exact workspace-access retry. `pnpm build` failed to start esbuild (`spawn EPERM`) on initial and exact retry. `pnpm pack:verify` failed to spawn Git (`spawnSync git EPERM`) on initial and exact retry. `pnpm artifact:check` passed only for the pre-existing candidate whose manifest identifies parent `7a64901`, not local HEAD. `node --check scripts/browser-smoke.mjs` and `git diff --check` passed; no isolated Playwright install was present, so headless browser smoke was not run. No DSH/mobile acceptance.
- Limitations / next: local process-spawn restrictions prevent unit/build/package/browser verification; configured Git credentials prevent fetch/push. Preserve the existing local commit series and retry via an authorized environment. Continue CP-04/06/07 supported pointer verification and GR-05 live DSH/device acceptance; roadmap acceptance statuses remain unchanged. No product-code or roadmap change was warranted by this evidence review.

### Session 049 — scheduled maintenance check (2026-12-15)
- Repository audit: clean `main` at `f5e25b4` before this entry, six local docs-only progress commits ahead of cached `origin/main` (`7a64901`). GitHub read-only API confirms canonical `dsh-mermaid-studio/main` is still `7a64901`, the parent of the local series. `git fetch origin main` failed with Windows Git `SEC_E_NO_CREDENTIALS`; no merge, remote change, or history rewrite was attempted. There were no uncommitted code changes to commit before integration.
- Read ROADMAP, PROGRESS, DESIGN_CONTRACT, UPSTREAM, MASTER_PLAN and AGENTS. Latest accessible CI remains run [48916484857](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48916484857) for `7a64901`, success: Ubuntu and Windows frozen install/check/package/artifact jobs plus headless Chromium browser smoke. The six local commits only update this progress record; no new CI exists for them.
- No repository-owned `logs/` directory was found. Sanitized counts from the newest accessible DSH startup log (2026-12-10): `ui-mermaid` 5, `dsh-mermaid-gui` 0, plugin-activation-failure indicators 0, generic ERROR 21 and WARN 33; no raw log lines or private values were emitted. The latest plugin-manager `pnpm.log` (modified 2026-12-11) had zero occurrences of `dsh-mermaid-gui`, `mermaid`, `error` or `failed`. Runtime inspection reports DSH `0.2.3-alpha.4`, Config schema entry `dsh-mermaid-gui`, and an active `dsh-mermaid-gui:native` sidebar slot occupant; package source path is not established, so this is not proof that the workspace checkout is loaded. No live acceptance was attempted.
- Local validation: `pnpm typecheck`, `node --check scripts/browser-smoke.mjs`, and `git diff --check` passed. `pnpm test` failed to create Vitest workers (`spawn EPERM`) after one exact workspace-access retry. `pnpm build` failed to spawn esbuild (`spawn EPERM`) after one exact retry. `pnpm pack:verify` failed at `spawnSync git EPERM` after one exact retry; no local-HEAD package was produced. `pnpm artifact:check` passed only for the pre-existing candidate at parent SHA `7a64901`, not local HEAD. Browser smoke was not run because the isolated Playwright package and local Playwright browser cache are absent. No DSH/mobile acceptance.
- Evidence review found no new product defect or improvement supported by current evidence. Keep CP-04/06/07 pointer verification and GR-05 live host/device acceptance partial; preserve the Windows-local CP timeout as an environment-specific unresolved check. No source or roadmap status change is justified.
- Limitations / next: local process-spawn restrictions prevent unit/build/package/browser verification, and configured Git credentials prevent fetch/push. Preserve the local commit series and retry on an authorized environment. After a successful build, verify the package against that exact commit; perform supported CP reconnect and GR-05 live DSH/device acceptance. No stable release or acceptance claim.

### Session 050 — scheduled maintenance evidence (2026-12-15)
- Repository audit: clean `main` at `77bd6eeb732ed67ac8fdc904968b1d422d5c90b7`, seven local docs-only progress commits ahead of cached `origin/main` (`7a64901e0fe536587b92ac9b8fc50998f9e4f899`). GitHub API confirms canonical `dsh-mermaid-studio/main` is still exactly `7a64901`; both `git ls-remote` and `git fetch origin main` fail with Windows Git `SEC_E_NO_CREDENTIALS`. No uncommitted code/user changes existed before integration; no pull, merge, remote change, or history rewrite was performed.
- Re-read ROADMAP, PROGRESS, DESIGN_CONTRACT, UPSTREAM and MASTER_PLAN. Latest accessible main CI is run [48916484857](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48916484857) for parent `7a64901`: Ubuntu and Windows frozen install/check/package/artifact jobs plus headless Chromium all succeeded. The seven local commits change only this progress file; they have no CI run. No repository-owned log directory was found.
- Sanitized log review: latest accessible DSH startup log is from 2026-12-10 (latest three scanned; newest contains 5 `ui-mermaid`, 0 `dsh-mermaid-gui`, 0 activation-failure indicators, 11 `ERROR`, and 33 `WARN` matches). Five newest plugin-manager `pnpm.log` files from 2026-12-11 contain zero matches for `dsh-mermaid-gui`, `mermaid`, `error`, or `failed`. Raw log content and private values were not emitted. Runtime inspection reports DSH `0.2.3-alpha.4` and a `dsh-mermaid-gui` Config entry at the web-profile installation path; `sidebarRightTabs` is unavailable, so this does not prove the workspace checkout is loaded. No live DSH/mobile acceptance was run.
- Local validation: `pnpm typecheck`, `node --check scripts/browser-smoke.mjs`, and `git diff --check` passed. `pnpm test` failed before collecting tests because Vitest worker creation returned `spawn EPERM`, including one exact workspace-access retry. `pnpm build` failed to start esbuild with `spawn EPERM`, including one exact retry. `pnpm pack:verify` failed at `spawnSync git EPERM`, including one exact retry. `pnpm artifact:check release-candidate/manifest.json <current HEAD>` correctly rejected the pre-existing candidate because it identifies parent `7a64901`, not current HEAD; no local-HEAD package was produced. Headless browser smoke was not run because the isolated Playwright package is absent; a cached browser binary alone is insufficient. These are blocked/not-run checks, not passes.
- Evidence review found no new product defect or improvement: upstream CI for the current code passes its full automated gate, the accessible recent logs show no plugin activation failure, and live host/device execution could not be attributed to this checkout. No source or roadmap acceptance-status change is justified; keep CP-04/06/07 and GR-05 host/device acceptance partial and do not publish a release.
- Limitations / next: retry local unit/build/package/browser verification when process spawning is permitted and Git transport credentials are available; then verify the candidate against that exact SHA and perform supported CP reconnect plus GR-05 live DSH/device acceptance. No source-code change was made.

### Session 051 — scheduled maintenance check (2026-12-16)
- Repository audit: clean `main` at `2592b4f2e30eff3ffa654ed3843ff211036d62f8`, eight local docs-only commits ahead of cached `origin/main` (`7a64901e0fe536587b92ac9b8fc50998f9e4f899`). There were no uncommitted changes to commit before upstream integration. `git fetch origin` failed with Windows Git `SEC_E_NO_CREDENTIALS`; no merge, remote change or history rewrite was attempted. Read-only GitHub MCP calls were disconnected/unknown and the GitHub API fetch timed out, so current upstream HEAD and new CI status could not be independently confirmed.
- Re-read ROADMAP, PROGRESS, DESIGN_CONTRACT, UPSTREAM and MASTER_PLAN, plus AGENTS, package metadata and CI workflow. The latest recorded CI remains run [48916484857](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48916484857), successful on upstream parent `7a64901`; it does not validate this docs-only local series. No fresh repository log directory or current DSH logs could be established; the newest recorded sanitized startup/plugin logs are from 2026-12-10 (see Sessions 049–050). No private/raw log contents were surfaced. No live DSH/mobile acceptance was run.
- Evidence review found no source defect or product improvement justified by current evidence: the last accessible CI passed and previous CP pointer timeout is documented as Windows-local/environment-specific. Do not make a speculative code change or alter acceptance status. `pnpm typecheck` passed; `node --check scripts/browser-smoke.mjs` and `git diff --check` passed. `pnpm test` failed to start Vitest workers (`spawn EPERM`) after one exact workspace-write retry. `pnpm build` failed to start esbuild (`spawn EPERM`) after one exact retry. `pnpm pack:verify` failed at `spawnSync git EPERM` after one exact retry; no bundle/package for this HEAD was produced. `pnpm artifact:check` correctly rejected the pre-existing candidate because its manifest identifies `7a64901`, not current HEAD. Headless Playwright smoke was not run because no isolated Playwright installation/browser tooling was available to this run; a syntax check is not browser evidence.
- Limitations / next: preserve the eight local documentation commits. Retry fetch/push only when configured Git credentials are available; then compare upstream, integrate safely if needed, run full tests/build/Playwright smoke and package verification for the exact resulting HEAD, and verify remote HEAD after push. Live CP-04/06/07 and GR-05 DSH/device acceptance remain partial. No code, roadmap status or release changes were made.
- Publication follow-up: maintenance evidence commit `31556ef4d63aff9dc50ea79f107c0553888d4fef` was created locally. `git push origin main` and a post-attempt `git ls-remote origin refs/heads/main` both failed with `SEC_E_NO_CREDENTIALS`; no push succeeded and remote HEAD is unverified. Keep this commit and all earlier local commits; do not bypass Git authentication.

### Session 052 — scheduled maintenance check (2026-12-17)
- Repository audit: clean `main` at `b69319d` before this entry, ten local documentation-only commits ahead of cached `origin/main` (`7a64901e0fe536587b92ac9b8fc50998f9e4f899`). No uncommitted code or user changes existed to commit before integration. `git fetch origin main` and `git ls-remote origin refs/heads/main` both failed with Windows Git `SEC_E_NO_CREDENTIALS`. Read-only GitHub commit listing for canonical `sonhoang23/dsh-mermaid-studio/main` returned `7a64901` as latest; no newer commit was observed, but authenticated Git transport could not independently verify or integrate the remote. No remote, branch or history changes were made.
- Re-read ROADMAP, PROGRESS, DESIGN_CONTRACT, UPSTREAM, MASTER_PLAN and AGENTS; inspected package scripts, CI workflow and the recent local commit series (all progress documentation). Latest recorded CI remains run [48916484857](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48916484857), successful for upstream parent `7a64901`; it does not validate the local docs-only commits. No repository-owned `logs/` directory exists. Runtime inspection reports DSH `0.2.3-alpha.4` and only a `dsh-mermaid-gui` Config schema entry; it does not establish that this checkout is loaded. No live DSH/mobile acceptance was attempted.
- Evidence review found no new product defect or improvement supported by current executable evidence. `pnpm typecheck` passed. `node --check scripts/browser-smoke.mjs` passed. `pnpm test` failed to spawn Vitest workers (`spawn EPERM`) both initially and on the exact workspace-permission retry. `pnpm build` failed to start esbuild (`spawn EPERM`) both initially and on the exact retry; no bundle refresh is claimed. `pnpm pack:verify` failed to spawn Git (`spawnSync git EPERM`) on initial and exact retry. `pnpm artifact:check release-candidate/manifest.json HEAD` rejected the existing candidate because it is bound to commit `7a64901`, not the literal expected value `HEAD`; no artifact for this local HEAD was produced. Playwright tooling is absent from the repository install, so headless browser smoke was not run. These checks are blocked/not run, not passes.
- Limitations / next: Git credentials prevent exact fetch/push verification; process-spawn restrictions prevent tests, build and package verification; no isolated Playwright installation is available. `git push origin main` and the required post-attempt `git ls-remote origin refs/heads/main` both failed with `SEC_E_NO_CREDENTIALS`; no push succeeded and remote HEAD remains unverified. Preserve the existing local progress commit series. Retry on an authorized supported environment, rebuild/package the exact resulting HEAD, and verify remote HEAD after a successful push. CP-04/06/07 and GR-05 live DSH/device acceptance remain partial. No code or roadmap acceptance-status change is justified; no stable release or acceptance claim.

### Session 053 — scheduled maintenance check (2026-12-18)
- Repository audit: clean `main` at `f65e43a` before this entry, 12 local documentation-only commits ahead of cached `origin/main` (`7a64901e0fe536587b92ac9b8fc50998f9e4f899`). No uncommitted code or user changes existed to commit before integration. `git fetch origin main` failed with Windows Git `SEC_E_NO_CREDENTIALS`; the configured remote URL remains unchanged. Read-only GitHub API confirms canonical `sonhoang23/dsh-mermaid-studio/main` is still `7a64901`; no newer upstream commits were observed, but authenticated Git transport could not independently fetch/integrate it. No history rewrite or merge was performed.
- Re-read ROADMAP, PROGRESS, DESIGN_CONTRACT, UPSTREAM and MASTER_PLAN; inspected package scripts and CI workflow and the local ahead series (all progress-only). Latest accessible CI is run [48916484857](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48916484857), successful for upstream `7a64901`; there is no CI for the local documentation series. No repository log files were found. Live DSH inspection reports `0.2.3-alpha.4`, one `dsh-mermaid-gui` Config schema entry, and no `sidebar.right.tabs` slot; this does not establish that the workspace checkout is loaded. No live DSH/mobile acceptance was run. No current raw plugin/DSH logs were accessed; historical sanitized evidence remains in Sessions 049–050.
- Evidence review found no product defect or improvement supported by current executable/runtime evidence; prior CP pointer timeout remains documented as environment-specific and supported CI passed. `pnpm typecheck` passed. `node --check scripts/browser-smoke.mjs` passed, but the headless browser smoke was not run because isolated Playwright tooling is absent. `pnpm test` failed before test collection because Vitest worker creation returned `spawn EPERM`, including one exact workspace-permission retry. `pnpm build` failed to start esbuild with `spawn EPERM`, including one exact retry; no refreshed `lib/` bundle is claimed. `pnpm pack:verify` failed to spawn Git (`spawnSync git EPERM`), including one exact retry. `pnpm artifact:check release-candidate/manifest.json f65e43a` correctly rejected the pre-existing candidate identifying `7a64901`; no artifact for this local HEAD exists. These results are blocked/not-run, not passes.
- Limitations / next: configured Git credentials prevent fetch/push; process restrictions prevent tests, build and packaging; Playwright is absent. Preserve all local documentation commits and retry on an authorized supported environment. Rebuild and verify the exact resulting HEAD, then complete CP-04/06/07 and GR-05 live DSH/device acceptance. No source, roadmap status or release change is justified; no stable release or acceptance claim. Push outcome and remote HEAD must be recorded after an authorized push attempt.
- Publication follow-up: `git push origin main` and the required `git ls-remote origin refs/heads/main` both failed with `SEC_E_NO_CREDENTIALS`; neither operation changed the remote. Read-only GitHub API immediately after the attempt still reports canonical `main` at `7a64901e0fe536587b92ac9b8fc50998f9e4f899`. New maintenance commit `7bfcb640f6c1bcb0f628aa823df177a9455bd6b2` and prior local progress commits remain unpushed; no authentication workaround was attempted.

### Session 054 — scheduled maintenance evidence (2026-12-19)
- Repository audit: clean `main` at `0c4a031c1e457652c5b6e6c29144ac9a2008b6e5`, fourteen local commits ahead of cached `origin/main`; reviewed the series and all fourteen change only this progress tracker. `git fetch origin main` failed with `SEC_E_NO_CREDENTIALS`. Read-only GitHub commit API reports canonical `sonhoang23/dsh-mermaid-studio/main` still at `7a64901e0fe536587b92ac9b8fc50998f9e4f899`, with no upstream delta observed; authenticated fetch/integration remains unverified, so no merge was attempted. Remote URL and history were not changed.
- Re-read ROADMAP, PROGRESS, DESIGN_CONTRACT, UPSTREAM, MASTER_PLAN and AGENTS. Latest accessible CI remains run [48916484857](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48916484857), successful on upstream commit `7a64901`; no newer CI run is listed. No newer repository code commit or local product-code change exists to investigate; no code change or roadmap status transition is supported by this evidence.
- Sanitized log review: newest available DSH startup log is dated 2026-12-10 and contains 0 `dsh-mermaid-gui`, 5 `ui-mermaid`, 11 generic ERROR and 33 WARN matches; 2 broad activation/error pattern matches are not attributable to this plugin. Three newest plugin-manager `pnpm.log` files have zero matches for `dsh-mermaid-gui`, `mermaid`, `error` or `failed`. No raw lines/secrets were emitted. Runtime inspection reports DSH `0.2.3-alpha.4`, a `dsh-mermaid-gui` Config schema entry, and no live `sidebar.right.tabs` slot; this does not prove the current checkout is loaded. No DSH profile was modified and no live DSH/mobile acceptance was run.
- Local validation: `pnpm typecheck` passed; `node --check scripts/browser-smoke.mjs` and `git diff --check` passed. `pnpm test` failed to spawn Vitest workers (`spawn EPERM`), including one exact workspace-write retry. `pnpm build` failed to start esbuild (`spawn EPERM`), including one exact retry, so `lib/` was not refreshed. Headless browser smoke was not run because no isolated Playwright install is present. `pnpm pack:verify` was not run because the required fresh build could not complete; the existing artifact check correctly rejects `release-candidate/manifest.json` because it is bound to `7a64901`, not this local HEAD. These are blocked/not-run checks, not passes.
- Limitations / next: no product improvement has new executable evidence; retain GR-05 and CP-04/06/07 as partial pending supported pointer regression plus live DSH/device acceptance. Push and remote HEAD verification are still required after an authorized Git transport becomes available; do not bypass authentication. No stable release or acceptance claim.
- Publication follow-up: commit `a625afa` records this maintenance pass. `git push origin main` and `git ls-remote origin refs/heads/main` both failed with `SEC_E_NO_CREDENTIALS`; no push succeeded. A fresh read-only GitHub commit listing still shows canonical `main` at `7a64901e0fe536587b92ac9b8fc50998f9e4f899`, confirming that no remote update was observed. The maintenance commit and earlier local progress series remain unpushed; no authentication workaround was attempted.

### Session 055 — scheduled maintenance check (2026-12-19)
- Repository audit: clean `main` at `60a57b7` before this entry, 16 commits ahead of cached `origin/main` (`7a64901`); all ahead commits modify only this progress tracker. No uncommitted code or user changes existed to commit before syncing. Read-only GitHub API confirmed canonical `sonhoang23/dsh-mermaid-studio/main` remains `7a64901`; configured `git fetch origin main` failed with Windows Git `SEC_E_NO_CREDENTIALS`. No pull/merge, remote change, or history rewrite was performed.
- Re-read ROADMAP, PROGRESS, DESIGN_CONTRACT, UPSTREAM, MASTER_PLAN and AGENTS. Latest recorded CI remains run [48916484857](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48916484857), successful for parent `7a64901`; no newer upstream commit/CI evidence was found. No repository-owned log directory exists. Sanitized newest startup log (2026-12-10): `dsh-mermaid-gui` 0, `ui-mermaid` 5, broad activation/load error patterns 2 (not attributable to this plugin), ERROR 11, WARN 33. Three newest accessible profile `pnpm.log` files (2026-12-11) have zero matches for Mermaid, plugin name, error or failed. No raw log lines or private values were emitted.
- Runtime inspection reports DSH `0.2.3-alpha.4`, one `dsh-mermaid-gui` Config schema entry, and no `sidebar.right.tabs` in the current Client Slot tree. This does not establish that the workspace checkout is loaded. No live DSH/mobile acceptance or profile modification was performed.
- Evidence review found no new product-code defect or improvement; no source or roadmap status change is justified. `pnpm typecheck`, `node --check scripts/browser-smoke.mjs`, and `git diff --check` passed. `pnpm test` failed to create Vitest workers (`spawn EPERM`) on initial and exact workspace-permission retry. `pnpm build` failed to spawn esbuild (`spawn EPERM`) on initial and exact retry, so `lib/` was not refreshed. `pnpm pack:verify` failed at `spawnSync git EPERM` on initial and exact retry. `pnpm artifact:check` passed only for the pre-existing experimental archive identifying `7a64901`, not local HEAD. Headless browser smoke was not run because the script requires an isolated Playwright package directory not established in this environment; syntax validation is not browser evidence.
- Limitations / next: process-spawn restrictions block unit tests, bundle refresh and package verification; Git credentials block fetch/push; latest CI is for `7a64901`, not local docs-only commits. Preserve local commits and retry in an authorized supported environment. Rebuild/package the exact resulting HEAD and perform CP-04/06/07 plus GR-05 live DSH/device acceptance. No stable release or acceptance claim.
- Publication follow-up: this entry is documentation-only. Push and `git ls-remote` will be attempted against the configured `origin/main`; if credentials remain unavailable, keep commits local and record the blocker without using an alternate authentication path.
- Publication result: commit `08b5f13` was created locally. `git push origin main` and `git ls-remote origin refs/heads/main` both failed with `SEC_E_NO_CREDENTIALS`; no push succeeded. Read-only GitHub API after the attempt still reports canonical `main` at `7a64901e0fe536587b92ac9b8fc50998f9e4f899`. Commit `08b5f13` and all earlier progress-only commits remain unpushed; no authentication workaround was attempted.

### Session 056 — scheduled maintenance check (2026-12-20)
- Repository audit: clean `main` at `a17ddba1e2158889be24415f8a1e8a7046270041` before this entry, 18 local commits ahead of cached `origin/main` (`7a64901e0fe536587b92ac9b8fc50998f9e4f899`). The local ahead series contains only prior `docs/PROGRESS.md` evidence commits; there were no uncommitted code/user changes to commit before upstream integration. `git fetch origin` failed with Windows Git `SEC_E_NO_CREDENTIALS`. GitHub's read-only commit/branch APIs still report canonical `sonhoang23/dsh-mermaid-studio/main` at `7a64901`; no newer upstream commit was observed, but authenticated fetch/integration and live remote HEAD remain unverified. No merge, remote change, or history rewrite was made.
- Re-read ROADMAP, PROGRESS, DESIGN_CONTRACT, UPSTREAM, MASTER_PLAN and AGENTS. The latest recorded CI remains run [48916484857](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48916484857), documented successful for upstream `7a64901`; it does not validate this local docs-only series. The GitHub commit API returned no newer main commit/CI evidence. No repository-owned logs were found. Historical sanitized DSH/plugin-manager log observations are retained in Sessions 049–050; no current raw plugin/DSH logs were accessible or inspected in this pass. Hindsight page access returned `ECONNREFUSED`. Runtime/live DSH and mobile acceptance were not performed.
- Evidence review found no new product-code defect or improvement justified by current executable/runtime evidence. CP-04/06/07 and GR-05 remain partial pending supported pointer verification and live DSH/device acceptance. `pnpm typecheck` passed. `node --check scripts/browser-smoke.mjs` passed. `pnpm test` failed before test collection because Vitest worker creation returned `spawn EPERM`, including one exact workspace-access retry. `pnpm build` failed to start esbuild with `spawn EPERM`, including one exact retry; `lib/` was not refreshed. `pnpm pack:verify` failed at `spawnSync git EPERM`, including one exact retry. No isolated Playwright install was found under the repository's pnpm store, so headless browser smoke was not run. `pnpm artifact:check release-candidate/manifest.json HEAD` correctly rejected the existing candidate because it identifies `7a64901`, not this local HEAD. These are blocked/not-run checks, not passes; no package was produced for this HEAD.
- Limitations / next: process-spawn restrictions prevent unit tests, build and package verification; Playwright is unavailable; configured Git credentials prevent fetch/push. Preserve the local progress-only commit series. Retry on an authorized supported environment, complete package verification only after a successful build for the exact resulting SHA, and perform CP-04/06/07 plus GR-05 live DSH/device acceptance. No source, roadmap acceptance-status, or release change is justified; no stable release or acceptance claim.
- Publication follow-up: maintenance evidence commit and all earlier progress-only commits are local. Attempt push only to configured `origin/main`; if `SEC_E_NO_CREDENTIALS` persists, leave commits intact and record that push/remote HEAD verification did not succeed. No authentication workaround is permitted.
- Publication result: maintenance commit `298286a8fec96225cf7751a33fa1e6862ce617c7` was created locally. `git push origin main` and the required `git ls-remote origin refs/heads/main` both failed with `SEC_E_NO_CREDENTIALS`; no push succeeded. A fresh read-only GitHub commit listing still reports canonical `sonhoang23/dsh-mermaid-studio/main` at `7a64901e0fe536587b92ac9b8fc50998f9e4f899`, so the pushed remote HEAD is not this commit and is not independently verified through Git transport. The local branch is 19 commits ahead of its cached tracking ref; all remain intact and unpushed. No authentication workaround was attempted.

### Session 057 — scheduled maintenance check (2026-12-21)
- Repository audit: clean `main` at `8b277a5007c0be118a4dc18bbf6e93f8082b8283` before this entry, 20 local documentation-only progress commits ahead of cached `origin/main` (`7a64901e0fe536587b92ac9b8fc50998f9e4f899`). The reviewed ahead series changes only `docs/PROGRESS.md`; there were no existing uncommitted user/code changes to commit before upstream sync. `git fetch origin main` failed with `SEC_E_NO_CREDENTIALS`. Read-only GitHub API confirms canonical `sonhoang23/dsh-mermaid-studio/main` still resolves to `7a64901`; authenticated Git transport and exact remote ref could not be verified. No merge, remote change, or history rewrite was performed.
- Re-read ROADMAP, PROGRESS, DESIGN_CONTRACT, UPSTREAM, MASTER_PLAN and AGENTS. The latest accessible main commit is still `7a64901`; latest CI evidence recorded in the repository is run [48916484857](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48916484857), successful for that older parent and not these local documentation commits. No repository `logs/` or `plugin-logs/` directory exists; no fresh DSH/plugin logs were available to inspect. Runtime/live DSH and mobile acceptance were not performed.
- Validation: `pnpm typecheck` passed. `node --check scripts/browser-smoke.mjs` and `git diff --check` passed. `pnpm test` failed to create Vitest workers with `spawn EPERM`, including one exact workspace-permission retry. `pnpm build` failed to start esbuild with `spawn EPERM`, including one exact retry; `lib/` was not refreshed. `pnpm pack:verify` failed at `spawnSync git EPERM`. Headless browser smoke was not run because no isolated Playwright installation was found. Existing artifact validation correctly rejected `release-candidate/manifest.json` because it identifies `7a64901`, not local HEAD. These checks are blocked/not-run, not passes.
- Evidence review found no new product-code defect or improvement. Keep CP-04/06/07 and GR-05 partial pending supported reconnect/pointer regression and live DSH/device acceptance. No source or roadmap acceptance-status change is justified; no release or package for this HEAD is claimed.
- Limitations / next: Git credentials block fetch/push; process-spawn restrictions block unit tests, build and package verification; Playwright is unavailable. Preserve all existing commits and retry only when configured Git transport and a supported execution environment are available. Rebuild and verify the exact resulting HEAD, then complete CP-04/06/07 and GR-05 live acceptance. No authentication workaround or stable release.
- Publication follow-up: this evidence entry is intended for a separate Conventional Commit. Attempt push only to the configured `origin/main`; if authentication fails, leave the local series intact and report that remote HEAD verification did not succeed.
- Publication result: commit `172fd04` was created locally. `git push origin main` and the required `git ls-remote origin refs/heads/main` both failed with `SEC_E_NO_CREDENTIALS`; no push succeeded and Git transport could not verify the remote HEAD. Read-only GitHub API still reports canonical `main` at `7a64901`; the local branch and all 21 progress-only commits remain intact and unpushed. No authentication workaround was attempted.

### Session 058 — scheduled maintenance check (2026-12-21)
- Repository audit: clean `main` at `15ee34239480930d27028a6114ab1fdbf1c89272` before this entry, 22 commits ahead of cached `origin/main` (`7a64901e0fe536587b92ac9b8fc50998f9e4f899`). Reviewed the complete ahead series; all 22 commits modify only this progress file. No uncommitted user/code changes existed. `git fetch origin main` failed with Windows Git `SEC_E_NO_CREDENTIALS`. GitHub read-only commit listing for canonical `sonhoang23/dsh-mermaid-studio/main` reports `7a64901`; no newer commit was observed, but authenticated fetch/merge and exact remote ref remain unverified. No merge, remote change, or history rewrite was performed.
- Re-read ROADMAP, PROGRESS, DESIGN_CONTRACT, UPSTREAM, MASTER_PLAN and AGENTS. Current task gates remain CP-04/06/07 and GR-05 live host/device acceptance. Latest CI evidence in the tracker remains run [48916484857](https://github.com/sonhoang23/dsh-mermaid-studio/actions/runs/48916484857), successful for upstream `7a64901`; it does not validate local documentation commits. Public Actions API lookup timed out; no newer CI result was established. No repository-owned `logs/` or `plugin-logs/` files were found.
- Sanitized recent plugin-manager log review: newest five `pnpm.log` files (latest modified 2026-12-21) contain zero case-insensitive matches each for `dsh-mermaid-gui`, `mermaid`, `error`, and `failed`; no raw log lines or private values were surfaced. Runtime inspection reports DSH `0.3.0-rc.4`, a `dsh-mermaid-gui` Config schema entry only, and no `sidebar.right.tabs` slot. The runtime version is outside this package's declared `engines.dsh` range (`<0.3.0`); neither live loading of this checkout nor compatibility with 0.3.0-rc.4 is established. No DSH profile was modified and no live DSH/mobile acceptance was run.
- Validation: `pnpm typecheck`, `node --check scripts/browser-smoke.mjs`, and `git diff --check` passed. `pnpm test` failed before test collection because Vitest worker creation returned `spawn EPERM`. `pnpm build` failed to start esbuild with `spawn EPERM`; `lib/` was not refreshed. `pnpm pack:verify` failed at `spawnSync git EPERM`. Headless browser smoke was not run because isolated Playwright tooling is unavailable. `pnpm artifact:check release-candidate/manifest.json 15ee342` correctly rejected the pre-existing artifact because it identifies upstream `7a64901`, not this local HEAD. These are blocked/not-run checks, not passes; no package for this HEAD was produced.
- Evidence review found no new product-code defect or improvement justified by executable evidence. Do not change roadmap acceptance statuses or make speculative compatibility changes while the actual DSH checkout/package source and supported 0.3 APIs are unverified. No source or release change was made.
- Limitations / next: Git credentials block fetch/push; process-spawn restrictions block tests, build and package verification; Playwright tooling is unavailable; current runtime is outside the plugin's declared DSH range. Preserve all local commits. Retry on an authorized supported environment, verify the supported DSH API/version, rebuild/package the exact resulting HEAD, and perform CP-04/06/07 plus GR-05 live DSH/device acceptance. No stable release or acceptance claim.
- Publication follow-up: this evidence entry is intended for a separate Conventional Commit. Attempt push only to configured `origin/main`; if authentication fails, leave the local series intact and record that push/remote HEAD verification did not succeed.
- Publication result: commit `83d34e2` was created locally. `git push origin main` and the required `git ls-remote origin refs/heads/main` both failed with `SEC_E_NO_CREDENTIALS`; no push succeeded and Git transport could not verify remote HEAD. A fresh read-only GitHub commit listing still reports canonical `main` at `7a64901e0fe536587b92ac9b8fc50998f9e4f899`; this is not authenticated Git transport verification. The local maintenance commit and earlier progress-only series remain intact and unpushed. No authentication workaround was attempted.

### Session 059 — Preview blob URL safety, overlay Escape/z-index, CommandPalette, and shell i18n (2026-12-22)
Parent: `e66d83f9e24aefa4cae8ae75689d8615f7d4cd73`. Checkpoint: commit containing this entry (see `git log`).
- Repository audit: clean `main` at `e66d83f` (24 docs-only commits ahead of `origin/main`). `git fetch origin main` and `git ls-remote origin refs/heads/main` both succeeded and confirmed `origin/main` remains `7a64901e0fe536587b92ac9b8fc50998f9e4f899`; no pull/merge delta existed.
- Log and baseline browser evidence: newest accessible DSH startup log (2026-12-19) failed earlier on `EADDRINUSE` (`127.0.0.1:3080`) and unrelated `dsh-antigravity` / `packages/computer-use`, leaving `ui-mermaid` (`dsh-mermaid`) waiting on `webServer`; no `dsh-mermaid-gui` failure was observed there. Running `scripts/browser-smoke.mjs` against the baseline using the local Playwright install failed at line 870 (`page.waitForFunction: TypeError: Failed to fetch`) when switching from Studio layout to Mermaid auto layout.
- Changes (`QP-01`, `QP-02`, `QP-05`, `UX-04`, `FP-08`):
  - `src/client/studio.tsx` (`Preview`) and `src/client/candidate-editor.tsx` (`CandidatePreview`): defer `URL.revokeObjectURL` to a URL-scoped cleanup effect so the previous blob URL is revoked only after React commits the replacement `<img>` `src` (or unmounts), preventing stale-blob fetch failures. Expose `data-preview-layout` and `data-svg-ready` on Preview.
  - `src/client/studio.tsx`, `src/client/workspace-picker.tsx`, and `src/client/canvas.tsx`: enforce topmost-overlay `Escape` dismissal order (`conflictReview`, `candidateBase`, `workspacePicker` when not saving, `markdownOpen`, `styleOpen`, `familiesOpen`, `commandsOpen`, `templatesOpen`, `inspectionOpen`, `exportOpen`, `actionsOpen`, and `designOpen` in `Canvas`) before collapsing `Expand`.
  - `src/client/studio.css`: raise compact `.mg-template-picker`, `.mg-inspection`, and `.mg-candidate` overlays to `z-index: 60` above `.mg-studio-header` (`40`) so header controls do not intercept clicks on overlay close buttons.
  - `src/client/command-palette.tsx`: clamp `activeIndex` when `results` shrinks, scroll active items into view on keyboard navigation, and distinguish cancel vs command execution for focus return.
  - `src/client/studio-preferences.ts` & `src/client/studio.tsx`: add Vietnamese shell translations for `Save`, `More`, `Commands`, `Export`, `Focus canvas`, `Standard layout`, `Open from Workspace`, `Save to Workspace`, `Save As`, `Mermaid validation:`, and `Go to line`.
  - `scripts/browser-smoke.mjs`: wait for `data-svg-ready="true"` on `Mermaid auto layout` switch and add assertions for compact `Command palette` close clickability and `Escape` overlay precedence while expanded.
- Validation: `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, `node --check scripts/browser-smoke.mjs`, and full headless `scripts/browser-smoke.mjs` passed against the updated source/build (`browser-results/render-profile.json` + screenshots). Live DSH host and real mobile hardware acceptance remain not run; `CP-04/06/07` and `GR-05` stay partial.
- Limitations / next: push and remote verification follow in the publication step; verify `pnpm pack:verify` and `pnpm artifact:check` against the committed SHA, then complete live DSH/device acceptance for `CP-04/06/07` and `GR-05`.

### Session 060 — StyleStudio/DiagramFamilies blob lifecycle, CommandPalette Home/End & focus return, and shell i18n (2026-12-22)
Parent: `aeb574593100b9d5f9c4f9e3d7d47280761d99b2`. Checkpoint: commit containing this entry (see `git log`).
- Repository audit: clean `main` at `aeb5745`, synced with `origin/main` (`git fetch origin` showed no new upstream commits).
- Log and baseline evidence: newest accessible DSH startup log (`2026-12-22T01-03-03`) failed earlier on `EADDRINUSE` (`127.0.0.1:3080`) and unrelated `packages/computer-use` `EBUSY`, leaving `ui-mermaid` (`dsh-mermaid`) waiting on `webServer`; no `dsh-mermaid-gui` failure was observed. Baseline `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, `pnpm pack:verify`, `pnpm artifact:check`, and full headless `scripts/browser-smoke.mjs` passed.
- Changes (`QP-01`, `QP-02`, `ST-04`, `UX-04`):
  - `src/client/style-studio.tsx` & `src/client/diagram-families.tsx`: defer `URL.revokeObjectURL` to a URL-scoped cleanup effect so the previous preview blob URL is revoked only after React commits the replacement `<img>` `src` or unmounts.
  - `src/client/command-palette.tsx` & `src/client/studio.tsx`: support `Home`/`End` navigation in `CommandPalette` and return focus to `Studio` when closing `commandsOpen` via `Escape` or `Ctrl/Cmd+K`.
  - `src/client/studio-preferences.ts` & `src/client/studio.tsx`: add Vietnamese shell translations for `Fit preview`, `No valid preview yet.`, `Close templates`, `Import Markdown`, `Recover draft`, `Backup draft`, and `Choose Mermaid block`, and pass `locale` to `Preview`.
- Validation: `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, `git diff --check`, and `pnpm pack:verify` passed against the updated code. Headless `scripts/browser-smoke.mjs` passed desktop, narrow, desktop dock, mocked workspace, and direct group members, then timed out on Windows-local `CONNECTION PORTS desktop` (`scripts/browser-smoke.mjs:744`, pre-existing Windows-local CP pointer timing flakiness). Live DSH host and real mobile hardware acceptance remain not run; `CP-04/06/07` and `GR-05` stay partial.
- Limitations / next: push and verify remote HEAD on `origin/main`, then complete live DSH/device acceptance for `CP-04/06/07` and `GR-05`.

### Session 061 — Overlay focus lifecycle, CommandPalette focus retention, and shell i18n (2026-12-23)
Parent: `73b8888801c10f9bbf66a6230bf5d10d092b5761`. Checkpoint: commit containing this entry (see `git log`).
- Repository audit: clean `main` at `73b8888`, synced with `origin/main` (`git fetch origin` and `git ls-remote origin refs/heads/main` matched `73b8888`); CI run `50977923859` on `73b8888` succeeded.
- Log and baseline evidence: newest accessible DSH startup log (`2026-12-22T01-03-03`) showed 0 `dsh-mermaid-gui` matches and 5 `ui-mermaid` matches (already recorded in Session 060). Baseline `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, `pnpm pack:verify`, and `pnpm artifact:check` passed; baseline `scripts/browser-smoke.mjs` timed out on Windows-local `CONNECTION PORTS desktop` (`line 744`).
- Changes (`QP-01`, `QP-02`, `UX-04`):
  - `src/client/studio.tsx`: return focus to `Studio` whenever closing `CommandPalette` (including after executing non-overlay commands so `Ctrl/Cmd+K`, `Ctrl/Cmd+Z`, and `Escape` keep working) and when dismissing overlays (`conflictReview`, `candidateBase`, `markdownOpen`, `styleOpen`, `templatesOpen`, `inspectionOpen`, `exportOpen`, `actionsOpen`, `workspacePicker`) via `Escape` or close buttons; close other active overlays in `openPicker`; focus template search input when `TemplatePicker` opens.
  - `src/client/style-studio.tsx` & `src/client/candidate-editor.tsx`: focus the primary control on mount so `Escape` and keyboard navigation work immediately when opened from `CommandPalette` or `More`.
  - `src/client/studio-preferences.ts`, `src/client/command-palette.tsx`, `src/client/studio.tsx`: add Vietnamese shell translations for `Studio layout`, `Mermaid auto layout`, `Style Studio`, `Search templates`, `Diagram type`, `Favorites only`, `Export updated Markdown`, `Close commands`, `Search commands`, `Type a command`, and `No matching commands.`, and pass `locale` to `CommandPalette`.
  - `scripts/browser-smoke.mjs`: verify keyboard `Ctrl+K` → `Style Studio` → `Escape` and `Ctrl+K` → `Show Source` → `Ctrl+K` → `Escape` focus retention on desktop.
- Validation: `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, `node --check scripts/browser-smoke.mjs`, and the complete headless `scripts/browser-smoke.mjs` suite (including `CONNECTION PORTS` desktop/mobile, `ADVANCED DESIGN`, `STYLE STUDIO`, `UX INTERACTION`, `STUDIO PREFERENCES`, 28 mobile families, and mocked workspace navigation) passed with exit code 0. Live DSH host and real mobile hardware acceptance remain not run; `CP-04/06/07` and `GR-05` stay partial.
- Limitations / next: verify `pnpm pack:verify`, `git diff --check`, commit, push to `origin/main`, and verify remote HEAD; live DSH/device acceptance for `CP-04/06/07` and `GR-05` remains outstanding.

### Session 062 — Overlay mutual exclusion, focus return/mount focus, and shell i18n (2026-12-23)
Parent: `2a0f0b26eb18068f0d4901b5f1fa8776fb3a1b33`. Checkpoint: commit containing this entry (see `git log`).
- Repository audit: clean `main` at `2a0f0b2`, synced with `origin/main` (`git fetch origin` returned 0/0 ahead-behind).
- Baseline evidence: `pnpm typecheck`, `pnpm test` (43 files, 326 tests), and `pnpm build` passed. Baseline `scripts/browser-smoke.mjs` passed desktop, narrow, desktop dock, mocked workspace, and direct group members, then timed out on Windows-local `CONNECTION PORTS desktop` (`line 759`).
- Changes (`QP-01`, `QP-02`, `UX-04`):
  - `src/client/studio.tsx`: add `closeOverlays` so opening an overlay via `CommandPalette` or toolbar buttons closes any previously open overlay instead of stacking; unify `focusStudio` and return focus to `Studio` when closing `Inspection`, `CandidateEditor`, `WorkspaceConflictEditor`, or `MarkdownPicker` via close/cancel buttons.
  - `src/client/markdown-picker.tsx` & `src/client/workspace-conflict-editor.tsx`: focus the primary input/editor (or fallback container) on mount so `Escape` and keyboard navigation work immediately.
  - `src/client/studio-preferences.ts`, `src/client/studio.tsx`, & `src/client/diagram-families.tsx`: add Vietnamese shell translations for `Diagram` and `Code` (compact Split switch) and localize `DiagramFamilies` header title and capability summary.
  - `scripts/browser-smoke.mjs`: verify opening `Inspect diagram` via `Ctrl+K` while `Style Studio` is open closes `Style Studio`, and clicking `Close inspection` returns focus to `Studio` so `Ctrl+K` remains active.
- Validation: `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, `node --check scripts/browser-smoke.mjs`, `git diff --check`, and `pnpm pack:verify` (`release-candidate\dsh-mermaid-gui-0.1.1.tgz`, SHA256 `081b9b09c0d94375fb22ad9f51302e000cd127ad7b1d43a0f52e39c781bc28f5`) passed after code edits. Updated `scripts/browser-smoke.mjs` passed desktop (including new non-stacking and focus-return assertions), narrow, mobile geometry, desktop dock, mocked workspace, and direct group members, then timed out on Windows-local `CONNECTION PORTS desktop` (`line 765`); later suites were not reached locally. Live DSH host and real mobile hardware acceptance remain not run; `CP-04/06/07` and `GR-05` stay partial.
- Limitations / next: push to `origin/main` and verify remote HEAD and CI on `ubuntu-24.04`; complete live DSH/device acceptance for `CP-04/06/07` and `GR-05`.

### Session 063 — CommandPalette/openDocument overlay cleanup, template focus return, and shell aria-label i18n (2026-12-24)
Parent: `898fee820d6dcace4c5ad8ed7d32116db8dab4f4`. Checkpoint: commit containing this entry (see `git log`).
- Repository audit: clean `main` at `898fee8`, synced with `origin/main` (`git fetch origin` returned 0/0 ahead-behind); CI run `51252751524` on `898fee8` succeeded.
- Log and baseline evidence: newest accessible DSH startup log (`2026-12-22T01-03-03`) showed no `dsh-mermaid-gui` failure (already recorded in Session 060). Baseline `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, and full headless `scripts/browser-smoke.mjs` passed.
- Changes (`QP-01`, `QP-02`, `UX-04`):
  - `src/client/studio.tsx`: close active non-busy overlays (`closeOverlays()`) before opening `CommandPalette` via `Ctrl/Cmd+K` or `Commands`, and clear all overlays including `Commands` inside `openDocument`; restore focus to `Studio` (`focusStudio()`) after selecting a template in `TemplatePicker` or applying a reviewed candidate in `applyCandidate`.
  - `src/client/studio-preferences.ts` & `src/client/studio.tsx`: add Vietnamese shell translations for `Preview layout`, `Preview controls`, `Preview zoom out`, `Preview zoom in`, `Mermaid diagram preview`, `Quick save to workspace`, `Studio actions`, `Close Studio actions`, `Studio action panel`, `Split pane`, and `Diagram inspection`.
  - `scripts/browser-smoke.mjs`: assert `Style Studio` closes immediately when `Ctrl+K` opens `Command palette`, verify `Templates` → `Flowchart` restores `Studio` focus for `Ctrl+K`, and match both English and Vietnamese `Studio actions` labels in `openActions`/`closeActions`.
- Validation: `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, `node --check scripts/browser-smoke.mjs`, and the full headless `scripts/browser-smoke.mjs` suite (after one pre-existing Windows-local `CONNECTION PORTS desktop` timeout at `line 773` on the preceding run) passed with exit code 0. Live DSH host and real mobile hardware acceptance remain not run; `CP-04/06/07` and `GR-05` stay partial.
- Limitations / next: run `pnpm pack:verify`, commit, push to `origin/main`, and verify remote HEAD; complete live DSH/device acceptance for `CP-04/06/07` and `GR-05`.

### Session 064 — WorkspacePicker mount focus/Escape and Diagram families aria-label i18n (2026-12-24)
Parent: `5e9877675d4e96ba1a24afb9c27f12572327ee6e`. Checkpoint: commit containing this entry (see `git log`).
- Repository audit: clean `main` at `5e98776`, synced with `origin/main` (`git fetch --all --prune` showed 0/0 ahead-behind).
- Log and baseline evidence: newest accessible DSH startup log (`2026-12-22T01-03-03`) showed 0 `dsh-mermaid-gui`, 7 `mermaid`, and 24 generic `ERROR` matches (already recorded in Session 060; no `dsh-mermaid-gui` failure). Baseline `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, `node --check scripts/browser-smoke.mjs`, and full headless `scripts/browser-smoke.mjs` passed.
- Changes (`QP-01`, `QP-02`, `UX-04`):
  - `src/client/workspace-picker.tsx`: focus the `Filter files` input on mount (`preventScroll: true`) and add `tabIndex={-1}` on the picker region so `Escape` dismissal works reliably when opened from `CommandPalette` or toolbar shortcuts without losing focus to `document.body`.
  - `src/client/studio-preferences.ts`, `src/client/studio.tsx`, & `src/client/diagram-families.tsx`: add Vietnamese translation for `Diagram families` (`Loại biểu đồ`) and localize the `Diagram families` trigger button `aria-label`, catalog region `aria-label`, list `aria-label`, and close button `aria-label`.
  - `scripts/browser-smoke.mjs`: verify opening `Open from Workspace` via `Ctrl+K` focuses `Filter files` and closes cleanly on `Escape`.
- Validation: `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, `node --check scripts/browser-smoke.mjs`, and full headless `scripts/browser-smoke.mjs` passed with exit code 0 after code edits; `pnpm pack:verify`, `node scripts/test-artifact-check.mjs`, and `git diff --check` follow before commit. Live DSH host and real mobile hardware acceptance remain not run; `CP-04/06/07` and `GR-05` stay partial.
- Limitations / next: commit, push to `origin/main`, and verify remote HEAD; complete live DSH/device acceptance for `CP-04/06/07` and `GR-05`.

### Session 065 — Inspection mount focus, Markdown/conflict focus return, and StyleStudio i18n (2026-12-25)
Parent: `0d7b2823c59d15d3c9cbf14b823c02a595dc67b1`. Checkpoint: commit containing this entry (see `git log`).
- Repository audit: clean `main` at `0d7b282`, synced with `origin/main` (`git fetch origin main` returned 0/0 ahead-behind).
- Log and baseline evidence: newest accessible DSH startup log (`2026-12-22T01-03-03`) showed 0 `dsh-mermaid-gui`, 5 `ui-mermaid`, and 24 generic `ERROR` matches (already recorded in Session 060; no `dsh-mermaid-gui` failure). Baseline `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, and `node --check scripts/browser-smoke.mjs` passed; baseline headless `scripts/browser-smoke.mjs` passed desktop, narrow, desktop dock, mocked workspace, and direct group members, then timed out on Windows-local `CONNECTION PORTS desktop` (`line 773`).
- Changes (`QP-01`, `QP-02`, `UX-04`):
  - `src/client/studio.tsx`: add `tabIndex={-1}` on `Inspection` and focus `Close inspection` on open so `Escape` dismissal works when opened via `CommandPalette` or shortcuts; call `focusStudio()` after `MarkdownPicker` `onOpen` and `WorkspaceConflictEditor` `adoptConflict` so keyboard shortcuts remain active.
  - `src/client/style-studio.tsx`: localize remaining English labels, `aria-label`s, and `alt` text (`Close Style Studio`, `Look`, `Diagram look`, `Font`, `Mermaid theme`, `Preset name`, `Personal presets`, `Live preview`, `Styled Mermaid preview`, `Apply style`) via `t(...)`.
  - `scripts/browser-smoke.mjs`: verify opening `Inspect diagram` via `Ctrl+K` focuses `Close inspection` and closes cleanly on `Escape`.
- Validation: `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, `node --check scripts/browser-smoke.mjs`, `pnpm pack:verify`, `node scripts/test-artifact-check.mjs`, and `git diff --check` passed after code edits. Updated headless `scripts/browser-smoke.mjs` passed desktop (including `Inspection` focus/`Escape`), narrow, desktop dock, mocked workspace, and direct group members, then timed out on Windows-local `CONNECTION PORTS desktop` (`line 774`); later suites were not reached locally. Live DSH host and real mobile hardware acceptance remain not run; `CP-04/06/07` and `GR-05` stay partial.
- Limitations / next: push to `origin/main` and verify remote HEAD and CI on `ubuntu-24.04`; complete live DSH/device acceptance for `CP-04/06/07` and `GR-05`.

### Session 066 — DesignPanel focus/Escape lifecycle, Markdown import overlay cleanup, and shell i18n (2026-12-25)
Parent: `6b7e448de09b9fea6d2f5072eb8634b2f8a76db3`. Checkpoint: commit containing this entry (see `git log`).
- Repository audit: clean `main` at `6b7e448`, synced with `origin/main` (`git fetch origin` returned 0/0 ahead-behind).
- Baseline evidence: `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, and the full baseline headless `scripts/browser-smoke.mjs` passed.
- Changes (`QP-01`, `QP-02`, `UX-04`):
  - `src/client/design-panel.tsx` & `src/client/canvas.tsx`: add `tabIndex={-1}` on `DesignPanel`, focus `Close design` on mount so `Escape` dismissal works immediately, and restore focus to `.mg-canvas` (`canvasRef`) when `DesignPanel` closes via `Escape` or `onClose`.
  - `src/client/studio.tsx`: call `closeOverlays()` before opening `MarkdownPicker` when importing a `.md`/`.markdown` file via `Import` so it cannot stack over an active overlay.
  - `src/client/studio-preferences.ts`, `src/client/command-palette.tsx`, & `src/client/studio.tsx`: add Vietnamese shell translations for `Command palette` (`Bảng lệnh`) and `inspection` (`kiểm tra`) and localize `CommandPalette` `aria-label` and `Inspection` heading.
  - `scripts/browser-smoke.mjs`: add assertions verifying `Close design` receives focus on open and `Escape` closes `Advanced Design` and returns focus to `.mg-canvas`.
- Validation: `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, `node --check scripts/browser-smoke.mjs`, `pnpm pack:verify` (`release-candidate\dsh-mermaid-gui-0.1.1.tgz`, SHA256 `42f8d4c47319ff20302ea554627ce7f7534fa8cb0efbda332ea0f270a7bfe3a9`), `node scripts/test-artifact-check.mjs`, and `git diff --check` passed after code edits. Updated headless `scripts/browser-smoke.mjs` passed desktop, narrow, desktop dock, mocked workspace, and direct group members, then timed out on Windows-local `CONNECTION PORTS desktop` (`line 774`); later suites (including the new `DesignPanel` focus assertion) were not reached locally. Live DSH host and real mobile hardware acceptance remain not run; `CP-04/06/07` and `GR-05` stay partial.
- Limitations / next: push to `origin/main` and verify remote HEAD and CI on `ubuntu-24.04`; complete live DSH/device acceptance for `CP-04/06/07` and `GR-05`.

### Session 067 — CommandPalette busy guard, MarkdownPicker focus fallback, and SourceEditor i18n (2026-12-26)
Parent: `242173a951a946495f56e805375f181f47c187d6`. Checkpoint: commit containing this entry (see `git log`).
- Repository audit: clean `main` at `242173a`, synced with `origin/main` (`git fetch origin` returned 0/0 ahead-behind).
- Log and baseline evidence: newest accessible plugin-manager `pnpm.log` (`2026-12-22`) showed 0 matches each for `dsh-mermaid-gui`, `mermaid`, and `error`. Baseline `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, and `node --check scripts/browser-smoke.mjs` passed; baseline headless `scripts/browser-smoke.mjs` passed desktop, narrow, desktop dock, mocked workspace, and direct group members, then timed out on Windows-local `CONNECTION PORTS desktop` (`line 774`).
- Changes (`QP-01`, `QP-02`, `UX-04`):
  - `src/client/studio.tsx`: guard `Ctrl/Cmd+K` and disable the `Commands` button when `fileBusy` is true so `CommandPalette` cannot open stacked over a busy `WorkspacePicker` or active file transaction.
  - `src/client/markdown-picker.tsx`: add `tabIndex={-1}` on the picker region with fallback focus when `busy` disables the file input, and reuse `load(selected)` in `onChange`.
  - `src/client/studio-preferences.ts`, `src/client/source-editor.tsx`, & `src/client/studio.tsx`: add Vietnamese shell translations for `Line`, `characters`, `Go to`, and `Go`, and pass `locale` to `SourceEditor` while retaining `aria-label="Mermaid source"`.
  - `scripts/browser-smoke.mjs`: verify `SourceEditor` toolbar localizes to Vietnamese (`ký tự`, `Đi`) in `STUDIO PREFERENCES`.
- Validation: `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, `node --check scripts/browser-smoke.mjs`, and the full headless `scripts/browser-smoke.mjs` suite passed with exit code 0 after code edits; `pnpm pack:verify`, `node scripts/test-artifact-check.mjs`, and `git diff --check` follow before commit. Live DSH host and real mobile hardware acceptance remain not run; `CP-04/06/07` and `GR-05` stay partial.
- Limitations / next: commit, push to `origin/main`, and verify remote HEAD; complete live DSH/device acceptance for `CP-04/06/07` and `GR-05`.

### Session 068 — Overlay localization (`CandidateEditor`, `MarkdownPicker`, `WorkspaceConflictEditor`, `WorkspacePicker`) (2026-12-26)
Parent: `9cef01b0b428a3635069bc678f5c7a7ea7e9c7a69`. Checkpoint: commit containing this entry (see `git log`).
- Repository audit: clean `main` at `9cef01b`, synced with `origin/main` (`git fetch origin` and `git pull --ff-only origin main` reported already up to date); CI run `51854818650` on `9cef01b` succeeded.
- Log and baseline evidence: newest accessible DSH startup log (`startup-2026-12-22T01-03-03`) showed 0 `dsh-mermaid-gui`, 7 `mermaid`, and 24 generic `ERROR` matches (no `dsh-mermaid-gui` failure). Baseline `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, and `node --check scripts/browser-smoke.mjs` passed; baseline headless `scripts/browser-smoke.mjs` passed desktop, narrow, mobile geometry, desktop dock, mocked workspace, and direct group members, then timed out on Windows-local `CONNECTION PORTS desktop` (`line 774`).
- Changes (`QP-02`, `QP-05`):
  - `src/client/studio-preferences.ts`: add Vietnamese shell translations for `MarkdownPicker`, `CandidateEditor`, `WorkspaceConflictEditor`, and `WorkspacePicker`.
  - `src/client/markdown-picker.tsx`: accept `locale` (default `'en'`), add explicit `type="button"` on `Cancel Markdown import`, and localize heading, description, labels, and status messages.
  - `src/client/candidate-editor.tsx`: accept `locale` (default `'en'`) and localize headings, labels, action buttons, diff/loss report labels, and status messages.
  - `src/client/workspace-conflict-editor.tsx`: accept `locale` (default `'en'`) and localize headings, diff labels, resolution buttons, and status messages.
  - `src/client/workspace-picker.tsx`: accept `locale` (default `'en'`) and localize headings, folder/file controls, recent list, and save-copy labels/statuses.
  - `src/client/studio.tsx`: pass `locale={locale}` to `WorkspacePicker`, `MarkdownPicker`, `CandidateEditor`, and `WorkspaceConflictEditor`.
  - `scripts/browser-smoke.mjs`: verify `CandidateEditor` localizes to Vietnamese (`Duyệt thay đổi đề xuất`, `Hủy duyệt`) in `STUDIO PREFERENCES`.
- Validation: `pnpm typecheck`, `pnpm test` (43 files, 326 tests), `pnpm build`, `node --check scripts/browser-smoke.mjs`, `pnpm pack:verify` (`release-candidate\dsh-mermaid-gui-0.1.1.tgz`, SHA256 `45d8276e91ba374c502c240430db890c58d0b80e1df69d637241a599ba3c1618`), and `git diff --check` passed after code edits. Updated headless `scripts/browser-smoke.mjs` passed desktop, narrow, mobile geometry, desktop dock, mocked workspace, and direct group members, then timed out on Windows-local `CONNECTION PORTS desktop` (`line 774`); later suites (including the new `CandidateEditor` Vietnamese assertion) were not reached locally. Live DSH host and real mobile hardware acceptance remain not run; `CP-04/06/07` and `GR-05` stay partial.
- Limitations / next: push to `origin/main`, verify remote HEAD and CI on `ubuntu-24.04`, and complete live DSH/device acceptance for `CP-04/06/07` and `GR-05`.
