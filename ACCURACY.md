# Accuracy review

Reviewed November 27, 2026 against AIOStreams **v2.38.1**, still the latest release on that date. Upstream main was `89f03f6f1e6696dcee032e47c06ca5211249e776` (November 24). The release and main Usenet schemas matched.

## Findings applied

- **Newznab search:** use the actual labels Auto (default), Forced Query, and Both. Both generates separate Auto and Forced Query addons; it is not a single ID-only search. Start with Auto, then broaden if needed. [Version-pinned addon configuration](https://github.com/Viren070/AIOStreams/blob/v2.38.1/packages/core/src/presets/newznab.ts).
- **Provider backup:** backup escalation also happens after primary connection/transfer errors. A metered backup can consume data during an outage, not only after a missing-article response. [Version-pinned retrieval implementation](https://github.com/Viren070/AIOStreams/blob/v2.38.1/packages/core/src/usenet/nntp/segment-fetcher.ts).
- **Environment overrides:** runtime values supplied through environment variables lock their dashboard fields. Remove the variable and restart to return control to the dashboard. [Runtime settings documentation](https://aiostreams.org/configuration/environment-variables/).
- **Cache persistence:** `DISK_CACHE_DIR` can move caches away from the persistent data volume. Persistence depends on the actual cache location. [Bootstrap configuration](https://aiostreams.org/configuration/environment-variables/#essential).
- **Permissions:** `service`, `createConfig`, and `sabnzbd` grant different capabilities; admin includes them all. Unlisted users default to admin. The SABnzbd-compatible API requires its own permission or admin. [Operator authentication](https://aiostreams.org/configuration/environment-variables/#operator-authentication).
- **First playback:** explicitly save and install the chosen configuration in the player before testing.

## Cross-checks

The 34 engine reference entries were checked against the [release schema](https://github.com/Viren070/AIOStreams/blob/v2.38.1/packages/core/src/config/schema/usenet.ts). Provider pipeline limits/defaults and grouping were checked against the [provider editor](https://github.com/Viren070/AIOStreams/blob/v2.38.1/packages/frontend/src/app/dashboard/usenet/_components/provider-editor.tsx). Automatic download capacity and preset precedence were checked against the [engine configuration](https://github.com/Viren070/AIOStreams/blob/v2.38.1/packages/core/src/usenet/integration/engine.ts).

Connection-count experiments and pipeline advice were rechecked against the official [SABnzbd speed guide](https://sabnzbd.org/wiki/advanced/highspeed-downloading), [SABnzbd pipelining guide](https://sabnzbd.org/wiki/advanced/nntp-pipelining), and [NZBGet performance guide](https://nzbget.com/documentation/performance-tips/). The guide distinguishes their application-specific defaults from AIOStreams defaults.

## Scope

The small-server section was checked against the official [Raspberry Pi thermal documentation](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html#frequency-management-and-thermal-control), [monitoring command reference](https://www.raspberrypi.com/documentation/computers/os.html#vcgencmd), and [Docker statistics documentation](https://docs.docker.com/reference/cli/docker/container/stats/). Docker's Linux CPU scale was confirmed in [its calculation](https://github.com/docker/cli/blob/master/cli/command/container/stats_helpers.go). Current and historical throttle bits remain distinct. Clock reductions alone are not described as proof of thermal throttling.

Starting at 4 connections on a Pi-class host, 8 on a small x86 host, or 2–4 on an already busy host is an editorial experiment, not a measured capacity claim. The 20–30% unused whole-host CPU target and 5–10 minute initial heat check are practical test suggestions, not manufacturer limits. No linear connections-to-CPU conversion, device compatibility guarantee, or per-model safe maximum is asserted.

This was a documentation and source review, not an NNTP performance test. Suggested connection/depth test points are experiments, not measured recommendations for a particular provider or device. No rankings, provider coverage guarantees, or seamless mid-playback failover guarantees are asserted. Linked documentation may change after this review.
