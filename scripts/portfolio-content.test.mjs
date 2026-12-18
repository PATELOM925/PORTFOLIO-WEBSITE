import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import test from "node:test";

const baseUrl = process.env.PORTFOLIO_BASE_URL || "http://127.0.0.1:3100";

async function fetchText(path, options) {
  const response = await fetch(`${baseUrl}${path}`, options);
  return { response, text: await response.text() };
}

test("homepage presents the streamlined recruiter-first Canada profile", async () => {
  const { response, text } = await fetchText("/");

  assert.equal(response.status, 200);
  assert.match(text, /Applied AI/);
  assert.match(text, /Aug 2026/);
  assert.match(text, /\+1 437-212-3702/);
  assert.match(text, /BarLens, Toronto/);
  assert.match(text, /Resume \(PDF\)/);
  assert.match(text, /Open to full-time roles in Canada/);
  // Prominent Resume (PDF) button appears in both top nav and hero.
  assert.ok((text.match(/Resume \(PDF\)/g) || []).length >= 2, "Resume (PDF) appears in nav and hero");
  // Role Fit Check and floating assistant are removed from the homepage.
  assert.doesNotMatch(text, /id="fit-check"|assistant-fab|assistant-select|Role Fit Check/);
});

test("selected projects shows Synapse AI fourth and All Projects fifth", async () => {
  const { response, text } = await fetchText("/");
  assert.equal(response.status, 200);
  const start = text.indexOf('<section id="projects"');
  const selected = text.slice(start, text.indexOf("</section>", start));
  assert.equal((selected.match(/class="card project-spotlight/g) || []).length, 5);
  const titles = ["TTC Pulse", "PDot", "Remote Codex Control", "Synapse AI", "All Projects"];
  let previous = -1;
  for (const title of titles) {
    const position = selected.indexOf(title);
    assert.ok(position > previous, `${title} appears in order`);
    previous = position;
  }
  assert.match(selected, /Show All Projects/);
  assert.match(selected, /View all (?:<!-- -->)?\d+(?:<!-- -->)? projects/);
  assert.match(text, /class="hero-social-icons"/);
  assert.match(text, /title="Gmail"/);
  assert.match(text, /title="GitHub"/);
  assert.match(text, /title="LinkedIn"/);
  assert.match(text, /title="Kaggle"/);
  assert.match(selected, /Previous project/);
  assert.match(selected, /Next project/);
  assert.match(selected, /rcc-demo\.png/);
  assert.match(selected, /edsynapse-homepage\.webp/);
  assert.match(selected, /\/go\/project\/synapse-ai\/website/);
  assert.match(selected, /All projects/);
  assert.match(selected, /Helps Toronto riders see where and when/);
  assert.match(selected, /Find answers across your documents, tasks, and project notes/);
  assert.match(selected, /Keep control of your coding agent when you step away from your desk/);
  assert.match(selected, /Study from your own course materials/);
  assert.match(selected, /from forecasting driver pay to sorting waste with a robotic arm/);
  assert.doesNotMatch(selected, /—|served as a static dashboard|open-weight models|multi-agent tutoring platform/i);
});

test("project catalog removes PixelVault and uses the exact Synapse AI name", async () => {
  const { response, text } = await fetchText("/projects");

  assert.equal(response.status, 200);
  assert.doesNotMatch(text, /PixelVault|image-processing-project/);
  assert.match(text, />Synapse AI</);
  assert.doesNotMatch(text, /Synapse AI:/);
  assert.match(text, /edsynapse-homepage\.webp/);
  assert.match(text, /\/go\/project\/synapse-ai\/website/);

  const website = await fetch(`${baseUrl}/go/project/synapse-ai/website`, { redirect: "manual" });
  assert.equal(website.status, 302);
  assert.equal(website.headers.get("location"), "https://www.edsynapse.com/");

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

test("experience matches the requested portfolio wording", async () => {
  const homepage = await fetchText("/");
  const projects = await fetchText("/projects");

  assert.equal(homepage.response.status, 200);
  assert.match(homepage.text, /BarLens, Toronto/);
  assert.match(homepage.text, /Jun 2026 - Nov 2026/);
  assert.match(homepage.text, /Built an AI-assisted hospitality-inventory application \(Next\.js, Supabase PostgreSQL\) live at 20\+ locations\./);
  assert.match(homepage.text, /Uarra, Nigeria \(Remote\)/);
  assert.doesNotMatch(homepage.text, /Zaza Technology|Sharperly/);
  assert.match(homepage.text, /Aug 2024 - Aug 2025/);
  assert.match(homepage.text, /Gave the product team route and usage analytics from raw API logs/);
  assert.match(homepage.text, /cutting? route-request latency 30-40%|cut route-request latency 30-40%/);
  assert.match(homepage.text, /Python, SQL, and Airflow ETL pipelines/);
  assert.match(homepage.text, /Data &amp; Backend<\/dt><dd>[^<]*Airflow/);
  assert.match(homepage.text, /over 94% success at 10k\+ concurrent users in simulated load tests/);
  assert.match(homepage.text, /daily usage and variance ledger/);
  assert.match(homepage.text, /daily ledger integrity across 20\+ live Ontario venues/);
  assert.match(homepage.text, /Resolved a 35-minute production database hang/);
  assert.match(homepage.text, /Reduced manual labeling effort by 64%/);
  assert.doesNotMatch(homepage.text, /1Pour|1,000 concurrent users|290 migrations|1,228 unit-test files|25 Playwright|\(7 PRs\)/);
  assert.match(homepage.text, /privacy-first AI assistants/);
  assert.match(homepage.text, /Data Engineering Intern/);
  assert.match(homepage.text, /Mar 2024 - Jul 2024/);
  assert.doesNotMatch(projects.text, /1Pour|Bar[Ll]ens/);
  assert.doesNotMatch(homepage.text, /\/go\/project\/barlens/);

  const redirect = await fetch(`${baseUrl}/projects/barlens`, { redirect: "manual" });
  assert.ok([301, 308].includes(redirect.status));
  assert.match(redirect.headers.get("location"), /#experience$/);
});

test("homepage sections follow the compact recruiter-first order", async () => {
  const { text } = await fetchText("/");
  const order = ["projects", "experience", "education", "skills", "contact"].map((id) =>
    text.indexOf(`<section id="${id}"`)
  );
  order.forEach((position, i) => assert.ok(position > 0, `section ${i} renders`));
  for (let i = 1; i < order.length; i++) assert.ok(order[i] > order[i - 1], "sections are in order");
  assert.doesNotMatch(text, /<section id="fit-check"/);
  assert.doesNotMatch(text, /<section id="certifications"/);
  assert.doesNotMatch(text, /<section id="extracurricular"/);
  assert.match(text, /class="edu-list"/);
  assert.match(text, /class="skills-list"/);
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
  const destination = new URL(redirect.headers.get("location"));
  assert.equal(destination.origin, new URL(baseUrl).origin);
  assert.equal(destination.pathname, "/assets/Om_Resume.pdf");
  assert.equal(destination.search, "?v=2026-12-17");

  const resume = await fetch(destination);
  assert.equal(resume.status, 200);
  assert.equal(resume.headers.get("content-type"), "application/pdf");
  const expected = readFileSync(new URL("../public/assets/Om_Resume.pdf", import.meta.url));
  const actual = Buffer.from(await resume.arrayBuffer());
  assert.ok(actual.equals(expected), "The served PDF matches the release asset");
});

test("downloadable resume contains the current Canadian facts", () => {
  const extracted = spawnSync("pdftotext", ["public/assets/Om_Resume.pdf", "-"], {
    cwd: new URL("..", import.meta.url),
    encoding: "utf8"
  });

  assert.equal(extracted.status, 0, extracted.stderr);
  assert.equal(extracted.stdout.split("\f").filter((page) => page.trim()).length, 2);
  const text = extracted.stdout.replace(/[\u2010-\u2015\u2212\uFE58\uFE63\uFF0D]/g, "-");
  assert.match(text, /\+1 437-212-3702/);
  assert.match(text, /Applied AI Engineer/);
  assert.match(text, /Jun 2026 - Nov 2026/);
  assert.match(text, /BarLens, Toronto/);
  assert.match(text, /Aug 2024 - Aug 2025/);
  assert.match(text, /Data Engineering Intern/);
  assert.match(text, /Uarra, Remote/);
  assert.match(text, /10k\+ concurrent users/);
  assert.doesNotMatch(text, /Dec 2024 - Aug 2025/);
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
  assert.match(homepage.text, /250-row native test set/);
});
