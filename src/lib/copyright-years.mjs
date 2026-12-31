// Keep the founding copyright year and extend the range at the UTC year boundary.
export function copyrightYears(now = new Date()) {
  const startYear = 2026;
  const year = Math.max(startYear, now.getUTCFullYear());
  return year === startYear ? String(startYear) : `${startYear}–${year}`;
}

// Refresh only the built no-script notice; original copyright metadata stays intact.
export function renderUceCopyrightFallback(html, now = new Date()) {
  const original = "Ryzova UCE™ — Copyright © 2026 Ryzova — Licensed under MPL 2.0";
  if (html.split(original).length !== 2) {
    throw new Error("Expected exactly one UCE static copyright notice");
  }
  return html.replace(original, `Ryzova UCE™ — Copyright © ${copyrightYears(now)} Ryzova — Licensed under MPL 2.0`);
}
