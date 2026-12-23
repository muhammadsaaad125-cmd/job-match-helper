(function () {
  const $ = (id) => document.getElementById(id);
  const SPONSORSHIP = {
    offered: "The advert suggests visa sponsorship is available. Confirm with the employer.",
    not_offered: "The advert suggests visa sponsorship is not offered.",
    check: "The advert mentions sponsorship or the right to work, but it is unclear. Read that part carefully.",
    not_mentioned: "Visa sponsorship is not mentioned. Ask the employer if you need it."
  };

  function fillList(id, items, emptyText) {
    const list = $(id);
    list.replaceChildren();
    for (const text of items.length ? items : [emptyText]) {
      const li = document.createElement("li");
      li.textContent = text;
      if (!items.length) li.className = "empty";
      list.append(li);
    }
  }

  let latestFile = 0;
  $("cv-file").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const id = ++latestFile;
    $("file-status").textContent = "Reading " + file.name + "...";
    let message;
    try {
      const text = await FileReaderHelper.readFile(file);
      if (id !== latestFile) return;
      $("cv").value = text;
      message = "CV text added. Check it above, because columns and tables can come out in the wrong order.";
    } catch (error) {
      message = error.message;
    }
    if (id === latestFile) $("file-status").textContent = message;
    event.target.value = ""; // lets the same file be chosen again
  });

  $("form").addEventListener("submit", (event) => {
    event.preventDefault();
    const cv = $("cv").value.trim();
    const job = $("job").value.trim();
    if (!cv || !job) {
      $("error").textContent = "Paste both your CV and the job description.";
      return;
    }
    $("error").textContent = "";

    const r = JobMatcher.analyse(cv, job);
    $("score").textContent = r.score === null ? "No score" : r.score + "%";
    $("score-note").textContent = r.score === null
      ? "No skills from our list were found in this advert. Use the repeated words below instead."
      : `Based on ${r.skillsFound} skill${r.skillsFound === 1 ? "" : "s"} found in the advert. Essential skills count double.`;
    fillList("matched", r.matched, "None found");
    fillList("missing", r.missingEssential, "None found");
    fillList("optional", r.missingOptional, "None found");
    fillList("keywords", r.missingKeywords, "None found");
    $("sponsorship").textContent = SPONSORSHIP[r.sponsorship];
    $("years").textContent = r.years === null
      ? "No years of experience stated."
      : `The advert mentions ${r.years} or more years of experience.`;
    $("letter").value = JobMatcher.coverLetter({
      name: $("name").value.trim(),
      title: $("title").value.trim(),
      company: $("company").value.trim(),
      matched: r.matched
    });
    $("results").hidden = false;
    $("results").scrollIntoView();
  });

  $("copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText($("letter").value);
      $("copy-status").textContent = "Copied";
    } catch {
      $("letter").select();
      $("copy-status").textContent = "Press Ctrl+C or Cmd+C to copy";
    }
  });
})();
