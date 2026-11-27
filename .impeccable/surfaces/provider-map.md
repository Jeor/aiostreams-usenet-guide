# Provider & backbone map

This is a surface brief for `provider-map.html`, an ordinary extension of the established design system. `DESIGN.md` and `.impeccable/design.json` remain authoritative and unchanged. The details below apply to this reference page; they do not add global tokens or change the guide's visual identity.

## Purpose and mode

Read is the primary mode: find a provider, follow its reported network relationships, and inspect the source and reviewed date. Small Operate controls support searching, filtering, and comparing two providers within the reading flow.

The reviewed snapshot contains 65 providers and 12 network labels. A network label is not a verified count of independent archives. Ownership, main access, plan-dependent extras, and alternative classifications remain distinct. Disagreements stay visible instead of being resolved through presentation alone.

The page is the ninth site page, reached under “Help & reference” with a reference arrow. It does not become chapter 9 or change the existing eight chapter numbers. Its header metadata says “Provider reference,” and its lower navigation returns to provider setup and connection tuning.

## Structure and visual inheritance

The page retains the dark forest default, optional saved light theme, Newsreader display headings, system sans-serif reading text, chapter rail, header controls, responsive section navigation, and flat bordered containers. It uses the existing semantic color variables throughout its added styles.

The reading sequence is:

1. Scope, reviewed date, and a direct comparison link.
2. Filter controls, relationship legend, and network-to-provider branches.
3. Provider notes and source evidence.
4. A two-provider comparison.
5. Definitions, limits of the review, sources, and corrections.

Each network row pairs a label and an “About this label” disclosure with wrapping provider links. A thin connector and vertical rule express the branch. Provider links are ordinary anchors with a minimum height of 44px. A provider can appear on several branches; the legend distinguishes a plan extra from a disputed classification.

The map's network labels and comparison result use local serif variants (24px and 27px respectively). The filter panel uses a local 10px radius. These are page-specific treatments rather than new shared type or radius roles. The comparison container reuses the existing interactive-tool style.

## Filters and navigation

The controls combine a text query, network selection, and relationship selection. The relationship options are all relationships, provider-stated links, plan-dependent extras, and sources that differ. Filtering updates both the branch diagram and provider directory, hides empty network rows, and announces the number of matching providers in a status element.

“Clear filters” resets all three fields and focuses the query. An empty result shows an explanation and another reset control. No filtered subset is presented as a separate dataset.

Selecting a provider opens its evidence disclosure, scrolls it below the sticky header, and focuses its summary. A one-pixel accent rule marks the target. Filters remain in place when the target is already visible. A link to a hidden provider clears the conflicting filters before revealing it. Selecting the same provider fragment again also reveals it. Global guide search includes individual providers, and each entry has a shareable provider link.

## Evidence and comparison

Provider summaries show a name, network labels, and a text evidence status. Entries with mixed evidence use the more cautious summary status, while every relationship retains its own role, evidence, explanation, and source links. Status color supplements the label; it does not carry the distinction alone.

An open entry contains provider notes, separate relationship blocks, source links, the provider website, a permalink, and the reviewed date. This follows the guide's native disclosure pattern and keeps provenance beside the claim it supports.

The comparison uses two labeled native selects and a polite live result. It distinguishes an incomplete selection, the same provider selected twice, shared main access, a shared corporate family, different main labels, plan-dependent overlap, and conflicting classifications. Results link back to both evidence entries. They describe the reviewed relationships rather than promising archive independence, speed, completion, or a recommended plan.

## Responsive and accessible behavior

The existing global shell breakpoints remain intact. This page adds a local 600px breakpoint: network rows become one column, the horizontal connector disappears, filter and comparison fields stack, and evidence labels move below provider names. Network note controls and provider footer links receive 44px minimum heights at that width. The captured 320px layout keeps the controls and explanatory text within the reading column.

Map fields use the established control border in dark mode. In the light theme, their borders use the existing `--muted` token. This is a local field treatment; it does not redefine the shared palette or the borders of other tools.

The map inherits the existing keyboard-focus outline and reduced-motion behavior. Linked-provider reveal uses an immediate scroll followed by summary focus. Filtering and comparison are JavaScript enhancements: the static page includes all network branches, native network/provider disclosures, source links, and definitions. Comparison selects remain disabled without JavaScript, with a note directing readers to the source entries.

The print rules hide filtering and comparison controls, restore filtered-out branches and entries, and use the guide's light print palette. The shared before-print handler opens disclosures and restores their previous states afterward.

## Documentation check

Checked the finished surface against `PRODUCT.md`, `DESIGN.md`, `.impeccable/design.json`, the page template, map behavior, shared application behavior, stylesheet, and navigation builder. Both shared design files were preserved. The default and light palettes retain all 34 documented color values. No pre-existing palette-token drift was found in this comparison; this is a bounded extension check, not a new audit of unrelated surfaces.

The map-specific 600px breakpoint, local type sizes, local panel radius, provider links, and evidence/comparison states belong in this brief. Their absence from the shared sidecar is intentional for this extension and is not a reason to promote them into the global system.

Inspected the supplied captures in `.impeccable/review/`:

- `map-desktop.jpg`: inherited shell, reference navigation, title, and filters.
- `map-mobile.jpg`: single-column reading flow and section navigation.
- `map-320.jpg`: stacked controls and wrapped explanatory text.
- `map-filter.jpg`: narrowed branch list and provider count.
- `map-evidence.jpg`: source evidence in an open provider entry.
- `map-comparison.jpg`: comparison result and evidence links.
- `map-light.jpg`: light palette, branch rows, and visible field boundaries.
- `map-tablet.jpg`: retained chapter rail, wrapped nodes, and visible keyboard focus.
- `map-mobile-evidence.jpg`: stacked evidence blocks and explicit disputed classifications.

The final source also confirms the reported fixes: provider-anchor reveal preserves filters unless the target is hidden, and light-theme map fields use `--muted` borders. Screenshots substantiate the captured visual states; the source establishes these interaction details. No new browser run was performed for this documentation check.
