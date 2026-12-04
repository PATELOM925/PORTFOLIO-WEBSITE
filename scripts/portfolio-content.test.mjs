import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";

const baseUrl = process.env.PORTFOLIO_BASE_URL || "http://127.0.0.1:3100";

async function fetchText(path, options) {
  const response = await fetch(`${baseUrl}${path}`, options);
  return { response, text: await response.text() };
}

test("homepage presents the current Canada job-search profile", async () => {
  const { response, text } = await fetchText("/");

  assert.equal(response.status, 200);
  assert.match(text, /Applied AI Engineer/);
  assert.match(text, /Aug 2026/);
  assert.match(text, /\+1 437-212-3702/);
  assert.match(text, /Barlens/);
  assert.match(text, /Sentiment Detection and Cross-Lingual Preservation/);
  assert.match(text, /Winner, AgentShyft Hackathon/);
});

test("selected work shows the six requested projects in order", async () => {
  const { response, text } = await fetchText("/");
  assert.equal(response.status, 200);
  const start = text.indexOf('<section id="projects"');
  const selected = text.slice(start, text.indexOf("</section>", start));
  const titles = ["TTC Pulse", "PDot", "Synapse AI", "Remote Codex Control", "Toronto Traffic Anomaly Detection", "Legal Clarity"];
  let previous = -1;
  for (const title of titles) {
    const position = selected.indexOf(title);
    assert.ok(position > previous, `${title} appears in the requested order`);
    previous = position;
  }
  assert.doesNotMatch(selected, /1Pour|Bar[Ll]ens|LLMs for Job-Shop Scheduling/);
});

test("project catalog removes PixelVault and uses the exact Synapse AI name", async () => {
  const { response, text } = await fetchText("/projects");

  assert.equal(response.status, 200);
  assert.doesNotMatch(text, /PixelVault|image-processing-project/);
  assert.match(text, />Synapse AI</);
  assert.doesNotMatch(text, /Synapse AI:/);

  const removed = await fetch(`${baseUrl}/projects/image-processing-project`);
  assert.equal(removed.status, 404);
});

test("hackathon work has dedicated project pages and only verified source links", async () => {
  const interviewLens = await fetchText("/projects/interview-lens");
  assert.equal(interviewLens.response.status, 200);
  assert.match(interviewLens.text, /structured interview brief/i);
  assert.doesNotMatch(interviewLens.text, /\/go\/project\/interview-lens\/github/);

  const clawCompass = await fetchText("/projects/clawcompass");
  assert.equal(clawCompass.response.status, 200);
  assert.match(clawCompass.text, /capability broker/i);
  assert.match(clawCompass.text, /\/go\/project\/clawcompass\/github/);
});

test("Remote Codex Control approval replay is prerendered and the project links to it", async () => {
  const demo = await fetchText("/demos/remote-codex-control");
  assert.equal(demo.response.status, 200);
  assert.match(demo.text, /approval replay/);
  assert.match(demo.text, /Callback already processed/);

  const redirect = await fetch(`${baseUrl}/go/project/remote-codex-control/demo`, { redirect: "manual" });
  assert.equal(redirect.status, 302);
  assert.equal(new URL(redirect.headers.get("location"), baseUrl).hostname, "rcc.iampatelom.com");
});

test("Barlens is shown as experience only, with the resume bullets", async () => {
  const homepage = await fetchText("/");
  const projects = await fetchText("/projects");

  assert.equal(homepage.response.status, 200);
  assert.match(homepage.text, /Barlens, Toronto/);
  assert.match(homepage.text, /Jun 2026 - Nov 2026/);
  assert.match(homepage.text, /Co-op: Jun - Aug 2026. Continued project development: Sep - Nov 2026/);
  assert.match(homepage.text, /64%/);
  assert.match(homepage.text, /LangSmith/);
  assert.match(homepage.text, /10k concurrent users/);
  assert.match(homepage.text, /human review to audit extraction quality/);
  assert.match(homepage.text, /manual path when automated capture/);
  assert.match(homepage.text, /Sharperly \(now Uarra\), Nigeria \(Remote\) \| Full-time/);
  assert.match(homepage.text, /Aug 2024 - Aug 2025/);
  assert.match(homepage.text, /Data Science Intern/);
  assert.match(homepage.text, /Mar 2024 - Jul 2024/);
  assert.doesNotMatch(homepage.text, /Dec 2024 - Aug 2025|Data Engineering Intern/);
  assert.match(homepage.text, /usage and route analytics/);
  assert.match(homepage.text, /actively used at 20\+ hospitality locations/);
  assert.doesNotMatch(homepage.text, /throughput by around 23%/);
  assert.doesNotMatch(projects.text, /1Pour|Bar[Ll]ens/);
  assert.doesNotMatch(homepage.text, /\/go\/project\/barlens/);

  const redirect = await fetch(`${baseUrl}/projects/barlens`, { redirect: "manual" });
  assert.ok([301, 308].includes(redirect.status));
  assert.match(redirect.headers.get("location"), /#experience$/);
});

test("homepage shows the current MSc GPA and full-time availability", async () => {
  const { response, text } = await fetchText("/");
  assert.equal(response.status, 200);
  assert.match(text, /3\.77\/4/);
  assert.doesNotMatch(text, /3\.63\/4/);
  assert.match(text, /Open to full-time roles/);
});

test("homepage sections follow the recruiter-first order", async () => {
  const { text } = await fetchText("/");
  const order = ["projects", "experience", "education", "research", "skills", "blog", "fit-check", "contact"].map((id) =>
    text.indexOf(`<section id="${id}"`)
  );
  order.forEach((position, i) => assert.ok(position > 0, `section ${i} renders`));
  for (let i = 1; i < order.length; i++) assert.ok(order[i] > order[i - 1], "sections are in order");
});

test("selected projects show one visual card at a time with direct demo links", async () => {
  const { text } = await fetchText("/");
  const start = text.indexOf('<section id="projects"');
  const section = text.slice(start, text.indexOf("</section>", start));
  assert.equal((section.match(/class="card project-spotlight"/g) || []).length, 6);
  assert.match(section, /Previous project/);
  assert.match(section, /Next project/);
  assert.match(section, /Show PDot/);
  assert.match(section, /rcc-demo.png/);
  assert.match(section, /Simulated demo/);
  assert.match(section, /All projects/);
});

test("floating Role Fit Check button links straight to the section", async () => {
  const { text } = await fetchText("/");
  assert.match(text, /class="assistant-fab"[^>]*href="\/#fit-check"|href="\/#fit-check"[^>]*class="assistant-fab"/);
  assert.match(text, /Role Fit Check/);
  assert.doesNotMatch(text, /Recruiter Bot|Recruiter Fit Assistant/);
});

test("recruiter assistant offers full-time roles plus a custom role", async () => {
  const { text } = await fetchText("/");
  const start = text.indexOf("assistant-select");
  const end = text.indexOf("</select>", start);
  const select = text.slice(start, end);
  assert.ok(start >= 0 && end > start, "role select is rendered");
  assert.doesNotMatch(select, /Intern/);
  assert.match(select, /Custom role/);
});

test("projects page has category filters and interactive how-it-works", async () => {
  const list = await fetchText("/projects");
  assert.match(list.text, /filter-chip/);
  assert.match(list.text, /Applied AI &amp; Agents/);

  const detail = await fetchText("/projects/synapse-ai");
  assert.match(detail.text, /class="pipeline"/);
  assert.match(detail.text, /Teacher review/);

  const autograder = await fetchText("/projects/autograder");
  assert.match(autograder.text, /video-facade/);
});

test("blog posts render interactive charts and pipelines", async () => {
  const { response, text } = await fetchText("/blog/jssp-constraint-serialization-notes");
  assert.equal(response.status, 200);
  assert.match(text, /class="chart"/);
  assert.match(text, /9,525/);
  assert.match(text, /class="pipeline"/);
  assert.doesNotMatch(text, /language-chart|language-pipeline/);
});

test("ChatPDF matches the resume", async () => {
  const { response, text } = await fetchText("/projects/chatpdf-ai");
  assert.equal(response.status, 200);
  assert.match(text, /LangChain/);
  assert.match(text, /FAISS/);
  assert.match(text, /OpenAI Agents SDK/);
  assert.match(text, /80% accuracy on a manual test set/);
});

test("TTC project exposes the verified repository and the dashboard demo", async () => {
  const { response, text } = await fetchText("/projects/ttc-interactive-dashboard");

  assert.equal(response.status, 200);
  assert.match(text, />TTC Pulse</);
  assert.match(text, /1 million\+/);
  assert.doesNotMatch(text, /1,004,682/);
  assert.match(text, /route|station/i);
  assert.match(text, /\/go\/project\/ttc-interactive-dashboard\/github/);
  assert.match(text, /\/go\/project\/ttc-interactive-dashboard\/demo/);
});

test("TTC Pulse dashboard is prerendered and the project's demo link redirects to it", async () => {
  const demo = await fetchText("/demos/ttc-pulse");
  assert.equal(demo.response.status, 200);
  assert.match(demo.text, /TTC Pulse/);
  assert.match(demo.text, /Peak hours/);
  assert.match(demo.text, /723,518/);
  assert.match(demo.text, /Awais built the original Streamlit chat/);
  assert.match(demo.text, /Muhammad Asad/);
  assert.match(demo.text, />Explore</);

  const redirect = await fetch(`${baseUrl}/go/project/ttc-interactive-dashboard/demo`, { redirect: "manual" });
  assert.equal(redirect.status, 302);
  assert.equal(new URL(redirect.headers.get("location"), baseUrl).pathname, "/demos/ttc-pulse");

  // The live route depends on the TTC feeds, so it may fail. It must never return HTML or crash.
  const live = await fetch(`${baseUrl}/api/ttc-pulse/live`);
  assert.ok([200, 502].includes(live.status), `live route status ${live.status}`);
  const snapshot = await live.json();
  assert.ok(Array.isArray(snapshot.errors));
  if (live.status === 200) assert.ok(snapshot.alerts || snapshot.vehicles, "live route returns alerts or vehicles");
});

test("TTC Pulse explorer serves the historical rows for a route, a station and a line", async () => {
  for (const [file, count] of [["bus-32", 20691], ["subway-kennedy-station", 11939], ["subway-line-1", 117640]]) {
    const response = await fetch(`${baseUrl}/demos/ttc-pulse/explorer/${file}.json`);
    assert.equal(response.status, 200);
    const { rows, causes, directions } = await response.json();
    assert.equal(rows.length, count);
    assert.ok(rows.every(([date, hour, cause, , direction]) =>
      date >= 20140101 && date <= 20260131 &&
      (hour === null || hour >= 0 && hour <= 23) &&
      typeof causes[cause] === "string" && typeof directions[direction] === "string"
    ));
  }
});

test("TTC Pulse Ask tab and chat route reject bad input and answer off-topic text from the index", async () => {
  const demo = await fetchText("/demos/ttc-pulse");
  assert.match(demo.text, />Ask</);

  const post = (body) => fetch(`${baseUrl}/api/ttc-pulse/chat`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const short = await post({ question: "hi", mode: "bus" });
  assert.equal(short.status, 400);
  assert.equal((await short.json()).error.code, "bad_length");
  const badMode = await post({ question: "Which route is worst?", mode: "ferry" });
  assert.equal(badMode.status, 400);

  const vote = await fetch(`${baseUrl}/api/ttc-pulse/chat/feedback`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ requestId: "x", vote: "up" }) });
  assert.equal(vote.status, 400);

  // The Turnstile check blocks a request with no token. The eval key skips it, so the index answer is checked only when CHAT_EVAL_KEY is set.
  const blocked = await post({ question: "asdfgh qwerty zxcv", mode: "bus" });
  if (!process.env.CHAT_EVAL_KEY) {
    assert.ok([200, 403].includes(blocked.status), `chat returned ${blocked.status}`);
    if (blocked.status === 403) assert.equal((await blocked.json()).error.code, "turnstile");
    return;
  }

  // Random letters match nothing in the corpus, so the answer comes from the index with no model call.
  const none = await fetch(`${baseUrl}/api/ttc-pulse/chat`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-chat-eval": process.env.CHAT_EVAL_KEY },
    body: JSON.stringify({ question: "asdfgh qwerty zxcv", mode: "bus" })
  });
  assert.equal(none.status, 200);
  assert.match(none.headers.get("content-type"), /text\/event-stream/);
  const stream = await none.text();
  assert.match(stream, /event: meta/);
  assert.match(stream, /"route":"none"/);
  assert.match(stream, /I do not have that in the TTC Pulse data/);
  assert.match(stream, /event: done/);

});

test("resume route serves the current PDF asset", async () => {
  const redirect = await fetch(`${baseUrl}/go/resume`, { redirect: "manual" });
  assert.equal(redirect.status, 302);
  assert.equal(new URL(redirect.headers.get("location")).pathname, "/assets/Om_Resume.pdf");
  assert.equal(new URL(redirect.headers.get("location")).search, "?v=2026-11-19");

  const resume = await fetch(`${baseUrl}/assets/Om_Resume.pdf`);
  assert.equal(resume.status, 200);
  assert.equal(resume.headers.get("content-type"), "application/pdf");
  assert.ok((await resume.arrayBuffer()).byteLength > 20_000, "resume PDF is not an empty placeholder");
});

test("downloadable resume contains the current Canadian facts", () => {
  const extracted = spawnSync("pdftotext", ["public/assets/Om_Resume.pdf", "-"], {
    cwd: new URL("..", import.meta.url),
    encoding: "utf8"
  });

  assert.equal(extracted.status, 0, extracted.stderr);
  const text = extracted.stdout.replace(/[\u2010-\u2015\u2212\uFE58\uFE63\uFF0D]/g, "-");
  assert.match(text, /\+1 437-212-3702/);
  assert.match(text, /Applied AI Engineer/);
  assert.match(text, /Jun 2026 - Nov 2026/);
  assert.match(text, /BarLens, Toronto/);

  assert.match(text, /64%/);
  assert.match(text, /LangSmith/);
  assert.match(text, /10k concurrent users/);
  assert.match(text, /Aug 2024 - Aug 2025/);
  assert.match(text, /Data Engineering Intern/);
  assert.match(text, /Uarra, Nigeria \(Remote\)/);

  assert.doesNotMatch(text, /Dec 2024 - Aug 2025/);
  assert.match(text, /Remote Codex Control/);
  assert.match(text, /Specialization in Artificial Intelligence/);
  assert.doesNotMatch(text, /\+91|Gandhinagar, Gujarat|Final-year/);
});


test("resume project updates preserve ownership, methods and dataset grain", async () => {
  const pdot = await fetchText("/projects/pdot");
  assert.equal(pdot.response.status, 200);
  assert.match(pdot.text, /OAuth with PKCE/);
  assert.match(pdot.text, /Hash-pinned tool schemas/);
  assert.match(pdot.text, /pgvector/);
  const legal = await fetchText("/projects/legal-clarity");
  assert.match(legal.text, /fuzzy matching/);
  assert.match(legal.text, /English-to-Hindi/);
  assert.doesNotMatch(legal.text, /I fine-tuned transformer/);
  const remote = await fetchText("/projects/remote-codex-control");
  assert.match(remote.text, /JSON-RPC/);
  assert.match(remote.text, /idempotent approval callbacks/);
  const ttc = await fetchText("/projects/ttc-interactive-dashboard");
  assert.match(ttc.text, /SHA-256/);
  assert.match(ttc.text, /1,111,831/);
  assert.match(ttc.text, /1,086,378/);
  const homepage = await fetchText("/");
  assert.match(homepage.text, /250 rows/);
  assert.match(homepage.text, /4,096-token context window/);
});
