import {providerMapChapter} from './provider-page.mjs';
export const referencePages = [providerMapChapter];
export const source = {
  intro: 'https://aiostreams.org/getting-started/',
  usenet: 'https://aiostreams.org/guides/usenet/',
  deploy: 'https://aiostreams.org/getting-started/deployment/',
  env: 'https://aiostreams.org/configuration/environment-variables/#usenet',
  config: 'https://aiostreams.org/configuration/environment-variables/',
  auth: 'https://aiostreams.org/configuration/environment-variables/#operator-authentication',
  schema: 'https://github.com/Viren070/AIOStreams/blob/v2.38.1/packages/core/src/config/schema/usenet.ts',
  provider: 'https://github.com/Viren070/AIOStreams/blob/v2.38.1/packages/frontend/src/app/dashboard/usenet/_components/provider-editor.tsx',
  engine: 'https://github.com/Viren070/AIOStreams/blob/v2.38.1/packages/core/src/usenet/integration/engine.ts',
  profiles: 'https://github.com/Viren070/AIOStreams/blob/v2.38.1/packages/frontend/src/app/dashboard/settings/_components/usenet-profile-linker.tsx',
  newznab: 'https://github.com/Viren070/AIOStreams/blob/v2.38.1/packages/core/src/presets/newznab.ts',
  fetcher: 'https://github.com/Viren070/AIOStreams/blob/v2.38.1/packages/core/src/usenet/nntp/segment-fetcher.ts',
  sabSpeed: 'https://sabnzbd.org/wiki/advanced/highspeed-downloading',
  sabPipeline: 'https://sabnzbd.org/wiki/advanced/nntp-pipelining',
  nzbget: 'https://nzbget.com/documentation/performance-tips/',
  nzbgetDiagnosis: 'https://nzbget.com/documentation/diagnosing-slow-usenet-speeds-in-nzbget/',
  piThermal: 'https://www.raspberrypi.com/documentation/computers/raspberry-pi.html#frequency-management-and-thermal-control',
  piMonitor: 'https://www.raspberrypi.com/documentation/computers/os.html#vcgencmd',
  dockerStats: 'https://docs.docker.com/reference/cli/docker/container/stats/',
  eweka: 'https://help.eweka.nl/kb/article/1998-improving-performance-in-usenet-wire-on-eweka/',
  benchmark: 'https://github.com/Viren070/nzb-streaming-benchmarks',
  dmmBenchmark: 'https://github.com/debridmediamanager/usenet-streaming-benchmark',
  downloadBenchmark: 'https://github.com/scryer-media/usenet-bench',
};
const link = (url, text) => `<a href="${url}">${text}</a>`;
const cite = (...pairs) => `<p class="source-note">Read the source: ${pairs.map(([key, title]) => link(source[key], title)).join(' · ')}</p>`;
const note = (title, body) => `<aside class="note"><strong>${title}</strong><p>${body}</p></aside>`;
const tradeoff = (good, cost) => `<div class="tradeoff"><div><h4>What you gain</h4><p>${good}</p></div><div><h4>What it costs</h4><p>${cost}</p></div></div>`;
const table = (head, rows) => `<div class="table-wrap" role="region" tabindex="0" aria-label="${head.join(', ')}"><table><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((v, i) => i === 0 ? `<th scope="row">${v}</th>` : `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const chapterOrder = ['index', 'provider', 'indexers', 'playback', 'tuning', 'engine', 'testing', 'resources'];

export const chapters = [
  {
    id: 'index', nav: 'Start here', title: 'Get Usenet playing in AIOStreams.',
    description: 'Set up your provider and indexers, understand the settings, and tune playback with measurements from your own setup.',
    time: '5 min',
    body: `
      <div class="hero-actions"><a class="button" href="provider.html">Start the setup <span aria-hidden="true">&rarr;</span></a><a class="text-link" href="tuning.html">Already playing? Tune it</a></div>
      <div class="version-note">Independent community guide <span aria-hidden="true">·</span> Checked against v2.38.1 <span aria-hidden="true">·</span> November 27, 2026</div>
      <figure class="flow-figure">
        <figcaption>From a search result to your screen</figcaption>
        <div class="flow"><div><span class="flow-step">1</span><strong>Indexer</strong><span>Finds a release</span><small>Hands over an NZB map</small></div><span class="flow-arrow" aria-hidden="true">&rarr;</span><div><span class="flow-step">2</span><strong>AIOStreams</strong><span>Reads the map</span><small>Fetches and assembles articles</small></div><span class="flow-arrow" aria-hidden="true">&rarr;</span><div><span class="flow-step">3</span><strong>Your player</strong><span>Plays the video</span><small>Receives an HTTP stream</small></div></div>
        <p class="provider-branch"><span class="branch-line" aria-hidden="true"></span><strong>Usenet provider</strong> supplies the articles to AIOStreams over NNTP.</p>
      </figure>
      <h2 id="the-basics">Four things to keep straight</h2>
      <p>Your <strong>provider</strong> stores the pieces of a release. Your <strong>indexer</strong> finds the release and gives you an NZB, a small file listing those pieces. The <strong>playback service</strong> fetches and turns them into playable video. Your <strong>player</strong> displays it.</p>
      <p>A provider subscription usually does not include the indexers you want to search. An indexer subscription does not give you access to an NNTP server. Check what you already have before paying for anything else.</p>
      <h2 id="choose-a-path">Choose where playback runs</h2>
      <p>The detailed settings in this guide cover the <strong>built-in AIOStreams engine</strong>. Choose that path if you have your own AIOStreams instance. A public instance is a different starting point.</p>
      ${table(['Playback path', 'Good fit', 'Tradeoff'], [
        ['Built-in AIOStreams engine', 'Your own self-hosted or private managed instance; your own providers and indexers.', 'One place to configure and monitor. Your server handles the downloads and delivery to the player.'],
        ['NzbDAV / AltMount / StremThru Newz', 'You already run one, or want the streaming engine on a separate machine.', 'Extra service to maintain. Tune connections and caches in that tool.'],
        ['Stremio NNTP', 'Direct streaming from a supported Stremio Desktop v5 or Android TV client.', 'The device connects to the provider. AIOStreams failover does not cover this path.'],
        ['Easynews HTTP', 'Easynews web search and direct HTTP playback.', 'A separate search/playback path; the built-in NNTP tuning here does not apply.'],
        ['TorBox', 'A service that downloads the NZB before playback.', 'Uncached releases must finish first. Check the current Usenet plan requirements.'],
      ])}
      ${cite(['usenet', 'Playback services and current requirements'])}
      <h2 id="your-checklist">Your setup checklist</h2>
      <p>Work through these once. You can come back to tuning after a video plays reliably.</p>
      <div class="checklist" data-checklist>
        <label><input type="checkbox" value="instance"> <span>I have my own AIOStreams instance and can open its dashboard.</span></label>
        <label><input type="checkbox" value="provider"> <span>My provider details work, with TLS and a connection budget.</span></label>
        <label><input type="checkbox" value="service"> <span>My configuration has the AIOStreams playback service.</span></label>
        <label><input type="checkbox" value="indexer"> <span>At least one indexer returns results through the chosen service.</span></label>
        <label><input type="checkbox" value="playback"> <span>A known-good release starts, seeks, and plays for several minutes.</span></label>
      </div>
      <p class="small" id="checklist-status" aria-live="polite">With JavaScript enabled, progress is saved in this browser.</p>
      <h2 id="how-to-use">Take the route you need</h2>
      <div class="route-list">
        <a href="provider.html"><span><strong>Setting it up for the first time</strong><small>Provider, playback service, then indexers.</small></span><span aria-hidden="true">&rarr;</span></a>
        <a href="tuning.html"><span><strong>It works, but feels slow</strong><small>Connections, pipeline depth, and a repeatable test.</small></span><span aria-hidden="true">&rarr;</span></a>
        <a href="engine.html"><span><strong>Looking up a setting</strong><small>Defaults, plain-language explanations, and tradeoffs.</small></span><span aria-hidden="true">&rarr;</span></a>
        <a href="testing.html#troubleshooting"><span><strong>Something is broken</strong><small>Start with the symptom and isolate the cause.</small></span><span aria-hidden="true">&rarr;</span></a>
      </div>
      <p class="small">AIOStreams changes over time. Check your installed version if a label or default differs. This guide is maintained independently and is not an official AIOStreams publication.</p>`
  },
  {
    id: 'provider', nav: 'Connect your provider', title: 'Give AIOStreams a provider.',
    description: 'Get a working connection before changing performance settings. Your provider account and AIOStreams login are separate credentials.', time: '6 min',
    body: `
      <h2 id="instance">Open your own instance</h2>
      <p>If you still need to install AIOStreams, follow the ${link(source.deploy, 'official deployment guide')}. On Unraid, use its container instructions and keep the application data on persistent storage.</p>
      <ol class="steps"><li>Set <code>AIOSTREAMS_AUTH</code> in the deployment using a strong <code>username:password</code> pair. Keep it in your deployment's private environment settings.</li><li>Open the dashboard and sign in with an administrator account. Go to <strong>Usenet → Providers</strong>.</li><li>Add your provider using the NNTP details from its account page. A provider's website password and NNTP password may differ.</li></ol>
      <h2 id="provider-fields">Fill in the provider fields</h2>
      ${table(['Setting', 'What to enter', 'Why it matters'], [
        ['Name', 'A recognizable label, such as your provider and region.', 'Helps you read the statistics when comparing endpoints.'],
        ['Host', 'The provider\'s NNTP hostname. No https:// prefix.', 'Use its documented server, not its website address.'],
        ['Port + SSL/TLS', 'A documented TLS port, commonly 563. Some providers also support 443.', 'The port and TLS switch must agree. Keep encryption enabled.'],
        ['Username + password', 'The NNTP credentials from your account.', 'Authentication failures are not a connection-count problem.'],
        ['Max connections', 'The share of your account allowance assigned to this engine.', 'Include other apps and devices in the same account budget.'],
        ['Pipeline depth', '<code>1</code> initially; tune it after playback works.', 'This is requests in flight per connection. Supported range: 1 to 20.'],
        ['Priority + Backup', 'Prefer your main provider. Mark a fill/block account as Backup.', 'Backup providers are reserved for pieces the primary providers cannot supply.'],
        ['Skip TLS verify', 'Off.', 'Keep certificate validation. Fix the hostname, clock, or certificate problem if TLS fails.'],
        ['Enabled', 'On for the provider you intend to use.', 'Disable an unused entry without deleting its configuration.'],
      ])}
      ${cite(['provider', 'Provider editor, defaults, and field behavior'])}
      <h2 id="first-connection">Save and test the connection</h2>
      <p>Running the engine on a Raspberry Pi or a small server? Use the <a href="tuning.html#cpu-and-cooling">low-power connection starting points</a> and watch CPU load during your first test.</p>
      <p>Save the provider, then use its connection test. A successful login confirms reachability and credentials; it does not prove that every article in a release exists. The separate speed test needs suitable content in your library.</p>
      <p>Begin with one primary provider. If your budget allows it, <strong>8 connections is a useful first experiment</strong>. It is a guide suggestion, not an AIOStreams default. If your available allowance is smaller, stay within it.</p>
      <h2 id="service">Add the playback service</h2>
      <ol class="steps"><li>Open your AIOStreams configuration page, then <strong>Services</strong>.</li><li>Add <strong>AIOStreams</strong> and enter an AIOStreams auth token in <code>username:password</code> form. This comes from <code>AIOSTREAMS_AUTH</code>, not your provider account.</li><li>The account needs the <code>service</code> permission. Dashboard administration needs <code>admin</code>. Check the deployment documentation when separating those roles.</li><li>Save the configuration, then continue to <a href="indexers.html">indexers</a>.</li></ol>
      <p>The built-in engine serves playback through your instance's <code>BASE_URL</code>. That URL must be reachable from the player. A Docker service name that works between containers usually will not work on a television.</p>
      <p>When assigning separate user roles, <code>createConfig</code> permits creating configurations, and <code>sabnzbd</code> permits the compatible API. <code>admin</code> includes every permission. Users omitted from <code>AIOSTREAMS_AUTH_PERMISSIONS</code> default to admin, so list restricted accounts explicitly.</p>
      ${cite(['auth', 'Operator authentication and permissions'])}
      ${cite(['usenet', 'Built-in engine setup'], ['deploy', 'Instance configuration'])}
      <h2 id="backup-providers">Add another provider for a reason</h2>
      <p>A different backbone can supply articles missing on your primary. Two brands on the same backbone can overlap heavily. Confirm the current backbone and account terms with the providers before choosing a second subscription.</p>
      <p>Use the <a href="provider-map.html">provider and backbone map</a> to look up reported relationships, bundled services, and cases where sources disagree.</p>
      ${tradeoff('A backup on a different backbone may rescue an incomplete release. Mark a metered block account as Backup so it is used after primary providers fail to deliver.', 'Every fallback can add work and waiting. Block accounts consume paid data when used. More providers do not guarantee a complete release.')}
      <p>Lower numeric priority is preferred. Equal priorities form a group that shares load; Backup applies to that group. Use separate priority groups when you want a predictable primary/fill arrangement.</p>
      <p>Backups can also be used when primary providers fail with connection or transfer errors. A metered backup may therefore use data during an outage, even when the articles still exist on the primary.</p>
      ${note('Budget by account', 'US and EU server entries may share one subscription limit. Treat them as one budget unless your provider explicitly gives them separate allowances. AIOStreams cannot reserve capacity used by a different application.')}
      ${cite(['fetcher', 'Provider ordering and backup escalation'], ['provider', 'Grouped providers'], ['eweka', 'A provider\'s connection and port advice'])}`
  },
  {
    id: 'indexers', nav: 'Add your indexers', title: 'Find releases you can play.',
    description: 'An indexer finds the NZB. A playback service uses it. Connecting both sides keeps results from ending up on the wrong service.', time: '5 min',
    body: `
      <h2 id="newznab">Connect an indexer with Newznab</h2>
      <ol class="steps"><li>Find the indexer's <strong>API URL</strong> and API key in your account. Use its API instructions; do not assume the homepage is the API endpoint.</li><li>In AIOStreams, add the built-in <strong>Newznab</strong> addon and enter those values.</li><li>Set the addon's <strong>Services</strong> option explicitly to your intended playback service, such as AIOStreams.</li><li>Save and search for a title you know the indexer carries. Check that a result is tagged with the expected service.</li><li>Add another Newznab instance for each additional indexer.</li></ol>
      <p>Leaving Services empty allows all enabled, supported services. If you also use TorBox for other content, this can send Usenet results there unintentionally.</p>
      <h2 id="search-mode">Choose a search mode</h2>
      <p>Enable Advanced mode if Search Mode is hidden. These are the labels used by the Newznab addon.</p>
      ${table(['Mode', 'Benefit', 'Cost / limitation'], [
        ['Auto (default)', 'Uses title IDs when the indexer supports them.', 'ID matching depends on the indexer\'s capabilities and release metadata.'],
        ['Forced Query', 'Always searches title text; useful when ID searches miss a release.', 'Names can be ambiguous, so inspect results and matching.'],
        ['Both', 'Creates two addon searches, one Auto and one Forced Query.', 'Uses more API requests and can return overlapping results. Watch your quota.'],
      ])}
      <p>Start with <strong>Auto</strong>. Try Both if results are missing and your plan has room for extra API calls. Search calls and NZB grabs may have separate quotas.</p>
      ${cite(['newznab', 'Search modes, defaults, and generated addons'])}
      <h2 id="managers">Already using Prowlarr or NZBHydra2?</h2>
      <p>Use the matching built-in addon to connect your existing manager. You maintain the indexer list there instead of entering every indexer twice.</p>
      <p>The manager's API address must be reachable from AIOStreams. In containers, <code>localhost</code> means the current container. Use the actual service or host address for the other application.</p>
      <h2 id="grabs">Understand who grabs the NZB</h2>
      <p>With direct Newznab and the built-in engine, your AIOStreams instance searches and grabs. An external playback tool or service may grab from a different server. An indexer manager can change the route again.</p>
      <p>Read your indexer's rules on streaming, datacenter access, and search/grab IPs. Use the ${link(source.usenet + '#search-ip-vs-grab-ip', 'official request-flow explanation')} when diagnosing that route. A proxy does not grant permission to use an indexer in a way its terms prohibit.</p>
      ${note('Keep account details private', 'An API key or a full NZB grab URL may grant access to your indexer. Remove them from screenshots and logs before sharing. This guide and its calculators do not need them.')}
      <h2 id="first-playback">Make the first playback test small</h2>
      <p>Save your configuration and install it in your player using AIOStreams' install controls. If you already installed a different configuration, check that the player is using the one you just edited.</p>
      <p>Choose a known-good release you are authorized to access. Confirm that it starts, then seek forward and back. Use a second release if the first reports missing articles. Avoid testing your entire setup against one damaged upload.</p>
      <p>Once this works, keep that release as a comparison point for <a href="tuning.html">connection and pipeline tests</a>.</p>
      ${cite(['usenet', 'Indexers, service selection, and NZB request routing'])}`
  },
  {
    id: 'tuning', nav: 'Connections & pipelining', title: 'Find the smallest setup that keeps up.',
    description: 'More connections can help until another bottleneck takes over. Change one setting, measure it, and keep the improvement you can repeat.', time: '12 min',
    body: `
      <h2 id="three-controls">Connections, pipeline depth, and read-ahead</h2>
      <p><strong>Connections</strong> are open NNTP sessions with your provider. <strong>Pipeline depth</strong> is how many article requests can be outstanding on each session. <strong>Read-ahead</strong> is how many segments the engine schedules ahead of a stream's playback position.</p>
      <p>Pipelining reduces the time spent waiting between requests, particularly on a route with noticeable latency. It does not open extra provider connections. Increasing read-ahead creates more work to schedule, and also uses more memory.</p>
      <div class="interactive pipeline-tool" data-pipeline>
        <div class="tool-heading"><h3>See what pipeline depth changes</h3><span class="tool-label">Illustration</span></div>
        <label class="range-label" for="pipeline-depth">Requests per connection <output id="depth-value" for="pipeline-depth">1</output></label>
        <input id="pipeline-depth" type="range" min="1" max="8" value="1" disabled>
        <noscript><p class="small">This is a fixed example. Enable JavaScript to change the pipeline depth.</p></noscript>
        <div id="pipeline-lanes" class="pipeline-lanes" aria-hidden="true"><div><span>Connection 1</span><i></i></div><div><span>Connection 2</span><i></i></div><div><span>Connection 3</span><i></i></div></div>
        <p id="pipeline-summary" aria-live="polite">3 connections × depth 1 = up to 3 outstanding requests.</p>
        <p class="small">The blocks represent request slots, not a speed forecast. Real work is also limited by read-ahead, engine scheduling, and the provider.</p>
      </div>
      <p>In AIOStreams, the provider's Pipeline depth defaults to <code>1</code>, with a range of <code>1</code> to <code>20</code>. SABnzbd's similarly named Articles per request defaults to <code>2</code>. Copy the tuning method between applications, then check each application's defaults.</p>
      ${cite(['provider', 'AIOStreams pipeline setting'], ['sabPipeline', 'How NNTP pipelining works'])}
      <h2 id="budget">Work out your connection budget</h2>
      <p>Add up every application using the same account, including SABnzbd, other streamers, and devices. Leave a little spare capacity for reconnects. The spare allowance below is your choice, not a provider requirement.</p>
      <div class="interactive" data-budget>
        <div class="tool-heading"><h3>Connection budget</h3><span class="tool-label">Runs in your browser</span></div>
        <div class="input-grid"><label for="account-limit">Account limit<input id="account-limit" type="number" min="1" max="10000" step="1" value="50" required disabled></label><label for="other-connections">Used by other apps<input id="other-connections" type="number" min="0" max="10000" step="1" value="20" required disabled></label><label for="spare-connections">Keep spare<input id="spare-connections" type="number" min="0" max="10000" step="1" value="5" required disabled></label></div>
        <noscript><p class="small">This is a fixed example. Enable JavaScript to calculate your own budget, or subtract other apps and spare capacity from your account limit yourself.</p></noscript>
        <div id="budget-result" class="calculator-result" aria-live="polite"><strong>25 connections available</strong><p>50 account limit − 20 elsewhere − 5 spare.</p><p>Try 8, 12, 16, then 24. Stop when extra connections stop helping.</p></div>
        <p class="small">This is an allocation ceiling for this account, not a recommended connection count. It does not measure speed or CPU capacity. On a small server, use the <a href="#cpu-and-cooling">lower starting points below</a>.</p>
      </div>
      <h2 id="connection-test">Tune connections first</h2>
      <ol class="steps"><li>Keep the performance profile on <strong>balanced</strong> and pipeline depth on <strong>1</strong>. Pause other downloads for the first comparison.</li><li>Try 8 connections, then 12, 16, and 24, stopping at your budget. These are test points. For limited hardware, follow the <a href="#cpu-and-cooling">smaller test ladder below</a>. Use smaller values whenever your allowance requires them.</li><li>For each setting, record startup time, a forward seek, and sustained transfer speed. Repeat at least three times and compare the middle result.</li><li>Keep the lowest count that gives stable playback and enough throughput for your usual streams. If raising it no longer helps, inspect CPU, storage, and the network path.</li><li>Repeat with your normal concurrent streams and other applications running.</li></ol>
      <p>SABnzbd's own high-speed guide starts at 8 and warns that additional connections can add overhead. NZBGet also recommends the fewest connections needed to saturate the link. These support the test method; they do not establish an optimum for AIOStreams.</p>
      ${tradeoff('More connections can increase useful parallel work when one session cannot keep the link busy.', 'They consume a shared account allowance and add processing overhead. Once the bottleneck is elsewhere, the extra sessions may do little.')}
      ${cite(['sabSpeed', 'Connection-count experiments'], ['nzbget', 'CPU and connection tradeoffs'])}
      <h2 id="cpu-and-cooling">Connections on a small server</h2>
      <p><strong>Start low, then measure the machine doing the fetching.</strong> For the built-in engine, that is your AIOStreams host. With an external playback service, monitor that service's host instead.</p>
      <p>More busy connections can mean more data to decrypt, decode, and check, plus connection overhead. But CPU use does not rise by a fixed percentage per connection: throughput, processor, pipeline depth, and other work all matter. Eight busy connections can cost more CPU than twenty mostly idle ones.</p>
      ${cite(['fetcher', 'AIOStreams article retrieval and decoding'], ['nzbget', 'Processing and connection overhead'])}
      <h3>Choose a starting point</h3>
      <p>These are <strong>conservative experiment points, not hardware benchmarks or safe maximums</strong>. They assume AIOStreams already runs on your machine. Keep pipeline depth at <strong>1</strong> and the same profile throughout each comparison.</p>
      ${table(['Engine host', 'Start with', 'Try next, only if needed'], [
        ['Raspberry Pi / small ARM server', '4 connections', '6 → 8 → 12, while watching CPU and temperature.'],
        ['Small x86 server with spare CPU', '8 connections', '12 → 16, while watching CPU and temperature.'],
        ['A host already busy with other work', '2–4 connections', 'Free up resources first if playback still struggles.'],
      ])}
      <p>Start with one active primary provider. These counts are <strong>not an allowance to multiply across providers</strong>; their combined activity shares the same CPU. Each account's connection budget still applies.</p>
      <h3>Find where extra connections stop helping</h3>
      <p>Use the same healthy release and an uncached part of it. Let each setting run for <strong>5–10 minutes</strong> as an initial heat check; continue if temperature is still rising. Record throughput, startup/seek times, host CPU, the busiest core, and temperature in the <a href="assets/benchmark-template.csv" download>test worksheet</a>. Retest the winner with your normal concurrent streams and other services.</p>
      <p>As a practical starting target, leave roughly <strong>20–30% of whole-host CPU capacity unused</strong> during sustained playback. This is editorial headroom, not a thermal limit. A single core staying near 100% can still be a bottleneck even when the host average looks low.</p>
      ${table(['What happens as you add connections', 'What to do'], [
        ['Speed improves; CPU and temperature settle with room to spare', 'Keep testing only if playback needs the extra throughput.'],
        ['CPU rises but speed barely changes, or a core stays saturated', 'Return to the previous count. Extra connections are not earning their cost.'],
        ['Speed falls as the machine warms, or throttling appears', 'Reduce the load and check cooling and power. Adding connections will not fix throttling.'],
        ['CPU stays low but speed is flat', 'Check network, provider limits, storage, and engine scheduling before adding more.'],
      ])}
      <div class="faq hardware-notes">
        <details id="cpu-monitoring"><summary>How to check CPU and Raspberry Pi throttling</summary>
          <p>Watch total and per-core CPU in your host's monitor. For Docker, <code>docker stats</code> also shows container CPU, memory, and I/O. Check the monitor's scale: <a href="https://github.com/docker/cli/blob/master/cli/command/container/stats_helpers.go">Docker on Linux counts 100% per logical CPU</a>, unlike a whole-host graph.</p>
          <p>On Raspberry Pi OS, run these on the Pi host before and during the test:</p>
          <pre><code>vcgencmd measure_temp
vcgencmd get_throttled
vcgencmd measure_clock arm</code></pre>
          <p>The throttling result is a bitmask: <code>0x4</code> marks current throttling, while <code>0x40000</code> records that throttling happened earlier. Flags can combine. Compare before/during/after readings; an old flag alone does not prove your current test caused it. The documentation also lists undervoltage and frequency-cap flags.</p>
          <p>Raspberry Pi documents thermal clock reductions around <strong>80–85°C</strong>, with lower soft limits on some models. Stay below your model's throttling threshold. A lower clock at idle is normal; a drop under sustained load needs temperature and throttle flags for context.</p>
          ${cite(['piMonitor', 'Raspberry Pi monitoring commands and flags'], ['piThermal', 'Thermal management by model'], ['dockerStats', 'Docker container statistics'])}
        </details>
      </div>
      <p>Keep TLS and checksum verification enabled. If you change the <a href="engine.html#profiles">performance profile</a> to reduce resource use, start a new comparison. Test pipeline depth separately: fewer connections with a deeper pipeline can still keep the CPU just as busy.</p>
      <h2 id="pipeline-test">Then test pipeline depth</h2>
      <p>Hold the connection count steady. Compare depths <strong>1, 2, 4, and 8</strong>, in that order. These are experiment points, not presets. Stop when startup, seeking, or reliability gets worse.</p>
      <p>AIOStreams' provider editor describes an automatic fallback to depth 1 when a provider does not support pipelining. If you see errors or unstable behavior, set 1 yourself while diagnosing the connection.</p>
      ${tradeoff('A modest pipeline can keep a distant server busy with fewer connections. It may help when spare bandwidth sits unused between article requests.', 'Deeper queues can increase buffering and work that is no longer useful after a seek. Higher depth is not a guarantee of higher throughput.')}
      <p>If depth 4 improves things, retest a lower connection count at depth 4. You may achieve the same playback with less of your account allowance.</p>
      <h3>Why the numbers do not multiply into speed</h3>
      <p>8 connections at depth 4 provide up to <strong>32 outstanding request slots</strong>. That does not mean 32 active downloads all the time, four times the speed, or four supported viewers. A stream's read-ahead window and the global download budget can constrain the work that reaches those slots.</p>
      <p>For the built-in engine, automatic Max concurrent downloads (<code>0</code>) is calculated from provider connections × pipeline depth, summed across the configured engine provider set. A manual ceiling can limit that work even if you add connections. Each provider still has its own socket limit.</p>
      ${cite(['engine', 'Automatic download budget and per-stream settings'])}
      <h2 id="throughput">Know how much throughput you need</h2>
      <p><strong>Mbps ÷ 8 = MB/s.</strong> An 80 Mbps video averages 10 MB/s. Two such streams average 20 MB/s before overhead and bitrate peaks. Measure on the engine host, and check the path from that host to the player too.</p>
      <p>File size divided by duration gives an average, which can hide demanding scenes. Aim for enough headroom to survive those peaks and short stalls. There is no fixed connection count for “4K” because file bitrates, routes, and hardware differ.</p>
      ${note('Stop when playback is good', 'A higher bulk-download score is not useful if the video starts slower or seeking takes longer. Keep both kinds of measurements in your test notes.')}`
  },
  {
    id: 'engine', nav: 'Engine settings', title: 'Know what each setting changes.',
    description: 'Start with balanced. Use the reference below when a specific symptom gives you a reason to change a setting.', time: '10 min',
    body: `
      <h2 id="profiles">Pick a performance profile</h2>
      <p>Find these controls in <strong>Dashboard → Settings → Usenet</strong>. A profile bundles three values: read-ahead, the global download budget, and segment disk cache size.</p>
      ${table(['Profile', 'Read-ahead', 'Download budget', 'Disk cache', 'Use it when…'], [
        ['Conservative', '16 segments', '30', '1 GB', 'You need to reduce resource use. The fixed budget can also limit high pipeline depths.'],
        ['Balanced (default)', '32 segments', '0 = automatic', '2 GB', 'You want a baseline before measuring changes.'],
        ['High', '64 segments', '0 = automatic', '8 GB', 'You have disk and memory headroom, and testing shows the extra read-ahead helps.'],
        ['Custom', 'Your value', 'Your value', 'Your value', 'You want to change one bundled value without changing the other two.'],
      ])}
      <p>The source uses decimal GB (1 GB = 1,000,000,000 bytes). High does not raise the provider's Max connections or Pipeline depth.</p>
      <p>Selecting a profile fills in its bundled values. Editing one of those values in the dashboard switches the profile to custom. With environment configuration, select <code>custom</code> to make your individual values take effect; a named profile supplies its preset values.</p>
      ${cite(['schema', 'Profile definitions and defaults'], ['profiles', 'Dashboard profile behavior'], ['engine', 'Effective engine configuration'])}
      <h2 id="reference">Settings reference</h2>
      <p>Defaults below are from the v2.38.1 schema. Recommendations are editorial starting points; a saved setting or environment override can differ from the default. Provider fields live in <strong>Usenet → Providers</strong>.</p>
      ${note('A field is read-only?', 'A runtime setting supplied through an environment variable is a locked override. Remove that variable from your deployment and restart the instance to manage the value from the dashboard. Use environment overrides when you deliberately want to lock a value.')}
      ${cite(['config', 'Runtime settings and locked overrides'])}
      <div class="settings-filter js-only"><label for="settings-query">Find a setting</label><input type="search" id="settings-query" placeholder="Try cache, timeout, verify, or recheck" autocomplete="off"><p id="settings-count" class="small" aria-live="polite"></p></div>
      <div id="settings-list">{{SETTINGS}}</div>
      <p id="settings-empty" hidden>No matching setting. Try a shorter term, or <a href="${source.env}">open the full official reference</a>.</p>
      <h2 id="cache-storage">Put cache on suitable storage</h2>
      <p>The segment disk cache stores downloaded article data and survives restarts when its storage persists. Its root defaults to <code>&lt;data folder&gt;/cache</code>; <code>DISK_CACHE_DIR</code> moves the disk caches to another location. If that location is temporary, cached data can disappear on restart. A larger cache helps repeat reads and seeks when the needed data is already there.</p>
      <p>On Unraid, check where the container's persistent data path physically lives. If testing shows storage waits, compare an SSD pool with the current location. Monitor free space and leave room for other containers. Follow Unraid's documentation before changing share placement or mover behavior.</p>
      <p>The NZB grab cache stores the small NZB maps, not the video segments. AIOStreams documents that separately under <strong>Settings → Built-in → Grab</strong>. Increasing it is not a substitute for tuning the segment cache.</p>
      ${cite(['config', 'Disk cache directory and separate cache settings'])}
      ${tradeoff('More segment cache can avoid repeated provider downloads. More read-ahead can absorb brief provider stalls.', 'Disk cache consumes storage and I/O; read-ahead consumes memory per stream and can fetch data you never watch. Count all simultaneous streams.')}
      <h2 id="settings-in-other-apps">Keep other applications' advice in context</h2>
      <p>SABnzbd's Direct Write, Direct Unpack, and cipher controls belong to SABnzbd. NZBGet's article-cache values belong to NZBGet. They explain useful bottlenecks, but those settings do not map one-to-one to the built-in AIOStreams engine.</p>
      <p>Keep TLS and checksum verification enabled. Fix a measured CPU or storage bottleneck before borrowing old advice that turns off integrity checks or encryption.</p>
      ${cite(['schema', 'All built-in engine settings'], ['nzbget', 'Downloader-specific performance controls'])}`
  },
  {
    id: 'playback', nav: 'Make playback resilient', title: 'Handle missing pieces and failed releases.',
    description: 'Provider fallback, damage handling, and release failover solve different problems. Configure them in that order.', time: '6 min',
    body: `
      <h2 id="fallback">Three chances to keep playback working</h2>
      <dl class="definitions"><div><dt>Provider fallback</dt><dd>The engine asks another provider for a missing article in the same release. This is where a backup account helps.</dd></div><div><dt>Damage handling</dt><dd>The engine decides whether an incomplete release is acceptable. Small gaps may be skipped; that does not recover the missing video.</dd></div><div><dt>Release failover</dt><dd>AIOStreams tries another result when playback resolution fails. That may mean another version of the title.</dd></div></dl>
      <h2 id="verification">Keep verification useful</h2>
      <p><strong>Verify mode: census</strong> checks article availability. The default Verify budget is <code>0 ms</code>, so unfinished checks can continue in the background instead of holding the import. A release can therefore pass its initial import and still be found damaged later.</p>
      <p>Keep <strong>Verify article checksums</strong> on to detect corrupt article data. The optional <strong>Verify file contents</strong> check reads the beginning of each video to look for a wrong or broken container. It adds provider reads and is separate from availability checking.</p>
      <h2 id="damage-policy">Strict or tolerant damage handling?</h2>
      ${table(['Choice', 'Benefit', 'Tradeoff'], [
        ['Strict (default)', 'Rejects damaged releases when the damage is found in time, allowing another result to be chosen.', 'Does not promise that damage will be detected before playback. Small gaps discovered during playback can still be skipped.'],
        ['Tolerant', 'Keeps slightly damaged releases available when you are willing to accept glitches.', 'You may see missing moments or repeated playback issues. Heavy damage is still rejected.'],
      ])}
      <p><strong>Matroska hole repair</strong> is on by default. It fills missing regions with valid Matroska padding so a compatible player can skip the gap. It does not reconstruct the lost frames or perform a conventional PAR2 recovery of the whole release.</p>
      ${cite(['schema', 'Verification, damage policy, and Matroska behavior'])}
      <h2 id="failover">Set release failover deliberately</h2>
      <p>On the configuration page, enable Advanced mode and open <strong>Playback → Failover</strong>. Start with a small fallback chain and the default position, then test it with your actual player.</p>
      ${table(['Control', 'What to decide'], [
        ['Content types / cross-type failover', 'Choose whether fallback may move from Usenet to a debrid result. Keep it within Usenet if that is what you want.'],
        ['Max attempts', 'More attempts improve the chance of finding a working result, but can make a failed start take longer.'],
        ['Same-release attempts', 'Try retained variants before changing releases. Under Results → Duplicates, enable Merge Duplicates and Harvest Failover Variants to retain them.'],
        ['Only same-release', 'Preserves the chosen release; gives up when those alternatives run out.'],
        ['Parallel attempts', 'Can reduce waiting, but consumes more concurrent work. Establish a sequential baseline first.'],
        ['Failover position', 'Last uses the fully filtered results. Earlier positions increase the pool but may include results excluded by later filters.'],
      ])}
      <p>Failover needs AIOStreams to control the playback request. It does not cover Stremio NNTP. Treat it as startup resilience, not a promise of seamless recovery from a failure halfway through a film.</p>
      ${cite(['usenet', 'Failover scope and controls'])}
      <h2 id="timeouts">Do not shorten every timeout at once</h2>
      <p>Dial timeout concerns opening the provider connection. Segment timeout concerns a piece being fetched. Stall timeout concerns a connection that has stopped delivering data. Check the log to learn which one you are hitting.</p>
      ${tradeoff('A shorter timeout can move away from an unresponsive provider sooner.', 'A slow but healthy route can be dropped too early, causing reconnects and extra work. A timeout cannot restore an article that is absent everywhere.')}
      <p>Keep the defaults unless repeatable evidence points to one stage. Change a single timeout and compare failures as well as speed.</p>`
  },
  {
    id: 'testing', nav: 'Test & troubleshoot', title: 'Measure the part that feels slow.',
    description: 'A useful test tells you whether a change made watching better. Record startup, seeking, and steady playback separately.', time: '8 min',
    body: `
      <h2 id="baseline">Save a baseline</h2>
      <p>Write down the application version, provider endpoint, connection count, pipeline depth, profile, cache state, and player. Use the same host and network route for each comparison.</p>
      <ol class="steps"><li>Pick a healthy release you are authorized to access. Keep its title and NZB private if they contain account information.</li><li>Run the provider speed test in <strong>Dashboard → Usenet → Providers</strong>. The current test uses library content and the engine's read-ahead and pipeline settings. Save the provider first.</li><li>Measure from clicking Play to visible playback. Then seek to the same uncached position and measure the time until playback resumes.</li><li>Watch for several minutes. Record typical throughput, stalls, CPU, memory, and disk activity.</li><li>Repeat three times per setting. Compare the median and keep the individual runs so an occasional bad result is visible.</li></ol>
      <p>A cold read fetches data that is not already cached. A warm read can reuse it. Record them separately. Replaying the same few seconds mostly measures your cache; it can hide a provider bottleneck.</p>
      <div class="worksheet"><h3>Keep a small test log</h3><p>One row per run. The CSV is blank so your own measurements stay distinct from examples.</p><a class="button secondary" href="assets/benchmark-template.csv" download>Download the test worksheet <span aria-hidden="true">&darr;</span></a></div>
      ${table(['Measure', 'What it answers'], [
        ['Startup seconds', 'How long before you can watch? Includes search/resolve/import/player work, depending on your start point.'],
        ['Seek seconds', 'How quickly does a jump resume? Test the same jump and label cache state.'],
        ['Sustained MB/s', 'Can the provider and host keep up with the required bitrate?'],
        ['Stalls / errors', 'Did a faster setting become less reliable?'],
        ['CPU, memory, disk waits', 'Which resource is being exhausted as concurrency rises?'],
      ])}
      ${cite(['provider', 'Built-in provider tests'], ['engine', 'Speed-test configuration'])}
      <h2 id="test-order">A test order that isolates changes</h2>
      <p>Use <strong>connections → pipeline depth → endpoint → read-ahead/cache</strong>. Restore the prior winner before testing the next variable. Record any profile change because it changes three settings together.</p>
      <p>If the current endpoint is slow, compare the provider's documented alternatives from the engine host. A server near your television is not necessarily near your VPS. Ping is useful context; sustained transfer and playback tests decide the result.</p>
      <p>When you find a better setup, put normal household traffic and simultaneous streams back into the test. A configuration that works only while everything else is paused is not finished.</p>
      <h2 id="troubleshooting">Start with the symptom</h2>
      <div class="faq">
        <details><summary>No search results</summary><p>Check the indexer's API URL and key, quota, search mode, and assigned Services. Test another title. NNTP connection tuning cannot fix an indexer returning nothing.</p></details>
        <details><summary>Results appear, but every playback fails</summary><p>Check the selected service, its credentials, and player reachability to the playback URL. For the built-in engine, verify the provider login and BASE_URL. Try a known-good NZB to separate indexer matching from engine playback.</p></details>
        <details><summary>Too many connections</summary><p>Add up all clients using the account, including alternate regional server entries. Reduce the allocation and leave spare capacity. After disconnects, allow the provider time to expire stale sessions before testing again.</p></details>
        <details><summary>Only certain releases fail</summary><p>Look for missing-article, damaged-archive, or container errors. Test a different release. A different-backbone backup may help with missing articles; increasing connections does not bring them back.</p></details>
        <details><summary>Startup is slow, but playback is smooth</summary><p>Separate search time, NZB grab time, archive inspection, and player buffering. Large packs or repeated failing results can delay startup. Keep Lazy RAR resolution on and inspect failover attempts before increasing read-ahead.</p></details>
        <details><summary>Seeking is slow</summary><p>Compare a warm seek with a jump into uncached data. Check the segment cache location, provider latency, pipeline depth, and read-ahead. Too much read-ahead can schedule data you abandon when jumping.</p></details>
        <details><summary>Playback keeps buffering</summary><p>Compare required bitrate with sustained throughput. Inspect CPU, disk waits, Wi-Fi, and the server-to-player path. A home-hosted engine streaming remotely also needs enough upload capacity.</p></details>
        <details><summary>Speed drops as I add connections</summary><p>Return to the previous count. Look for CPU saturation, disk contention, provider throttling, or an account limit. Try modest pipelining separately, then retest.</p></details>
        <details><summary>Certificate or TLS errors</summary><p>Confirm the provider's hostname and TLS port, your machine's clock, and its certificate store. Leave Skip TLS verify off. A failed TLS check should be fixed before performance testing.</p></details>
        <details><summary>Works in one player, fails in another</summary><p>Check client support, codecs, URL reachability, and playback timeouts. Stremio NNTP has a narrower supported-client list than HTTP streams. Repeat with a supported player before changing provider settings.</p></details>
      </div>
      <h2 id="unraid">A few checks for Unraid and Docker</h2>
      <p>Watch CPU, memory, and storage activity during the failing part of playback. Keep app data persistent and verify the actual disk backing the cache path. Check whether a mover run, parity activity, or another container coincides with the slowdown.</p>
      <p>Verify container DNS and routing before changing network mode. Host networking, larger TCP buffers, and new TLS cipher settings are advanced experiments with system-wide consequences; they are not prerequisites for a working stream.</p>
      <p>Downloader hardlink and atomic-move guides are useful for Sonarr/Radarr libraries. They do not directly fix the built-in engine's NNTP request latency.</p>
      ${cite(['nzbgetDiagnosis', 'Diagnosing CPU, network, and storage limits'], ['eweka', 'Endpoint and port testing'])}
      <h2 id="asking-for-help">Include enough information when asking for help</h2>
      <p>Share your AIOStreams version, playback path, provider region, connection/depth settings, profile, player, exact symptom, and a short log around the failure. Include whether the problem happens with several releases and whether data was cached. Redact passwords, API keys, auth tokens, and private grab URLs.</p>`
  },
  {
    id: 'resources', nav: 'Sources & further reading', title: 'Read further. Test locally.',
    description: 'Official documentation explains the controls. Benchmarks show what happened on a particular setup. Use both, with their limits in mind.', time: '4 min',
    body: `
      <h2 id="official">AIOStreams references</h2>
      <div class="resource-list">
        <a href="${source.intro}"><strong>Getting started</strong><span>The official entry point for choosing an instance and understanding configurations.</span><small>aiostreams.org</small></a>
        <a href="${source.usenet}"><strong>Usenet guide</strong><span>Playback paths, indexers, failover, and who performs NZB grabs.</span><small>aiostreams.org</small></a>
        <a href="${source.env}"><strong>Environment variable reference</strong><span>Full setting names and deployment overrides. Use the Usenet section.</span><small>aiostreams.org</small></a>
        <a href="${source.schema}"><strong>Version-pinned settings source</strong><span>The v2.38.1 defaults behind this guide, including performance profiles.</span><small>Viren070/AIOStreams · GitHub</small></a>
        <a href="${source.provider}"><strong>Provider editor source</strong><span>Exact field names, pipeline limits, grouping, and provider test controls.</span><small>Viren070/AIOStreams · GitHub</small></a>
      </div>
      <h2 id="tuning-guides">Guides for connections and pipelining</h2>
      <div class="resource-list">
        <a href="${source.sabSpeed}"><strong>SABnzbd: high-speed downloading</strong><span>A method for isolating CPU, storage, and connection bottlenecks. Its UI controls belong to SABnzbd.</span><small>Official SABnzbd documentation</small></a>
        <a href="${source.sabPipeline}"><strong>SABnzbd: NNTP pipelining</strong><span>What outstanding requests do, why latency matters, and when to lower the depth.</span><small>Official SABnzbd documentation</small></a>
        <a href="${source.nzbget}"><strong>NZBGet: performance tips</strong><span>Connections, CPU, memory, and disk tradeoffs. This is older, application-specific advice; do not copy values blindly.</span><small>Official NZBGet documentation</small></a>
        <a href="${source.nzbgetDiagnosis}"><strong>NZBGet: diagnosing slow speeds</strong><span>A practical sequence for finding the resource that limits a download.</span><small>Official NZBGet documentation</small></a>
        <a href="${source.eweka}"><strong>Eweka: performance troubleshooting</strong><span>A provider's example of testing connection counts, documented TLS ports, and routing. Use your own plan's limits.</span><small>Official provider support</small></a>
        <a href="https://sabnzbd.org/wiki/advanced/ssl-ciphers"><strong>SABnzbd: SSL ciphers</strong><span>Background for advanced TLS tests. Custom older cipher names can cap TLS at 1.2 unless TLS 1.3 suites are also specified. Keep defaults for initial tests.</span><small>Official SABnzbd documentation</small></a>
      </div>
      <h2 id="benchmarks">Benchmarks worth examining</h2>
      <div class="resource-list">
        <a href="${source.benchmark}"><strong>Viren070 / nzb-streaming-benchmarks</strong><span>A streaming comparison from AIOStreams' author. Inspect the corpus, configuration, and raw results, including startup and seeking.</span><small>Author-run benchmark · GitHub</small></a>
        <a href="${source.dmmBenchmark}"><strong>debridmediamanager / usenet-streaming-benchmark</strong><span>Real-provider streaming tests with separate rounds and raw output. Later rounds revise comparisons; read the round-specific cache conditions.</span><small>Streaming benchmark · GitHub</small></a>
        <a href="${source.downloadBenchmark}"><strong>scryer-media / usenet-bench</strong><span>A reproducible downloader harness using generated fixtures and shaped NNTP links. Useful for controlled experiments, with different goals from player startup.</span><small>Download benchmark · GitHub</small></a>
      </div>
      <p>Before trusting a ranking, check the application versions, connection allowance, pipeline depth, hardware, provider, cache state, and damaged-release policy. A warm-cache result and a cold provider read answer different questions. Treat maintainer-run benchmarks as evidence to inspect, not neutral guarantees for your machine.</p>
      <h2 id="glossary">A short glossary</h2>
      <dl class="definitions"><div><dt>Article / segment</dt><dd>A piece of a posted file retrieved from a Usenet server.</dd></div><div><dt>Backbone</dt><dd>The underlying Usenet infrastructure a provider uses. Multiple brands can share it.</dd></div><div><dt>NZB</dt><dd>A map of article identifiers used to fetch a release.</dd></div><div><dt>NNTP</dt><dd>The protocol the engine uses to request articles from the provider.</dd></div><div><dt>Retention</dt><dd>How far back a provider stores articles. Age alone does not guarantee completeness.</dd></div><div><dt>Block account</dt><dd>A provider plan with a fixed data allowance, often used as a fill account.</dd></div><div><dt>TTFB</dt><dd>Time to first byte. It measures one stage of the request, not necessarily time until a picture appears.</dd></div><div><dt>Cold / warm cache</dt><dd>Whether a test needs to fetch the data or can reuse data already stored locally.</dd></div><div><dt>Mbps / MB/s</dt><dd>Megabits per second / megabytes per second. Divide Mbps by 8 to get decimal MB/s before overhead.</dd></div></dl>
      <h2 id="maintenance">Version notes and corrections</h2>
      <p>Last researched November 27, 2026. The engine settings were checked against AIOStreams <strong>v2.38.1</strong> and upstream commit <code>89f03f6</code>; their Usenet schemas matched. External documentation can change independently.</p>
      <p>This guide's test sequences are suggestions, not measured results or upstream defaults. It contains no affiliate links. Use the ${link('https://github.com/Jeor/aiostreams-usenet-guide/issues', 'GitHub issue tracker')} to report a changed setting or a broken link. Include the version and a supporting source.</p>
      <p>Written with the editorial guidance in ${link('https://github.com/blader/humanizer', 'blader/humanizer')}. AIOStreams and the linked projects belong to their respective maintainers.</p>`
  },
].sort((a, b) => chapterOrder.indexOf(a.id) - chapterOrder.indexOf(b.id));
