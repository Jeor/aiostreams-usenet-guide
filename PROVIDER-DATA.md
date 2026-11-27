# Provider relationship review

Reviewed November 27, 2026. This snapshot has **65 provider entries and 12 network labels**. It is not a claim that there are 12 independent archives, nor a complete directory of currently purchasable services.

The starting inventory and brand/network associations came from the rendered [Usenet World table](https://usenet.rexum.space/tree). We inspected its Table view, normalized aliases, and added evidence and qualifications. This is an original interface and explanatory text; the reference map's image and layout are not redistributed.

## Evidence model

Each provider connection has a role, evidence label, explanation, and source IDs. Sources have a URL, type, review date, and scope note. The full data lives in `src/providers.mjs` and is published as `assets/providers-data.json`.

- **Provider stated:** an operator/provider directly describes the relationship. It is a disclosure, not an independent infrastructure audit.
- **Community mapped:** a published map lists the relationship, but this review did not establish direct confirmation. Matching community maps are not assumed to be independent evidence.
- **Sources differ:** current descriptions or map assignments disagree. Alternatives remain visible and are excluded from established-main-network overlap calculations.
- **Plan-dependent extra:** a separate account or endpoint associated with selected plans. Presence in the map does not imply inclusion or activation in every plan.

The comparator counts only non-disputed main connections as shared main access. It reports bundle/alternative matches separately, warns about disputed entries, and distinguishes the broader Omicron family from exact network matches. It does not declare that any two providers are fully independent.

## Direct evidence and conflicts

| Relationship | Evidence used | Treatment |
| --- | --- | --- |
| Frugal, Blocknews, UsenetNow → Netnews | [Netnews retail channels](https://www.netnews.com/) names all three. | Provider stated. A Blocknews extra does not add a third backbone to Frugal. |
| XS News → Abavia | [XS News privacy policy](https://www.xsnews.com/privacy.html) identifies its Usenet hosting/database supplier. | Provider stated. |
| Usenet.Farm → Its Hosted | [Provider website](https://usenet.farm/) describes storage and names Its Hosted. | Normalized as one label. |
| ViperNews → Uzo Reto | [Provider website](https://www.vipernews.com/) describes its platform and links its operator contacts to Uzo Reto. | Normalized as one label, consistent with the map. |
| UsenetExpress and Giganews operate networks | [UsenetExpress](https://www.usenetexpress.com/) and [Giganews](https://giganews.com/) describe their own server farms. | Provider stated; marketing performance claims are not adopted. |
| NewsDemon's main service | [Current About page](https://www.newsdemon.com/about) describes its own backbone; Usenet World and [nntp.dev](https://nntp.dev/en/servers/) still classify it under UsenetExpress. [December 2020 announcement](https://www.newsdemon.com/blog/new-horizons-at-newsdemon/) documents a migration and planned spools. | Sources differ. The historical announcement does not prove the current upstream route. |
| NewsgroupDirect's main service | [Current FAQ](https://newsgroupdirect.com/faq) describes its own backbone; community maps use UsenetExpress. | Sources differ. Two alternative labels do not mean two included services. |
| NGD bundles | Its FAQ names Supernews, ViperNews and Usenet.Farm in selected multi-backbone products. | Bundle scope is provider stated. Supernews → Giganews remains community mapped. |
| UsenetPrime extra | [Current plans](https://usenetprime.com/) list separate XS News blocks; XS News directly names Abavia. | Provider-stated bundle. Main UE mapping remains community mapped. |
| Frugal bonus | [Frugal FAQ](https://frugalusenet.com/faq-support/) confirms a separate bonus endpoint/allowance, but not its upstream; Usenet World says Abavia. | Community-mapped, plan-dependent. |
| UsenetNews extras | [Provider plans](https://usenetnews.net/) and [server list](https://usenetnews.net/servers.html) confirm selectable servers; the map supplies their network names. | Community-mapped network connections with plan qualifications. Distinct from Usenet-News. |
| Newshosting → Base IP | Usenet World lists the relationship. A universal current entitlement was not established. | Community-mapped, plan-dependent; no promise every subscription includes TweakNews. |
| PureUsenet / UsenetBucket | Usenet World uses Omicron; nntp.dev uses Base IP. | Both alternatives shown, marked Sources differ. |
| Omicron / Eweka / Base IP family | [Usenet World explanation](https://usenet.rexum.space/docs/deal-selection/backbones), dated October 14, 2025. | Broader family shown separately from network labels; not proof of identical coverage. |

Other inventory entries retain their explicitly community-mapped status. No provider-confirmed claim is inferred solely from the provider having a reachable homepage. The referenced Reddit beginner thread was behind a verification challenge; it supplied no verified map data.

## Scope and maintenance

The connection view highlights one provider or pair. The full inventory remains in a searchable backbone index and expandable evidence section. Provider deep links open their containing disclosures, including links from site search.

### Backup block shortlist

Four operator pages confirmed block plans on November 27, 2026: [Blocknews FAQ](https://blocknews.net/faqs/), [Usenet.Farm](https://usenet.farm/), [UsenetExpress](https://www.usenetexpress.com/), and [ViperNews](https://www.vipernews.com/). Only Blocknews and ViperNews are described as non-expiring, matching their published terms. No price, retention, or measured completion ranking is maintained. Records live in `src/backup-plans.mjs`, published as `assets/backup-plans.json`.

Suggestions exclude the selected provider itself and candidates sharing any mapped network or broader family, including bundled access and disputed alternatives. Candidates must have provider-stated main access without disputed links. Results are alphabetical; two appear initially and additional options expand. Disputed primary mappings retain a warning. This intentionally cautious shortlist can omit useful providers and does not prove independent storage or better completion. Readers should confirm their included accounts and current terms, then test with a trial or small block.

No account was purchased, provider contacted, NNTP inventory tested, or private infrastructure inspected. No upstream is inferred solely from IP registration. Prices, retention counts, connection allowances, active-sales status across the full directory, and legal-policy rankings are not maintained here. The limited block-plan check above is separate from the full relationship inventory.

When updating: record the exact source and review date, distinguish base access from the selected plan's extras, preserve unresolved conflicts, and check aliases. Keep historical announcements dated. Run `npm test`, `npm run build`, and `npm run check`; then verify lookup, backup exclusions, backbone search, provider deep links, and comparison on desktop and mobile.
