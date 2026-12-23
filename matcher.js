/* Matching logic. No browser code here, so it can be tested with Node. */
(function (root) {
  const isNode = typeof module !== "undefined" && module.exports;
  const DEFAULT_SKILLS = isNode ? require("./skills.js") : root.JOB_SKILLS;

  const STOPWORDS = new Set((
    "about above across after all also and any are based been being benefits both but can candidate candidates " +
    "company could day days each ensure every excellent experience for from full good great have help her his hours " +
    "include includes including into its job join like looking make may more most must need new not offer one only " +
    "opportunity other our out over part people per please position provide required requirements role salary she " +
    "should skills some strong such support team than that the their them then there these they this those through " +
    "time under use using very want was well were what when where which while who will with within work working " +
    "would year years you your apply ability able knowledge essential desirable preferred responsibilities"
  ).split(" "));

  const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  function hasTerm(text, alias) {
    const exact = alias.startsWith("=");
    const term = escapeRegex(exact ? alias.slice(1) : alias).replace(/ /g, "\\s+");
    // Not \b, because that fails on names such as "C++" and "C#".
    return new RegExp("(?<![A-Za-z0-9])" + term + "(?![A-Za-z0-9+#])", exact ? "" : "i").test(text);
  }

  function findSkills(text, skills = DEFAULT_SKILLS) {
    return skills.filter((s) => s.aliases.some((a) => hasTerm(text, a)));
  }

  /* Splits an advert into essential and "nice to have" text. */
  function splitJob(text) {
    const optionalHint = /\b(desirable|nice[ -]to[ -]have|preferred|preferable|advantageous|bonus|a plus)\b/i;
    const essentialHeading = /\b(essential|requirements?|required|must[ -]have|responsibilities|duties|about|what you)\b/i;
    const essential = [];
    const optional = [];
    let inOptional = false;
    for (const raw of text.split(/\r?\n/)) {
      const line = raw.trim();
      const isHeading = line.length > 0 && line.length < 50 && !/^[-*•]/.test(line) && !/[.,;]$/.test(line);
      if (isHeading && optionalHint.test(line) && line.split(/\s+/).length <= 5) {
        inOptional = true;
        continue;
      }
      if (isHeading && essentialHeading.test(line)) inOptional = false;
      if (inOptional) {
        optional.push(line);
        continue;
      }
      // One line can hold both kinds, so check it sentence by sentence.
      for (const sentence of line.split(/(?<=[.;!?])\s+/)) {
        (optionalHint.test(sentence) ? optional : essential).push(sentence);
      }
    }
    return { essential: essential.join("\n"), optional: optional.join("\n") };
  }

  /* Returns "offered", "not_offered", "check" or "not_mentioned". */
  function detectSponsorship(text) {
    const t = text.replace(/[’]/g, "'").replace(/\s+/g, " ");
    const no = [
      /\b(no|not|cannot|can't|unable to|don't|doesn't|won't|without)\b[^.!?]{0,60}\bsponsor/i,
      /\bsponsor(ship)?\b[^.!?]{0,40}\b(not|unavailable|isn't|cannot|can't)\b/i
    ];
    const yes = [
      /\bsponsor(ship)?\b[^.!?]{0,40}\b(available|offered|provided|considered|possible)\b/i,
      /\b(offer|provide|can|able to|will|happy to)\b[^.!?]{0,30}\bsponsor/i
    ];
    if (no.some((r) => r.test(t))) return "not_offered";
    if (yes.some((r) => r.test(t))) return "offered";
    if (/\bsponsor(ship)?\b|\bright to work\b|\bwork permit\b|\bwork authori[sz]ation\b/i.test(t)) return "check";
    return "not_mentioned";
  }

  function requiredYears(text) {
    const found = [...text.matchAll(/\b(\d{1,2})\s*(?:\+|(?:-|–|to)\s*\d{1,2})?\s*years?\b[^.\n]{0,40}\bexperience\b/gi)];
    return found.length ? Math.max(...found.map((m) => Number(m[1]))) : null;
  }

  /* Words the advert repeats that the CV never uses. Helps with jobs outside the skill list. */
  function missingKeywords(job, cv, limit = 8) {
    const words = (t) => t.toLowerCase().match(/[a-z][a-z-]{3,}/g) || [];
    const cvWords = new Set(words(cv));
    const counts = new Map();
    for (const w of words(job)) {
      if (!STOPWORDS.has(w) && !cvWords.has(w)) counts.set(w, (counts.get(w) || 0) + 1);
    }
    return [...counts].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, limit).map(([w]) => w);
  }

  function analyse(cv, job, skills = DEFAULT_SKILLS) {
    const parts = splitJob(job);
    const essential = findSkills(parts.essential, skills);
    const optional = findSkills(parts.optional, skills).filter((s) => !essential.includes(s));
    const inCv = new Set(findSkills(cv, skills));
    const names = (list) => list.map((s) => s.name);

    // Essential skills count double.
    const total = essential.length * 2 + optional.length;
    const got = essential.filter((s) => inCv.has(s)).length * 2 + optional.filter((s) => inCv.has(s)).length;

    return {
      score: total ? Math.round((got / total) * 100) : null,
      skillsFound: essential.length + optional.length,
      matched: names([...essential, ...optional].filter((s) => inCv.has(s))),
      missingEssential: names(essential.filter((s) => !inCv.has(s))),
      missingOptional: names(optional.filter((s) => !inCv.has(s))),
      missingKeywords: missingKeywords(job, cv),
      sponsorship: detectSponsorship(job),
      years: requiredYears(job)
    };
  }

  function joinList(items) {
    if (items.length < 2) return items.join("");
    return items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
  }

  /* Lower-cases ordinary phrases mid-sentence but keeps names such as Revit or Power BI. */
  function inSentence(skill) {
    const ordinary = /^[A-Z][a-z-]+ [a-z]/.test(skill) ||
      /^(Surveying|Highways|Geotechnics|Communication|Teamwork|Leadership)$/.test(skill);
    return ordinary ? skill[0].toLowerCase() + skill.slice(1) : skill;
  }

  /* Only mentions skills that are in the CV. Gaps are left in [brackets] for the user. */
  function coverLetter({ name, title, company, matched }) {
    const top = matched.slice(0, 4).map(inSentence);
    const skillsLine = top.length
      ? `My CV shows experience relevant to this role, including ${joinList(top)}.`
      : "[Describe the experience you have that fits this role.]";
    const example = top.length
      ? `[Give one real example of using ${top[0]}: the project, what you did and the result.]`
      : "[Give one real example: the project, what you did and the result.]";
    return [
      "Dear Hiring Manager,",
      `I am applying for the ${title || "[job title]"} position at ${company || "[company]"}.`,
      skillsLine,
      example,
      `I am interested in ${company || "[company]"} because [give one specific reason, such as a project or value].`,
      "Thank you for your time. I would welcome the chance to discuss the role.",
      `Kind regards,\n${name || "[your name]"}`
    ].join("\n\n");
  }

  const api = { analyse, coverLetter, detectSponsorship, findSkills, requiredYears, splitJob };
  if (isNode) module.exports = api;
  else root.JobMatcher = api;
})(typeof window !== "undefined" ? window : globalThis);
