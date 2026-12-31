import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { copyrightYears, renderUceCopyrightFallback } from "../src/lib/copyright-years.mjs";

const cases = [
  [
    "2025-12-31T23:59:59Z",
    "2026"
  ],
  [
    "2026-01-01T00:00:00Z",
    "2026"
  ],
  [
    "2026-12-31T23:59:59.999Z",
    "2026"
  ],
  [
    "2027-01-01T00:00:00Z",
    "2026–2027"
  ],
  [
    "2028-01-01T00:00:00Z",
    "2026–2028"
  ],
  [
    "2030-06-01T12:00:00Z",
    "2026–2030"
  ],
  [
    "2027-01-01T02:00:00+05:30",
    "2026"
  ]
];
for (const [iso, expected] of cases) {
  test(`copyright years at ${iso}`, () => {
    assert.equal(copyrightYears(new Date(iso)), expected);
  });
}

test("public copyright notice uses the shared year helper", () => {
  const source = readFileSync(new URL("../src/pages/LandingPage.tsx", import.meta.url), "utf8");
  assert.ok(source.includes("Ryzova UCE™ — Copyright © {copyrightYears()} Ryzova — Licensed under MPL 2.0"));
});

test("built static UCE fallback preserves license and original numeric metadata", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const built = renderUceCopyrightFallback(html, new Date("2027-01-01T00:00:00Z"));
  assert.ok(built.includes("Ryzova UCE™ — Copyright © 2026–2027 Ryzova — Licensed under MPL 2.0"));
  assert.ok(built.includes('"copyrightYear": 2026'));
  assert.equal(renderUceCopyrightFallback(html, new Date("2026-12-31T23:59:59Z")), html);
  assert.throws(() => renderUceCopyrightFallback("<html></html>"), /exactly one/);
});
