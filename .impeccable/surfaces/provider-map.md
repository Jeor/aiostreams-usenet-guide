# Provider & backbone map

This brief describes the finished provider-map route as an ordinary extension of the guide. It replaces the earlier full-map-first composition. DESIGN.md and .impeccable/design.json remain authoritative and unchanged; no new global palette, typography, or component system is established here.

## Direction contract

- **THESIS:** Start with the reader's provider, expose its connections, then help them inspect a possible backup.
- **OWN-WORLD:** Inherit the dark forest editorial guide, saved light theme, Newsreader headings, system sans-serif text, restrained borders, and visible keyboard focus.
- **STORY:** Lookup and optional comparison lead to backup candidates; the complete index and evidence remain available below.
- **FIRST VIEWPORT:** A short title and lead introduce two labeled selects, with comparison explicitly optional and a Frugal + Blocknews example available before selection.
- **FORM:** A code-led simplification within the existing visual world: one connection panel, concise backup rows, and native disclosures. No random seed or new identity selection is claimed.
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance. This extension has completed its review and documentation, preserves the incumbent DESIGN.md, and ships no new raster assets.

Read remains the primary mode; focused Operate controls support lookup, comparison, and index search. The reference stays under Help & reference without changing the eight chapter numbers. The route hides chapter-reading metadata and uses three section links: Find your provider, Browse by backbone, and Evidence, when you need it.

## Lookup and connection view

The first select establishes the provider; the second is optional. Selecting the second field first promotes it to the initial lookup. Start over restores the empty state and focuses the first field. The full data still covers 65 providers and 12 network labels.

The diagram combines identical network IDs into one row while preserving the role and evidence of each provider's connection. Non-disputed main links use solid lines; plan extras and disputed classifications use dashed lines and explicit labels. Only non-disputed main links on both sides receive the shared-main-network treatment. A network's broader family remains a separate annotation. No listed link is shown explicitly where a provider lacks a relationship on that row.

The result explains single-provider, same-provider, shared-network, same-family, different-label, conditional-plan, and disputed states. It links to the selected providers' evidence. When only one provider is selected, a disclosure can show up to four other brands on its listed main network. Comparison and neighbor actions update the panel, return to the lookup heading, and focus the first select.

## Backup block suggestions

Choosing a primary provider reveals a shortlist derived from four reviewed block-plan records: Blocknews, Usenet.Farm, UsenetExpress, and ViperNews. Candidates exclude the primary itself and any mapped network or broader-family overlap, including bundled access and disputed alternatives. Candidates also require provider-stated main access and no disputed links. A disputed primary retains an explicit warning.

Results preserve alphabetical order. Two candidates appear first; additional candidates sit in a native disclosure. Each row offers Compare and Block plans. The methodology disclosure supplies operator sources, the review date, and the limits of this network-based selection. These are neither price/performance rankings nor proof of independent archives. Non-expiry language is limited to the two records whose published terms support it.

A nearby AIOStreams setup link explains the next action: put a metered block in a separate, less-preferred priority group and enable Backup. The suggestions depend on the first provider, not on which optional comparison is currently displayed.

## Compact index and evidence

The backbone index uses native accordions with provider counts, network notes, source links, and compact provider lists. Search opens matching groups and hides nonmatching nodes. During a search, each group reports the visible subset against its full count, such as “1 of 3 providers.” The status reports matching providers across labels. Clearing search restores full counts and the groups' previous open states. An empty result offers a clear-search action.

Selecting a provider in this index loads the connection view when JavaScript is available. Its underlying anchor still points to that provider's evidence for the static fallback. Index search does not filter the evidence directory.

All 65 provider entries remain inside Provider notes & sources. Separate folds hold the connection definitions and research/source notes. Individual relationships retain their role, evidence label, explanation, source, and reviewed date. Provider summaries use the more cautious label for mixed evidence.

Deep links open enclosing disclosures, including nested provider entries and headings inside research folds. Repeating the current fragment reopens the relevant folds. Provider and setting entries receive summary focus after reveal. Anchored selectors, backup suggestions, network groups, and reference folds use offsets below the sticky header: 105px normally and 90px at 900px and below.

## Responsive presentation and implementation boundary

Route-specific styling lives in public/assets/provider-map.css. The global palette, reading shell, theme persistence, and focus treatment are inherited. Light-theme selects and index search use the existing muted token for their outlines.

At the local 650px breakpoint, the two selectors stack and each network appears above its provider connections. Provider names become visible beside their relationship labels, so the diagram can be read without desktop column headings. Backup actions stack beneath each candidate; the backbone provider list becomes two columns. The supplied 320px light capture shows the title, section control, and selectors within the reading column.

Native controls and disclosures retain text labels and status announcements. The connection view and suggestions require JavaScript; the complete index, provider notes, definitions, and sources remain static. Printing hides the interactive panel, suggestions, search, and setup strip, restores filtered index entries, and uses the shared disclosure-opening and light-print behavior.

The separate CPU/cooling addition in the tuning chapter stays outside this route strategy. Its shared stylesheet additions are limited to scrollable hardware command blocks and disclosure scroll offsets using existing colors and radii. No system-token revision is needed for those rules.

## Evidence and bounded outcome

Read PRODUCT.md, README.md, PROVIDER-DATA.md, DESIGN.md, the shared sidecar, src/provider-page.mjs, src/provider-logic.mjs, src/backup-plans.mjs, public/assets/provider-map.mjs, public/assets/provider-map.css, public/assets/app.mjs, and the relevant shared stylesheet rules. Also read Impeccable's document reference and installed documenter instructions.

Inspected the six supplied captures in .impeccable/review/: lens-pair.jpg, lens-mobile.jpg, lens-320-light.jpg, lens-index-fixed.jpg, lens-backups-fixed.jpg, and lens-backups-mobile-fixed.jpg. They show the desktop pair, mobile disputed relationships, narrow light layout, corrected subset counts, and desktop/mobile backup rows.

The latest reviewer verdict scores both reported fixes resolved: anchor targets clear the header and filtered counts describe the visible subset. Its ship disposition applies to those two fixes only. Source inspection agrees with the corrections; this documentation pass did not rerun the browser or claim a broader review verdict.

The supplied lens-detect.json contains 71 advisories and zero primary findings: 66 size, three color, and two radius advisories. Existing flow-diagram colors and 3px keyboard/pipeline radii are not fully enumerated in the shared token catalog; local text-size variations also remain advisory. These were neither repaired nor promoted into global rules. All 34 documented palette values still match the stylesheet. Shared design files were preserved byte-for-byte; only this surface brief changed.

## Task-flow refinement

The opening explains provider versus backbone and asks only for the current provider. Comparison appears after selection; changing the primary clears the previous comparison. A suggested-backups jump connects the result to the next action. Setup guidance appears after selection. The full index and sources remain available.
