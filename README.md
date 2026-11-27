# AIOStreams Usenet guide

[Read the guide](https://jeor.github.io/aiostreams-usenet-guide/)

An independent walkthrough for setting up and tuning Usenet in AIOStreams. It covers providers, indexers, connection budgets, NNTP pipelining, engine settings, damage handling, and repeatable playback tests.

Eight chapters include 34 searchable engine settings, a browser-local connection-budget calculator, a pipeline illustration, a persistent setup checklist, and a downloadable benchmark worksheet. The site starts in dark mode; a theme switch saves an explicit light or dark preference. Grouped chapter navigation, mobile section links, and setting deep links support both sequential reading and quick lookups. Core guide content works without JavaScript. No analytics, account credentials, or affiliate links.

The [provider and backbone map](https://jeor.github.io/aiostreams-usenet-guide/provider-map.html) adds a separate reference with 65 providers, 12 network labels, filtering, individual evidence links, and a two-provider comparison. Provider statements, community mappings, plan-dependent extras, and disagreements remain distinct. Network labels are not a count of independent archives. See [the data review](PROVIDER-DATA.md) for provenance and limits.

## Run locally

Requires Node.js 22 or newer. No third-party build dependencies.

```sh
npm test
npm run build
npm run check
npm run dev
```

Open http://127.0.0.1:4173. GitHub Actions builds and deploys `dist/` to GitHub Pages on pushes to `main`; pull requests run validation without deploying. Pages must use **GitHub Actions** as its publishing source.

## Edit the guide

- `src/content.mjs`: chapters and source links.
- `src/settings.mjs`: defaults, explanations, and setting tradeoffs.
- `src/providers.mjs`: reviewed provider/network relationships and source registry.
- `src/provider-page.mjs`: static map, directory, and research notes.
- `src/provider-logic.mjs`: filtering and cautious overlap comparison.
- `public/assets/provider-map.mjs`: map controls and comparison rendering.
- `public/assets/styles.css`: responsive layout and print styles.
- `public/assets/app.mjs`: search, checklist, and interactive tools.
- `public/assets/theme.js`: saved theme selection before the first paint.
- `src/math.mjs`: connection-budget and request-slot calculations.
- `scripts/build.mjs`: static page generation and search index.

Run the build and checks after editing. All page and asset links are relative so the site works under the GitHub Pages repository path.

## Research and editorial notes

Researched November 27, 2026. Defaults were checked against [AIOStreams v2.38.1's Usenet schema](https://github.com/Viren070/AIOStreams/blob/v2.38.1/packages/core/src/config/schema/usenet.ts). The schema matched upstream commit `89f03f6f1e6696dcee032e47c06ca5211249e776`. Exact provider fields and engine-budget calculations were checked against source. Official AIOStreams, SABnzbd, NZBGet, provider support, and original benchmark repositories are linked beside the relevant guidance and on the resources page.

The suggested test points are editorial examples, not measured performance results. The calculator computes remaining account allowance, not an optimal connection count or speed. Recheck defaults after AIOStreams releases. The guide does not perform NNTP tests itself.

See [the accuracy review](ACCURACY.md) for the follow-up findings, corrections, and review limits.

Writing follows [blader/humanizer](https://github.com/blader/humanizer). The prior discussion supplied research leads; claims were checked against primary sources. No personal account data or chat transcript is published.

The original guide and site code are MIT licensed. The bundled Newsreader font is distributed under its [SIL Open Font License](public/assets/OFL-Newsreader.txt). Linked projects and their trademarks belong to their maintainers. This is not an official AIOStreams publication.
