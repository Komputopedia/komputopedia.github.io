// Pages read, worked out from an ayat range in the Madani mushaf (604 pages).
import test from "node:test";
import assert from "node:assert/strict";
import * as Q from "./quran.js";

test("page of an ayat", () => {
  assert.equal(Q.pageOf(1, 1), 1);
  assert.equal(Q.pageOf(2, 6), 3);
  assert.equal(Q.pageOf(67, 1), 562);
  assert.equal(Q.pageOf(114, 6), 604);
});

test("whole pages count as whole pages", () => {
  // Al-Mulk 1-12 is page 562, 13-26 page 563, 27-30 start of page 564
  assert.equal(Q.pagesRead({ surah: 67, from: 1, to: 12 }), 1);
  assert.equal(Q.pagesRead({ surah: 67, from: 1, to: 26 }), 2);
  assert.equal(Q.pagesRead({ surah: 1, from: 1, to: 7 }), 1);
});

test("part of a page counts as its share of that page's ayat", () => {
  assert.ok(Math.abs(Q.pagesRead({ surah: 67, from: 1, to: 6 }) - 0.5) < 1e-9);
  assert.ok(Q.pagesRead({ surah: 67, from: 13, to: 30 }) > 1 && Q.pagesRead({ surah: 67, from: 13, to: 30 }) < 2);
});

test("rounded to the activity's step, never zero", () => {
  assert.equal(Q.roundPages(0.1, 0.5), 0.5);
  assert.equal(Q.roundPages(1.3, 0.5), 1.5);
  assert.equal(Q.roundPages(1.2, 0.5), 1);
  assert.equal(Q.roundPages(1.6, 1), 2);
  assert.equal(Q.roundPages(0.2, 1), 1);
});

test("ayat count of a range", () => {
  assert.equal(Q.ayatIn({ surah: 67, from: 13, to: 30 }), 18);
  assert.equal(Q.ayatIn(null), 0);
});
