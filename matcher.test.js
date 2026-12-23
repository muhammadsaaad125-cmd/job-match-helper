const test = require("node:test");
const assert = require("node:assert/strict");
const m = require("../src/matcher.js");

const names = (text) => m.findSkills(text).map((s) => s.name);

test("finds skills by alias and whole word", () => {
  assert.deepEqual(names("Used Auto CAD and C++ daily"), ["AutoCAD", "C++"]);
  assert.deepEqual(names("JavaScript"), ["JavaScript"]);
});

test("does not confuse ordinary words with skills", () => {
  assert.deepEqual(names("You will excel here and react quickly on ice"), []);
});

test("essential skills count double", () => {
  const job = "Essential:\n- AutoCAD\n- Revit\n\nDesirable:\n- Python";
  const r = m.analyse("AutoCAD", job);
  assert.equal(r.score, 40);
  assert.deepEqual(r.matched, ["AutoCAD"]);
  assert.deepEqual(r.missingEssential, ["Revit"]);
  assert.deepEqual(r.missingOptional, ["Python"]);
});

test("handles essential and desirable on one line", () => {
  const r = m.analyse("", "You must know AutoCAD. Revit is desirable.");
  assert.deepEqual(r.missingEssential, ["AutoCAD"]);
  assert.deepEqual(r.missingOptional, ["Revit"]);
});

test("gives no score when no listed skill is found", () => {
  assert.equal(m.analyse("baker", "We need a baker").score, null);
});

test("detects sponsorship wording", () => {
  const cases = {
    "Visa sponsorship is available.": "offered",
    "We can sponsor a Skilled Worker visa.": "offered",
    "We are unable to offer visa sponsorship.": "not_offered",
    "Sponsorship is not available for this role.": "not_offered",
    "We don’t sponsor visas.": "not_offered",
    "You must have the right to work in the UK.": "check",
    "Great pension.": "not_mentioned"
  };
  for (const [text, expected] of Object.entries(cases)) assert.equal(m.detectSponsorship(text), expected, text);
});

test("reads years of experience", () => {
  assert.equal(m.requiredYears("At least 3+ years of site experience"), 3);
  assert.equal(m.requiredYears("2-4 years' experience"), 2);
  assert.equal(m.requiredYears("Founded 50 years ago"), null);
});

test("cover letter uses only matched skills and marks gaps", () => {
  const letter = m.coverLetter({ name: "A", title: "", company: "B Ltd", matched: ["Revit", "Site supervision"] });
  assert.match(letter, /Revit and site supervision/);
  assert.match(letter, /\[job title\]/);
});
