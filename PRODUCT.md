# AIOStreams Usenet guide

A public, independent guide for people setting up and tuning Usenet playback in AIOStreams. The reader may be new to providers and indexers, or may run AIOStreams on Unraid and want better startup and seeking.

The user requested an easy-to-read walkthrough of settings, outside resources for connection counts and NNTP pipelining, pros and cons, a new repository under Jeor, and a polished GitHub Pages site. Writing follows blader/humanizer.

Success means a reader can choose a playback path, configure the built-in engine, connect an indexer, understand the settings that affect playback, and run a repeatable comparison on their own machine. Defaults and suggestions must be distinguishable. Benchmark results are scoped to their test setup.

The site is static and public. It takes no account credentials. All guide text is available without JavaScript; browser-local tools add search, a connection budget calculator, a pipeline explanation, and a checklist. No analytics or affiliate links.

The follow-up request calls for an accuracy review, dark mode by default, and clearer navigation. Preserve the editorial typography while using a dark forest palette, an optional saved light theme, grouped chapters, visible mobile navigation at any scroll position, section jumps, and searchable links to individual settings.

The provider map is a separate reference page within the same guide. Its connection view starts with a provider lookup and optional comparison. A compact backbone index and expandable evidence retain all 65 providers and 12 network labels without overwhelming the setup walkthrough. It distinguishes ownership, network access, bundles, and alternative classifications, and does not imply that labels prove independent archives. The existing eight-chapter walkthrough keeps its numbering.

Backup suggestions use a small, sourced block-plan shortlist, exclude mapped network/family overlap (including bundles and disputed alternatives), and explain uncertainty. They are network-based candidates, not performance or price rankings. Link the choice back to AIOStreams backup settings.

The connections chapter includes small-server CPU and cooling guidance: conservative starting counts, a measured test ladder, whole-host and per-core monitoring, and optional Raspberry Pi commands. Suggested values are editorial experiments, never per-model benchmarks or guaranteed safe limits. Keep advanced monitoring details optional.

Research baseline: AIOStreams v2.38.1, checked November 27, 2026. Its Usenet schema matches upstream commit 89f03f6f1e6696dcee032e47c06ca5211249e776. Current official docs and original benchmark repositories supplement source verification.

Use GitHub Pages rather than the Sites hosting service because the user explicitly selected GitHub Pages. Reuse the empty current Git checkout.
