---
name: AIOStreams Usenet guide
description: A dark forest editorial field guide with an optional saved light theme.
colors:
  paper: "#141d19"
  surface: "#1b2721"
  ink: "#ebece3"
  muted: "#acb9b0"
  accent: "#9bceaa"
  soft: "#263c2f"
  line: "#36483e"
  warning: "#e0bb7b"
  focus: "#f0bd82"
  strong-line: "#648271"
  hover: "#bce4c5"
  button-ink: "#102219"
  button-hover: "#b3dfbf"
  code: "#26362d"
  note: "#242f25"
  error: "#ffb5a5"
  selection: "#365740"
  light-paper: "#f7f6f0"
  light-surface: "#fff"
  light-ink: "#202c29"
  light-muted: "#5c6862"
  light-accent: "#245c46"
  light-soft: "#e5ede5"
  light-line: "#dce1d9"
  light-warning: "#7a5017"
  light-focus: "#a55325"
  light-strong-line: "#8b9b8b"
  light-hover: "#143f2d"
  light-button-ink: "#fff"
  light-button-hover: "#194b37"
  light-code: "#e9ece4"
  light-note: "#edeedf"
  light-error: "#8d352a"
  light-selection: "#c8ddc9"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(40px, 4.3vw, 60px)"
    fontWeight: 450
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  display-home:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(44px, 4.6vw, 66px)"
    fontWeight: 450
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "34px"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  body:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.7
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  code: "4px"
  control: "6px"
  button: "7px"
  search: "8px"
  note: "9px"
  tool: "12px"
  panel: "14px"
spacing:
  compact: "8px"
  small: "12px"
  control-gap: "16px"
  paragraph: "20px"
  action-gap: "24px"
  lead-end: "32px"
  column-gap: "52px"
  section-start: "56px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.button-ink}"
    rounded: "{rounded.button}"
    padding: "11px 18px"
  button-primary-hover:
    backgroundColor: "{colors.button-hover}"
    textColor: "{colors.button-ink}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.accent}"
    rounded: "{rounded.button}"
    padding: "11px 18px"
  button-secondary-hover:
    backgroundColor: "{colors.soft}"
  input-number:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 12px"
  chapter-navigation:
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    padding: "10px"
  chapter-navigation-current:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.accent}"
  note:
    backgroundColor: "{colors.note}"
    rounded: "{rounded.note}"
    padding: "22px 25px"
  interactive-tool:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.tool}"
    padding: "25px"
  theme-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px"
  theme-toggle-hover:
    backgroundColor: "{colors.soft}"
  section-navigation:
    textColor: "{colors.accent}"
  search-dialog:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "26px"
    width: "min(650px, calc(100vw - 32px))"
---

# Design System: AIOStreams Usenet guide

## Overview

**Creative North Star: "The Editorial Field Guide"**

The guide is a quiet reading environment built from dark forest surfaces, pale sage accents, and generous editorial spacing. Newsreader headings retain the book-like character, while neutral system text keeps technical explanations and controls clear. An optional light theme restores warm paper and dark forest-green accents without changing the composition.

Read mode governs the system. Grouped chapter navigation and contextual section links support a continuous reading column; the small tuning tools belong within that column. Flat, softly bounded surfaces distinguish explanations and controls without turning the guide into a dashboard.

**Key Characteristics:**

- Dark forest by default, with an optional browser-saved warm-paper theme.
- Serif display typography with neutral sans-serif reading text.
- Grouped chapters, persistent mobile access, and section navigation at every layout width.
- Searchable individual settings with visible, shareable deep links.
- Restrained diagrams, visible keyboard focus, reduced-motion support, and a light print layout.

Documented from `public/assets/styles.css`, `public/assets/theme.js`, `public/assets/app.mjs`, and `scripts/build.mjs`. Checked against the supplied desktop, light-theme, mobile, menu, setting, 320px, and tablet screenshots in `.impeccable/review/`. Frontmatter records implemented values; prose explains their use. Unprefixed color tokens are the default dark palette; `light-` tokens map to the same CSS properties under `data-theme="light"`. Generated sidecar tonal ramps are inspection aids, not additional production tokens.

## Colors

The default palette pairs deep forest surfaces with warm off-white text and pale sage actions. Both themes use the same semantic roles.

### Primary

- **Pale Sage Accent** (`accent`): links, primary actions, current chapters, checked controls, and numeric tool emphasis.
- **Forest Tint** (`soft`): current and hovered chapter rows, expanded settings, worksheets, table headings, and secondary-action hover.
- **Light Sage Hover** (`hover`, `button-hover`): brighter link and primary-action hover states.
- **Deep Forest Button Ink** (`button-ink`): text and icons on the pale accent fill. Keep this separate from ordinary surface color.

### Secondary

- **Warm Sand Caution** (`warning`): the drawback heading in paired tradeoffs.
- **Apricot Focus** (`focus`): the visible keyboard-focus outline, independent of selection and hover.
- **Soft Coral Error** (`error`): connection-budget validation, paired with explanatory text.

### Neutral

- **Deep Forest Canvas** (`paper`): the page, sticky header, fields, search dialog, and mobile chapter menu.
- **Raised Forest Surface** (`surface`): table and tool interiors; a tonal step, not a shadow.
- **Warm Off-White Ink** (`ink`): prose and structural headings.
- **Quiet Sage Text** (`muted`): supporting descriptions, metadata, and inactive navigation.
- **Forest Rule** (`line`): quiet table boundaries and chapter separators.
- **Sage Control Rule** (`strong-line`): field and tool borders, secondary-action outlines, and pipeline lanes.
- **Code Forest** (`code`): inline technical notation.
- **Olive Forest Note** (`note`): explanatory note fills.
- **Selected Forest** (`selection`): selected text background.

### Light Theme

Every `light-` frontmatter color is the matching override from the stylesheet. Warm paper and white container surfaces pair with deep green text, forest-green actions, pale sage selection, ochre caution, burnt-clay focus, and dark-red errors. The explanatory flow retains its forest panel and light labels in both themes.

Dark is the initial HTML and CSS state, independent of the operating-system preference. A small pre-paint script restores an explicitly saved light choice. The sun/moon control names its next action, updates the browser theme color, and saves the choice under `aiostreams-guide-theme` when storage is available. If saving fails, the selected theme still works for the current page. Printing always selects the light palette.

**The Meaningful Accent Rule.** Use green to identify a link, selected destination, action, or explanatory emphasis. Preserve a visible outline for keyboard focus instead of relying on color alone.

**The Paired Theme Rule.** Change semantic color roles together. Preserve the reading hierarchy, control boundaries, and focus visibility in both palettes.

## Typography

**Display Font:** Newsreader, with Georgia and generic serif fallbacks. The variable font is served locally with `font-display: swap`.

**Body Font:** The system sans-serif stack in the frontmatter.

**Label/Mono Font:** The system monospace stack for configuration keys, defaults, and numeric tool output. Ordinary labels remain sans-serif.

**Character:** The serif gives chapters and section headings an editorial voice; the sans-serif carries dense explanations and practical controls. Headings use balanced wrapping and restrained negative tracking.

### Hierarchy

- **Display:** `display` is the chapter title; `display-home` is the larger opening-page variant.
- **Headline:** `headline` marks second-level sections and is the main recurring reading landmark.
- **Title:** `title` marks third-level topics. Tool titles use a slightly smaller sans-serif treatment.
- **Body:** `body` governs prose, with paragraph and list measures capped at 72ch. Introductory leads are slightly larger (18px), muted, and capped at 64ch.
- **Label:** `label` describes the chapter-rail title; smaller metadata is used where the reading hierarchy needs it.
- **Mono:** `mono` describes inline code. Defaults and dense setting keys use smaller contextual variants.

At the narrowest breakpoint, body text becomes 16px, chapter titles become 43px with a 1.05 line height, section headings become 29px, and third-level headings become 19px.

**The Reading Voice Rule.** Keep serif type for chapter titles, section headings, and the calculator result. Use sans-serif for controls and explanations, and monospace only where the content benefits from technical notation.

## Layout

The desktop shell is a centered grid with a maximum width of 1480px, horizontal padding of 38px, and columns of 238px, `minmax(0, 810px)`, and 200px. The left column is the grouped chapter rail; the right column is the current page's table of contents. The header, rail, and table of contents are sticky, with independent overflow available for long side navigation.

At widths of at least 1600px, the reading-column allowance becomes 850px and column gaps become 60px. At 1250px and below, the shell becomes two columns and a native “On this page” disclosure below the lead replaces the right-hand table of contents. At 900px and below, the shell becomes one reading column with a shorter header. The JavaScript chapter menu is fixed directly below that header (68px from the top), spans the viewport, and scrolls independently within the remaining dynamic viewport height. It stays reachable after scrolling through the article. Without JavaScript, the grouped chapter links remain visible above the article.

At 540px and below, the brand subtitle and separator disappear to preserve room for search, theme, and menu controls. The explanatory flow becomes vertical, page padding reduces to 22px, and controls use their existing compact variants. Chapter and section links have a minimum height of 44px; setting permalinks receive the same minimum height at this breakpoint.

Spacing is contextual rather than a rigid mathematical scale. Existing typography, reading measures, and the frontmatter spacing roles remain unchanged. Paragraphs retain breathing room; dense settings and tables use more compact internal spacing. Tables scroll inside their own bounded containers.

The print stylesheet forces the light palette, removes site and section navigation, tool-only controls, pagination, and footer, then expands the article to the available width. Before printing, JavaScript opens native disclosures and restores their previous states afterward. Print rules keep text and diagram labels dark on a light background.

## Elevation & Depth

Reading surfaces are flat. Tonal fills, thin borders, and spacing define hierarchy; notes and tools have no card shadows. Search uses an ambient shadow (`0 20px 70px #172c222b`) and a dark translucent backdrop (`#14231dd0`). The fixed mobile chapter menu has a lower-edge shadow (`0 16px 25px #0005`) to distinguish the overlay from the scrolled article beneath it.

**The Quiet Surface Rule.** Keep ordinary reading content and embedded tools flat. Reserve shadows for modal search and the fixed mobile chapter menu.

## Shapes

Corners are gently curved, with the frontmatter's radius roles progressing from inline code and small controls to notes, tools, and large panels. Borders are thin and low contrast; typographic hierarchy does most of the organizing. Circular markers identify ordered steps and the explanatory flow. Sequence numbers belong to ordered chapters and steps, not decorative statistics.

## Components

### Buttons

Compact actions retain their existing sizes and radii. Primary buttons use the accent fill with dedicated button ink; hover uses the button-hover token. Secondary buttons use accent text, a transparent fill, and the stronger control outline; hover adds the soft fill. Keyboard-focusable controls use a visible three-pixel focus outline with a four-pixel offset; number and search fields use a two-pixel offset. Disabled buttons reduce opacity and use the default cursor.

### Cards / Containers

Notes use the semantic note fill without a shadow. Interactive tools use the surface fill, a stronger control border, and the established larger corner radius. Tables use the surface fill, thin dividers, and soft-tinted headings. Worksheets use the soft fill. These containers remain part of the reading flow rather than becoming a grid of equal cards.

### Inputs / Fields

Number and search fields use the page fill, stronger control outlines, and gently curved corners. Number inputs use tabular figures. The connection budget shows validation with the error color and an explanation. Labels remain visible; outputs and status messages are textual as well as visual. The pipeline depth control uses a native range input and a compact lane diagram.

### Navigation

The chapter rail has three labeled groups: “Set up,” “Playback & tuning,” and “Help & reference.” Small uppercase group labels use restrained tracking. Chapter links retain their tabular sequence number. Default labels are muted; hover adds the soft fill, and the current page combines that fill with accent text, heavier type, and `aria-current="page"`. The wide-screen table of contents uses text links beside a thin vertical rule. Previous and next chapter links remain below the article.

The mobile chapter menu opens from a native button with `aria-controls`, `aria-expanded`, and an updated accessible label. Opening it focuses the current chapter. Selecting a link, moving focus outside, clicking outside, opening search, or returning to desktop width closes it. Escape closes it and returns focus to the menu button. It is a fixed navigation overlay, not a modal dialog.

The responsive “On this page” control uses native details and summary elements and contains the same section links as the desktop table of contents. Selecting a section closes the disclosure when JavaScript is available. Targeted section headings use the accent color. A skip link continues to expose the main content to keyboard users.

Search remains a native modal dialog opened by a labeled button or the slash shortcut. Results include individual engine settings as well as chapter sections, with chapter/group context beneath each title.

### Theme Toggle

The compact header control uses a sun icon while the dark theme is active and a moon icon while the light theme is active. Its accessible name and title describe the switch it will perform. The transparent resting state, soft hover fill, and standard focus outline keep it consistent with nearby navigation controls. The preference affects colors, not page structure or type.

### Setting Disclosures

Native details and summary elements present a setting label, group, and monospace default before expansion. The open state uses the soft fill and more internal padding. The body separates meaning, a starting point, tradeoff, configuration key, and “Link to this setting.” The plus/minus marker supplements native disclosure semantics.

Each setting has a stable fragment derived from its configuration key. A searched or shared setting link clears a conflicting filter, reveals and opens the matching disclosure, scrolls it below the sticky header, and focuses its summary. The targeted setting also receives a one-pixel accent border on the left. This behavior runs on initial navigation, a same-page hash change, and selecting a search result for the current fragment; guide content remains available through native disclosures without JavaScript.

### Explanatory Flow

The forest panel uses compact numbered stages, concise labels, and directional arrows. A provider branch has its own divider and explanatory line. On small screens the flow becomes vertical while retaining the same reading sequence. The diagram explains the system; it is not decorative imagery.

### Motion and Progressive Enhancement

The guide retains smooth in-page scrolling and the small route-link arrow shift (5px over 0.18 seconds, ease-out). Revealing an individual setting scrolls instantly after opening it. There are no entrance animations. Reduced-motion preferences disable transitions and animations and restore automatic scrolling. All guide prose and native disclosures are available without JavaScript; theme choice, search, setting filtering and reveal, connection calculations, pipeline visualization, and browser-local checklist persistence enhance the static pages.

## Do's and Don'ts

### Do:

- **Do** preserve the dark default, optional saved light theme, and serif/sans-serif reading hierarchy.
- **Do** keep prose within the established reading measure and let long tables scroll within their containers.
- **Do** use semantic headings, labeled native controls, visible keyboard focus, and text alongside status colors.
- **Do** retain grouped chapters, persistent mobile menu access, section jumps, and setting deep links.
- **Do** retain the single-column mobile reading flow, reduced-motion behavior, and light print treatment.
- **Do** keep explanatory diagrams and small tools connected to the surrounding guide text.

### Don't:

- **Don't** add shadows to ordinary notes, tables, worksheets, or tools.
- **Don't** introduce scroll-triggered entrances or make guide text depend on JavaScript.
- **Don't** use sequence numbers as decorative metrics.
- **Don't** replace practical diagrams with stock imagery, promotional claims, or affiliate decoration.
