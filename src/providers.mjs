// Reviewed snapshot; edit relationships with supporting sources. No live scraping at runtime.
export const reviewed = "2026-11-27";
export const providerSources = {
  "rexum": {
    "title": "Usenet World: provider tree and table",
    "url": "https://usenet.rexum.space/tree",
    "kind": "Community map",
    "reviewed": "2026-11-27",
    "note": "Starting inventory. Table inspected in the browser; backbone labels normalized here. A map listing is not provider confirmation."
  },
  "rexumFamilies": {
    "title": "Usenet World: backbone groups",
    "url": "https://usenet.rexum.space/docs/deal-selection/backbones",
    "kind": "Community map",
    "reviewed": "2026-11-27",
    "note": "Explains the Omicron, Eweka and Base IP grouping. Page says updated October 14, 2025."
  },
  "nntp": {
    "title": "nntp.dev: providers by backend",
    "url": "https://nntp.dev/en/servers/",
    "kind": "Community map",
    "reviewed": "2026-11-27",
    "note": "Discloses public/community data. Used to identify differing assignments; not an independent infrastructure audit."
  },
  "netnews": {
    "title": "Netnews: retail channels",
    "url": "https://www.netnews.com/",
    "kind": "Operator disclosure",
    "reviewed": "2026-11-27",
    "note": "Names Frugal Usenet, UsenetNow and Blocknews as retail channels."
  },
  "xs": {
    "title": "XS News: Usenet hosting supplier",
    "url": "https://www.xsnews.com/privacy.html",
    "kind": "Provider disclosure",
    "reviewed": "2026-11-27",
    "note": "Identifies Abavia as its Usenet hosting/database supplier."
  },
  "farm": {
    "title": "Usenet.Farm: storage and operator",
    "url": "https://usenet.farm/",
    "kind": "Provider disclosure",
    "reviewed": "2026-11-27",
    "note": "Describes its storage policy and identifies Its Hosted in the footer."
  },
  "viper": {
    "title": "ViperNews: platform and operator links",
    "url": "https://www.vipernews.com/",
    "kind": "Provider disclosure",
    "reviewed": "2026-11-27",
    "note": "Describes its own platform and links its notice-and-takedown contact to Uzo Reto."
  },
  "ue": {
    "title": "UsenetExpress: its own server farms",
    "url": "https://www.usenetexpress.com/",
    "kind": "Provider disclosure",
    "reviewed": "2026-11-27",
    "note": "Says it operates its own farms; satellite farms share access to deep-retention storage."
  },
  "giga": {
    "title": "Giganews: its own server clusters",
    "url": "https://giganews.com/",
    "kind": "Provider disclosure",
    "reviewed": "2026-11-27",
    "note": "Describes operating its own clusters and network."
  },
  "nd": {
    "title": "NewsDemon: current infrastructure statement",
    "url": "https://www.newsdemon.com/about",
    "kind": "Provider disclosure",
    "reviewed": "2026-11-27",
    "note": "Currently states it operates its own backbone. This differs from the community maps."
  },
  "ndHistory": {
    "title": "NewsDemon: December 2020 migration",
    "url": "https://www.newsdemon.com/blog/new-horizons-at-newsdemon/",
    "kind": "Historical provider statement",
    "reviewed": "2026-11-27",
    "note": "Documents moving traffic to UsenetExpress in 2020 and plans for its own spools. Historical context, not proof of the present route."
  },
  "ngd": {
    "title": "NewsgroupDirect: backbone and bundle FAQ",
    "url": "https://newsgroupdirect.com/faq",
    "kind": "Provider disclosure",
    "reviewed": "2026-11-27",
    "note": "Claims its own backbone and lists plan-dependent Supernews, ViperNews and Usenet.Farm access."
  },
  "prime": {
    "title": "UsenetPrime: XS News bundles",
    "url": "https://usenetprime.com/",
    "kind": "Provider disclosure",
    "reviewed": "2026-11-27",
    "note": "Lists selected plans with a separate XS News block. Does not identify the main upstream on this page."
  },
  "frugal": {
    "title": "Frugal: main and bonus servers",
    "url": "https://frugalusenet.com/faq-support/",
    "kind": "Provider disclosure",
    "reviewed": "2026-11-27",
    "note": "Confirms a separate bonus server with its own allowance, but does not name that upstream. Abavia assignment is community-reported."
  },
  "un": {
    "title": "UsenetNews: multi-server plans",
    "url": "https://usenetnews.net/",
    "kind": "Provider disclosure",
    "reviewed": "2026-11-27",
    "note": "Confirms selectable servers and an All Access bundle. Network names come from the community map."
  },
  "unServers": {
    "title": "UsenetNews: server details",
    "url": "https://usenetnews.net/servers.html",
    "kind": "Provider disclosure",
    "reviewed": "2026-11-27",
    "note": "Lists Blue, Gold and Green endpoints. Does not name the underlying backbones."
  }
};
export const networks = [
  {
    "id": "omicron",
    "name": "Omicron / Highwinds",
    "aliases": [
      "Omicron",
      "Highwinds",
      "HW Media"
    ],
    "family": "Omicron family",
    "note": "Community label for the main Omicron / Highwinds network. Eweka and Base IP are shown separately below; common ownership alone does not establish identical article availability.",
    "sources": [
      "rexum",
      "rexumFamilies"
    ]
  },
  {
    "id": "eweka",
    "name": "Eweka",
    "aliases": [
      "Eweka Internet Services"
    ],
    "family": "Omicron family",
    "note": "Separate Eweka network label in the maps, within the broader Omicron family. Do not count this as unrelated corporate ownership.",
    "sources": [
      "rexum",
      "rexumFamilies"
    ]
  },
  {
    "id": "base-ip",
    "name": "Base IP / TweakNews",
    "aliases": [
      "Base IP",
      "Base IP BV"
    ],
    "family": "Omicron family",
    "note": "Maps use Base IP for TweakNews. Some disagree on other brands in this group; those alternatives are marked with a question mark.",
    "sources": [
      "rexum",
      "rexumFamilies",
      "nntp"
    ]
  },
  {
    "id": "usenetexpress",
    "name": "UsenetExpress",
    "aliases": [
      "Usenet Express",
      "UE"
    ],
    "family": null,
    "note": "UsenetExpress describes its own farms. NewsDemon and NewsgroupDirect have conflicting present-day classifications, explained in their entries.",
    "sources": [
      "ue",
      "rexum"
    ]
  },
  {
    "id": "newsdemon",
    "name": "NewsDemon infrastructure",
    "aliases": [],
    "family": null,
    "note": "Shown as a provider-stated network. Community maps still place NewsDemon under UsenetExpress; the current extent of sharing is unresolved here.",
    "sources": [
      "nd",
      "rexum",
      "ndHistory"
    ]
  },
  {
    "id": "newsgroupdirect",
    "name": "NewsgroupDirect infrastructure",
    "aliases": [
      "NGD"
    ],
    "family": null,
    "note": "Shown as a provider-stated network. Community maps associate its main service with UsenetExpress. These are alternative descriptions, not two included subscriptions.",
    "sources": [
      "ngd",
      "rexum"
    ]
  },
  {
    "id": "netnews",
    "name": "Netnews",
    "aliases": [
      "NetNews"
    ],
    "family": null,
    "note": "The operator directly names its three retail channels. Frugal also offers a separate bonus server; see that plan-specific connection.",
    "sources": [
      "netnews"
    ]
  },
  {
    "id": "abavia",
    "name": "Abavia",
    "aliases": [
      "Abavia S.r.l.",
      "XS News"
    ],
    "family": null,
    "note": "XS News identifies Abavia as its Usenet hosting supplier. Other listed resellers are community-mapped unless their entry says otherwise.",
    "sources": [
      "xs",
      "rexum"
    ]
  },
  {
    "id": "farm",
    "name": "Usenet.Farm / Its Hosted",
    "aliases": [
      "Its Hosted",
      "Usenet Farm"
    ],
    "family": null,
    "note": "Usenet.Farm identifies Its Hosted as its operator. Also appears through selected multi-provider bundles.",
    "sources": [
      "farm",
      "rexum"
    ]
  },
  {
    "id": "viper",
    "name": "ViperNews / Uzo Reto",
    "aliases": [
      "Uzo Reto",
      "Viper News"
    ],
    "family": null,
    "note": "The map uses the operator name Uzo Reto. ViperNews is the retail name; these are not two backbones.",
    "sources": [
      "viper",
      "rexum"
    ]
  },
  {
    "id": "giganews",
    "name": "Giganews / Supernews",
    "aliases": [
      "Supernews"
    ],
    "family": null,
    "note": "Giganews describes its own server clusters. The Supernews association is community-mapped; NGD sells Supernews access in selected bundles.",
    "sources": [
      "giga",
      "rexum",
      "ngd"
    ]
  },
  {
    "id": "elbracht",
    "name": "Elbracht",
    "aliases": [
      "United Newsserver",
      "Premium News"
    ],
    "family": null,
    "note": "Community-mapped group. No direct upstream confirmation was established in this review.",
    "sources": [
      "rexum"
    ]
  }
];
export const providers = [
  {
    "id": "anonynews",
    "name": "AnonyNews",
    "url": "https://anonynews.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "astraweb",
    "name": "Astraweb",
    "url": "https://www.astraweb.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "binary-boy",
    "name": "Binary Boy",
    "url": "https://www.binaryboy.com/server.php",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "usenetexpress",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "bintube",
    "name": "BinTube",
    "url": "https://www.bintube.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "blocknews",
    "name": "Blocknews",
    "url": "https://blocknews.net/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "netnews",
        "role": "main",
        "evidence": "operator",
        "sources": [
          "netnews",
          "rexum"
        ],
        "note": "Netnews lists this brand as one of its retail channels."
      }
    ]
  },
  {
    "id": "bulknews",
    "name": "Bulknews",
    "url": "https://www.bulknews.eu/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "cheapnews",
    "name": "CheapNews",
    "url": "https://www.cheapnews.eu/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "easynews",
    "name": "EasyNews",
    "url": "https://www.easynews.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "easyusenet",
    "name": "EasyUsenet",
    "url": "https://www.easyusenet.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "eweka",
    "name": "Eweka",
    "url": "https://www.eweka.nl/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "eweka",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "extremeusenet",
    "name": "ExtremeUsenet",
    "url": "https://www.extremeusenet.nl/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "fast-usenet",
    "name": "Fast-Usenet",
    "url": "https://www.fastusenet.org/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "firstload",
    "name": "Firstload",
    "url": "https://www.firstload.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "freediscussions",
    "name": "FreeDiscussions",
    "url": "https://www.freediscussions.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "frugal-usenet",
    "name": "Frugal Usenet",
    "url": "https://frugalusenet.com/",
    "reviewed": "2026-11-27",
    "notes": [
      "The main service is Netnews. The bonus server and any included Blocknews account have their own terms. Blocknews is also Netnews, so that extra account is not a third backbone."
    ],
    "links": [
      {
        "network": "netnews",
        "role": "main",
        "evidence": "operator",
        "sources": [
          "netnews",
          "rexum"
        ],
        "note": "Netnews lists this brand as one of its retail channels."
      },
      {
        "network": "abavia",
        "role": "bundle",
        "evidence": "community",
        "sources": [
          "rexum",
          "frugal"
        ],
        "note": "Usenet World maps the bonus service to Abavia. Frugal confirms a separate bonus endpoint and allowance, but its FAQ does not name Abavia."
      }
    ]
  },
  {
    "id": "gebruikhet",
    "name": "Gebruikhet",
    "url": "https://www.gebruikhet.net/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "giganews",
    "name": "Giganews",
    "url": "https://giganews.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "giganews",
        "role": "main",
        "evidence": "operator",
        "sources": [
          "giga",
          "rexum"
        ],
        "note": "Giganews states that it operates its own server clusters."
      }
    ]
  },
  {
    "id": "hitnews",
    "name": "HitNews",
    "url": "https://hitnews.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "i-telligent",
    "name": "I-Telligent",
    "url": "https://www.i-telligent.nl/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "iload-usenet",
    "name": "iLoad USENET",
    "url": "https://www.iload-usenet.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "ixinews",
    "name": "Ixinews",
    "url": "https://ixinews.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "latinusenet",
    "name": "LatinUsenet",
    "url": "https://latinusenet.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "maximumusenet",
    "name": "MaximumUSENET",
    "url": "https://www.maximumusenet.com/",
    "reviewed": "2026-11-27",
    "notes": [
      "Some maps route this brand through NewsgroupDirect within the UsenetExpress grouping. Given the unresolved NGD classification, do not assume that the label proves a wholly separate or identical archive."
    ],
    "links": [
      {
        "network": "usenetexpress",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "newsdemon",
    "name": "NewsDemon",
    "url": "https://www.newsdemon.com/",
    "reviewed": "2026-11-27",
    "notes": [
      "Sources describe the infrastructure differently. Do not assume either complete independence from UsenetExpress or identical coverage. Ask the provider about current shared storage if that distinction affects your choice."
    ],
    "links": [
      {
        "network": "newsdemon",
        "role": "main",
        "evidence": "conflict",
        "sources": [
          "nd",
          "rexum"
        ],
        "note": "Current provider statement: its own backbone. Community maps still list UsenetExpress."
      },
      {
        "network": "usenetexpress",
        "role": "alternative",
        "evidence": "conflict",
        "sources": [
          "rexum",
          "nntp",
          "ndHistory"
        ],
        "note": "Community classification and a 2020 migration announcement. The old announcement does not establish the present upstream relationship."
      }
    ]
  },
  {
    "id": "newsgrabber",
    "name": "NewsGrabber",
    "url": "https://www.newsgrabber.nl/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "newsgroup-ninja",
    "name": "Newsgroup Ninja",
    "url": "https://www.newsgroup.ninja/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "newsgroupdirect",
    "name": "NewsgroupDirect",
    "url": "https://www.newsgroupdirect.com/",
    "reviewed": "2026-11-27",
    "notes": [
      "Check the actual plan: ordinary unlimited and block products do not automatically include all bundle endpoints. The NGD and UsenetExpress branches describe a disputed main-service classification."
    ],
    "links": [
      {
        "network": "newsgroupdirect",
        "role": "main",
        "evidence": "conflict",
        "sources": [
          "ngd",
          "rexum"
        ],
        "note": "The current FAQ describes its own backbone; community maps place the main service under UsenetExpress."
      },
      {
        "network": "usenetexpress",
        "role": "alternative",
        "evidence": "conflict",
        "sources": [
          "rexum",
          "nntp"
        ],
        "note": "Community-mapped association. This is an alternative classification of the main service, not an extra account."
      },
      {
        "network": "giganews",
        "role": "bundle",
        "evidence": "community",
        "sources": [
          "ngd",
          "rexum"
        ],
        "note": "Selected NGD plans include Supernews. The provider confirms the bundle; the Giganews grouping comes from the map."
      },
      {
        "network": "farm",
        "role": "bundle",
        "evidence": "operator",
        "sources": [
          "ngd",
          "farm"
        ],
        "note": "Selected NGD multi-backbone plans include Usenet.Farm through a separate endpoint."
      },
      {
        "network": "viper",
        "role": "bundle",
        "evidence": "operator",
        "sources": [
          "ngd",
          "viper"
        ],
        "note": "Selected NGD multi-backbone plans include ViperNews through a separate endpoint."
      }
    ]
  },
  {
    "id": "newshosting",
    "name": "Newshosting",
    "url": "https://www.newshosting.com/",
    "reviewed": "2026-11-27",
    "notes": [
      "The map’s Base IP connection is conditional. Check your account’s included services and activation requirements; do not assume all Newshosting plans provide a separate TweakNews account."
    ],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      },
      {
        "network": "base-ip",
        "role": "bundle",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Usenet World lists a Base IP association. Treat it as a possible plan-specific bundle; current inclusion was not confirmed for every plan."
      }
    ]
  },
  {
    "id": "newsleecher",
    "name": "NewsLeecher",
    "url": "https://www.newsleecher.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "newsxs",
    "name": "NewsXS",
    "url": "https://www.newsxs.nl/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "ngroups",
    "name": "Ngroups",
    "url": "https://ngroups.net/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "premium-news",
    "name": "Premium News",
    "url": "https://www.premium-news.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "elbracht",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "prepaid-usenet",
    "name": "Prepaid-Usenet",
    "url": "https://www.prepaid-usenet.de/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "pureusenet",
    "name": "PureUsenet",
    "url": "https://www.pureusenet.nl/",
    "reviewed": "2026-11-27",
    "notes": [
      "Both candidate network labels are in the broader Omicron family. We preserve the disagreement instead of choosing an unsupported exact assignment."
    ],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "conflict",
        "sources": [
          "rexum",
          "nntp"
        ],
        "note": "Usenet World places this brand on Omicron; nntp.dev places it under Base IP. Exact network assignment remains unresolved here."
      },
      {
        "network": "base-ip",
        "role": "alternative",
        "evidence": "conflict",
        "sources": [
          "nntp",
          "rexum"
        ],
        "note": "Alternative community-map assignment. This does not mean the subscription includes two separate networks."
      }
    ]
  },
  {
    "id": "shemes",
    "name": "Shemes",
    "url": "https://shemes.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "simonnews",
    "name": "SimonNews",
    "url": "https://www.simonews.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "snelnl",
    "name": "SnelNL",
    "url": "https://www.snelnl.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "spotnews",
    "name": "Spotnews",
    "url": "https://spotnews.nl/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "stingyusenet",
    "name": "StingyUsenet",
    "url": "https://stingyusenet.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "sunnyusenet",
    "name": "SunnyUsenet",
    "url": "https://www.sunnyusenet.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "supernews",
    "name": "Supernews",
    "url": "https://www.supernews.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "giganews",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "thecubenet",
    "name": "theCubeNet",
    "url": "https://www.thecubenet.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "usenetexpress",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "thundernews",
    "name": "ThunderNews",
    "url": "https://www.thundernews.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "usenetexpress",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "turbousenet",
    "name": "TurboUsenet",
    "url": "https://turbousenet.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "tweaknews",
    "name": "TweakNews",
    "url": "https://www.tweaknews.eu/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "base-ip",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "united-newsserver",
    "name": "United Newsserver",
    "url": "https://www.united-newsserver.de/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "elbracht",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "usenet-news",
    "name": "Usenet-News",
    "url": "https://usenet-news.net/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "usenet-farm",
    "name": "Usenet.Farm",
    "url": "https://usenet.farm/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "farm",
        "role": "main",
        "evidence": "operator",
        "sources": [
          "farm",
          "rexum"
        ],
        "note": "The provider describes its storage and identifies Its Hosted as its operator."
      }
    ]
  },
  {
    "id": "usenet-se",
    "name": "Usenet.se",
    "url": "https://usenet.se/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "usenet4u",
    "name": "Usenet4u",
    "url": "https://www.usenet4u.nl/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "usenetagency",
    "name": "UsenetAgency",
    "url": "https://usenet.agency/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "usenetbucket",
    "name": "UsenetBucket",
    "url": "https://usenetbucket.com/",
    "reviewed": "2026-11-27",
    "notes": [
      "Both candidate network labels are in the broader Omicron family. We preserve the disagreement instead of choosing an unsupported exact assignment."
    ],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "conflict",
        "sources": [
          "rexum",
          "nntp"
        ],
        "note": "Usenet World places this brand on Omicron; nntp.dev places it under Base IP. Exact network assignment remains unresolved here."
      },
      {
        "network": "base-ip",
        "role": "alternative",
        "evidence": "conflict",
        "sources": [
          "nntp",
          "rexum"
        ],
        "note": "Alternative community-map assignment. This does not mean the subscription includes two separate networks."
      }
    ]
  },
  {
    "id": "usenetdeal",
    "name": "UsenetDeal",
    "url": "https://usenetdeal.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "usenetdiscounter-com",
    "name": "Usenetdiscounter.com",
    "url": "https://www.usenetdiscounter.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "usenetexpress",
    "name": "UsenetExpress",
    "url": "https://www.usenetexpress.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "usenetexpress",
        "role": "main",
        "evidence": "operator",
        "sources": [
          "ue",
          "rexum"
        ],
        "note": "UsenetExpress states that it operates its own server farms."
      }
    ]
  },
  {
    "id": "usenetnews",
    "name": "UsenetNews",
    "url": "https://usenetnews.net/",
    "reviewed": "2026-11-27",
    "notes": [
      "UsenetNews (usenetnews.net) is distinct from Usenet-News (usenet-news.net). Similar names do not identify the same provider."
    ],
    "links": [
      {
        "network": "usenetexpress",
        "role": "bundle",
        "evidence": "community",
        "sources": [
          "rexum",
          "un",
          "unServers"
        ],
        "note": "The provider confirms selectable multi-server plans; Usenet World supplies this backend assignment. Check which servers your plan includes."
      },
      {
        "network": "farm",
        "role": "bundle",
        "evidence": "community",
        "sources": [
          "rexum",
          "un",
          "unServers"
        ],
        "note": "The provider confirms selectable multi-server plans; Usenet World supplies this backend assignment. Check which servers your plan includes."
      },
      {
        "network": "viper",
        "role": "bundle",
        "evidence": "community",
        "sources": [
          "rexum",
          "un",
          "unServers"
        ],
        "note": "The provider confirms selectable multi-server plans; Usenet World supplies this backend assignment. Check which servers your plan includes."
      }
    ]
  },
  {
    "id": "usenetnow",
    "name": "UsenetNow",
    "url": "https://usenetnow.net/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "netnews",
        "role": "main",
        "evidence": "operator",
        "sources": [
          "netnews",
          "rexum"
        ],
        "note": "Netnews lists this brand as one of its retail channels."
      }
    ]
  },
  {
    "id": "usenetprime",
    "name": "UsenetPrime",
    "url": "https://usenetprime.com/",
    "reviewed": "2026-11-27",
    "notes": [
      "A plan that includes XS News is a bundle. The XS News allowance should not be assumed for every UsenetPrime subscription or block."
    ],
    "links": [
      {
        "network": "usenetexpress",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Usenet World maps the main UsenetPrime service to UsenetExpress."
      },
      {
        "network": "abavia",
        "role": "bundle",
        "evidence": "operator",
        "sources": [
          "prime",
          "xs"
        ],
        "note": "Selected plans include a separate XS News block. XS News identifies its supplier as Abavia."
      }
    ]
  },
  {
    "id": "usenetserver",
    "name": "Usenetserver",
    "url": "https://www.usenetserver.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "usenetstorm",
    "name": "UsenetStorm",
    "url": "https://www.usenetstorm.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "usenext",
    "name": "Usenext",
    "url": "https://www.usenext.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "usenight",
    "name": "UseNight",
    "url": "https://usenight.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "vipernews",
    "name": "ViperNews",
    "url": "https://www.vipernews.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "viper",
        "role": "main",
        "evidence": "operator",
        "sources": [
          "viper",
          "rexum"
        ],
        "note": "ViperNews describes its platform and links its operator contacts to Uzo Reto."
      }
    ]
  },
  {
    "id": "xlned",
    "name": "XLned",
    "url": "https://www.xlned.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "omicron",
        "role": "main",
        "evidence": "community",
        "sources": [
          "rexum"
        ],
        "note": "Listed by Usenet World. Not independently confirmed with this provider."
      }
    ]
  },
  {
    "id": "xs-news",
    "name": "XS News",
    "url": "https://www.xsnews.com/",
    "reviewed": "2026-11-27",
    "notes": [],
    "links": [
      {
        "network": "abavia",
        "role": "main",
        "evidence": "operator",
        "sources": [
          "xs",
          "rexum"
        ],
        "note": "XS News identifies Abavia as its Usenet hosting supplier."
      }
    ]
  }
];
