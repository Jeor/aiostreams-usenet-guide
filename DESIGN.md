---
name: AIOStreams Usenet guide
description: A warm editorial field guide for reading, configuring, and comparing.
colors:
  paper: "#f7f6f0"
  surface: "#ffffff"
  ink: "#202c29"
  muted: "#5c6862"
  accent: "#245c46"
  soft: "#e5ede5"
  line: "#dce1d9"
  warning: "#7a5017"
  focus: "#a55325"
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
    textColor: "{colors.surface}"
    rounded: "{rounded.button}"
    padding: "11px 18px"
  button-primary-hover:
    backgroundColor: "#194b37"
    textColor: "{colors.surface}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.accent}"
    rounded: "{rounded.button}"
    padding: "11px 18px"
  button-secondary-hover:
    backgroundColor: "{colors.soft}"
  input-number:
    backgroundColor: "{colors.surface}"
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
    backgroundColor: "#edeedf"
    rounded: "{rounded.note}"
    padding: "22px 25px"
  interactive-tool:
    backgroundColor: "#fcfcf7"
    rounded: "{rounded.tool}"
    padding: "25px"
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

The guide is a quiet reading environment built from warm paper, forest-green accents, and generous editorial spacing. Newsreader headings lend the pages a book-like character, while neutral system text keeps technical explanations and controls clear.

Read mode governs the system. Chapter navigation and contextual links support a continuous reading column; the small tuning tools belong within that column. Flat, softly bounded surfaces distinguish explanations and controls without turning the guide into a dashboard.

**Key Characteristics:**

- Warm paper and forest-green navigation accents.
- Serif display typography with neutral sans-serif reading text.
- A persistent chapter rail and contextual table of contents on wide screens.
- Restrained, useful diagrams and small tools embedded in semantic static pages.
- Visible keyboard focus, reduced-motion support, and a dedicated print layout.

Documented from `public/assets/styles.css`, `scripts/build.mjs`, and `public/assets/app.mjs`. Frontmatter records implemented values; prose explains their use. The sidecar adds component examples and metadata. Its generated tonal ramps are inspection aids, not additional production color tokens.

## Colors

The palette combines a warm neutral page with low-saturation green surfaces and dark, readable text.

### Primary

- **Forest Green** (`accent`): links, primary actions, current chapters, checked controls, and numeric tool emphasis.
- **Pale Sage** (`soft`): the current chapter background, worksheets, step markers, and secondary-action hover.

### Secondary

- **Ochre Caution** (`warning`): the drawback heading in paired tradeoffs.
- **Burnt Clay Focus** (`focus`): a dedicated keyboard-focus outline, independent of selection and hover.

### Neutral

- **Warm Paper** (`paper`): the page, sticky header, and search-dialog background.
- **White Surface** (`surface`): field interiors and text on forest-green buttons.
- **Deep Green Ink** (`ink`): reading text and structural headings.
- **Quiet Sage Ink** (`muted`): supporting descriptions, metadata, and inactive navigation.
- **Pale Sage Rule** (`line`): table boundaries, chapter separators, and other thin dividers.

The explanatory flow uses a darker forest panel with light text. Note, table, and tool containers use closely related pale fills already present in the stylesheet; they do not introduce separate accent families.

**The Meaningful Accent Rule.** Use green to identify a link, selected destination, action, or explanatory emphasis. Preserve a visible outline for keyboard focus instead of relying on color alone.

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

The desktop shell is a centered grid with a maximum width of 1480px, horizontal padding of 38px, and columns of 238px, `minmax(0, 810px)`, and 200px. The left column is the chapter rail; the right column is the current page's table of contents. The header, rail, and table of contents are sticky, with independent overflow available for long side navigation.

At widths of at least 1600px, the reading-column allowance becomes 850px and column gaps become 60px. At 1250px and below, the contextual table of contents disappears and the shell becomes two columns. At 900px and below, the shell becomes a single reading column, the header becomes shorter, and JavaScript supplies a chapter-menu toggle. Without JavaScript, the chapter links remain visible above the article. At 540px and below, chapter links stack, the explanatory flow becomes vertical, page padding reduces to 22px, and controls use their compact variants.

Spacing is contextual rather than a rigid mathematical scale. The frontmatter captures recurring values for compact elements, paragraph rhythm, actions, and section separation. Paragraphs retain breathing room; dense settings and tables use more compact internal spacing. Tables scroll inside their own bounded containers.

The print stylesheet removes site navigation, tool-only controls, pagination, and footer, then expands the article to the available width. Before printing, JavaScript opens native disclosures and restores their previous states afterward. Print rules keep text and diagram labels dark on a light background.

## Elevation & Depth

Reading surfaces are flat. Tonal fills, thin borders, and spacing define hierarchy; notes and tools have no card shadows. The modal search dialog is the sole elevated surface, with an ambient shadow (`0 20px 70px #172c222b`) and a dark translucent backdrop (`#14231dd0`) that separates it from the underlying page.

**The Quiet Surface Rule.** Keep ordinary reading content and embedded tools flat. Reserve the existing shadow and backdrop treatment for modal search.

## Shapes

Corners are gently curved, with the frontmatter's radius roles progressing from inline code and small controls to notes, tools, and large panels. Borders are thin and low contrast; typographic hierarchy does most of the organizing. Circular markers identify ordered steps and the explanatory flow. Sequence numbers belong to ordered chapters and steps, not decorative statistics.

## Components

### Buttons

Compact actions use the documented primary and secondary variants. Primary buttons have white text on forest green; secondary buttons have green text, a transparent fill, and a thin sage outline. Hover deepens the primary fill or adds the pale sage secondary fill. Keyboard-focusable controls use a visible three-pixel burnt-clay outline with a four-pixel offset; number and search fields use a two-pixel offset. Disabled buttons reduce opacity and use the default cursor.

### Cards / Containers

Notes provide a soft explanatory pause with a pale olive fill and no shadow. Interactive tools use a near-white fill, a sage border, and a larger corner radius. Tables have a light fill, thin dividers, and a subtly tinted header row. The worksheet uses pale sage. These containers remain part of the reading flow rather than becoming a grid of equal cards.

### Inputs / Fields

Number and search fields use white interiors, sage outlines, and gently curved corners. Number inputs use tabular figures. The connection budget shows validation in dark red text with an explanation. Labels remain visible; outputs and status messages are textual as well as visual. The pipeline depth control uses a native range input and a compact lane diagram.

### Navigation

Chapter links pair a small tabular sequence number with a label. Default labels are muted; hover lightly tints the row, and the current page uses pale sage, forest-green text, heavier type, and `aria-current="page"`. The contextual table of contents uses simple text links beside a thin vertical rule. Previous and next chapter links sit below the article.

The mobile menu is a native button with `aria-controls`, `aria-expanded`, and an updated accessible label. Escape closes it and returns focus to the button. A skip link exposes the main content to keyboard users. Search is available through a labeled button or the slash shortcut and uses a native modal dialog with an accessible title and close control.

### Setting Disclosures

Native details and summary elements present a setting label, group, and monospace default before expansion. The open state adds a pale background and more internal padding. The body separates meaning, a starting point, tradeoff, and configuration key. The plus/minus marker supplements the native disclosure semantics.

### Explanatory Flow

The forest panel uses compact numbered stages, concise labels, and directional arrows. A provider branch has its own divider and explanatory line. On small screens the flow becomes vertical while retaining the same reading sequence. The diagram explains the system; it is not decorative imagery.

### Motion and Progressive Enhancement

The guide uses smooth in-page scrolling and a small route-link arrow shift (5px over 0.18 seconds, ease-out). It has no entrance animations. Reduced-motion preferences disable transitions and animations and restore automatic scrolling. All guide prose and native disclosures are available without JavaScript; search, setting filtering, connection calculations, pipeline visualization, and browser-local checklist persistence enhance the static pages.

## Do's and Don'ts

### Do:

- **Do** preserve the warm paper, forest-green accents, and serif/sans-serif reading hierarchy.
- **Do** keep prose within the established reading measure and let long tables scroll within their containers.
- **Do** use semantic headings, labeled native controls, visible keyboard focus, and text alongside status colors.
- **Do** retain the single-column mobile reading flow, reduced-motion behavior, and print treatment.
- **Do** keep explanatory diagrams and small tools connected to the surrounding guide text.

### Don't:

- **Don't** add shadows to ordinary notes, tables, worksheets, or tools.
- **Don't** introduce scroll-triggered entrances or make guide text depend on JavaScript.
- **Don't** use sequence numbers as decorative metrics.
- **Don't** replace practical diagrams with stock imagery, promotional claims, or affiliate decoration.
