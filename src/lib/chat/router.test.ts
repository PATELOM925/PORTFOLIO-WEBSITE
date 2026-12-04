import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import type { Mode } from "./corpus";
import { resolveEntities } from "./resolve";
import { retrieve } from "./retrieve";
import { CircuitBreaker, complexity, decideRoute, pickFastRoute, SOL_THRESHOLD } from "./router";

function routeOf(question: string, mode: Mode, allowed = true, visitor?: string) {
  const retrieval = retrieve(question, mode, resolveEntities(question, mode), { budget: 3000 });
  const score = complexity(retrieval, question);
  return { score, route: decideRoute({ empty: retrieval.empty, complexity: score, live: retrieval.facets.live, escalationAllowed: () => allowed, visitor }) };
}

test("random letters route to none", () => {
  assert.equal(routeOf("asdfgh", "bus").route, "none");
});

test("simple questions split evenly between haiku and luna by visitor id", () => {
  for (const q of ["Which bus route has the most delay events?", "Compare routes 32 and 52.", "What is k for subway stations?"]) {
    assert.equal(routeOf(q, "bus", true, "v0").route, "haiku", q);
    assert.equal(routeOf(q, "bus", true, "v1").route, "luna", q);
  }
  assert.equal(pickFastRoute("v0"), "haiku");
  assert.equal(pickFastRoute("v1"), "luna");
});

test("a five-entity comparison with a year routes to sonnet", () => {
  const q = "Compare routes 32, 52, 29, 36 and 54 on delay events in 2023. For each route, name the cause with the most events, and explain what the difference means for riders.";
  const { score, route } = routeOf(q, "bus");
  assert.ok(score >= SOL_THRESHOLD, `complexity ${score}`);
  assert.equal(route, "sonnet");
});

test("a hard question goes to the fast model when escalation is not allowed", () => {
  const q = "Compare routes 32, 52, 29, 36 and 54 on delay events in 2023. For each route, name the cause with the most events, and explain what the difference means for riders.";
  assert.equal(routeOf(q, "bus", false, "v0").route, "haiku");
  assert.equal(routeOf(q, "bus", false, "v1").route, "luna");
});

test("a live question never routes to sonnet", () => {
  assert.equal(decideRoute({ empty: false, complexity: 6, live: true, escalationAllowed: () => true, visitor: "v0" }), "haiku");
});

test("escalation is checked only for hard questions", () => {
  let calls = 0;
  decideRoute({ empty: false, complexity: 1, live: false, escalationAllowed: () => (calls++, true) });
  assert.equal(calls, 0);
});

test("the traffic file sends 2 or fewer of 200 questions to sonnet", () => {
  const traffic = JSON.parse(fs.readFileSync(path.join(process.cwd(), "scripts/ttc-chat-traffic.json"), "utf8")) as { items: { question: string; mode: Mode }[] };
  assert.equal(traffic.items.length, 200);
  const escalated = traffic.items.filter((item) => routeOf(item.question, item.mode).route === "sonnet");
  assert.ok(escalated.length <= 2, `${escalated.length} to sonnet: ${escalated.map((s) => s.question).join(" | ")}`);
  assert.ok(escalated.length >= 1, "the hard items reach sonnet");
});

test("the circuit opens after 3 failures in 60 s and closes after 60 s", () => {
  let t = 0;
  const breaker = new CircuitBreaker(3, 60_000, 60_000, () => t);
  breaker.fail("anthropic");
  t = 10_000;
  breaker.fail("anthropic");
  assert.equal(breaker.isOpen("anthropic"), false);
  t = 20_000;
  breaker.fail("anthropic");
  assert.equal(breaker.isOpen("anthropic"), true);
  assert.equal(breaker.isOpen("openai"), false);
  t = 80_001;
  assert.equal(breaker.isOpen("anthropic"), false);
});

test("old failures leave the window", () => {
  let t = 0;
  const breaker = new CircuitBreaker(3, 60_000, 60_000, () => t);
  breaker.fail("openai");
  breaker.fail("openai");
  t = 61_000;
  breaker.fail("openai");
  assert.equal(breaker.isOpen("openai"), false);
});
