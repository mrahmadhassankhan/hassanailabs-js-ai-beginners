// Checks exercise 1. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { output } from "../_check.js";

const { out } = await output(import.meta.url);
const lines = out.trim().split("\n");

test("prints three lines", () => {
  assert.equal(lines.length, 3);
});

test("the lines start with Name:, City: and Goal:", () => {
  assert.ok(lines[0].startsWith("Name: "), "line 1 must start with Name: ");
  assert.ok(lines[1]?.startsWith("City: "), "line 2 must start with City: ");
  assert.ok(lines[2]?.startsWith("Goal: "), "line 3 must start with Goal: ");
});

test("every ____ blank is filled in", () => {
  assert.ok(!out.includes("____"), "a ____ blank is still in your output");
});
