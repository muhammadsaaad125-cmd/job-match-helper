/* Reads PDF, Word and text files inside the browser. Nothing is uploaded. */
(function () {
  const MAX_BYTES = 10 * 1024 * 1024;
  const loaded = {};

  // Libraries load only when needed, from this project's own vendor folder.
  function load(src) {
    loaded[src] ||= new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = () => {
        delete loaded[src];
        script.remove();
        reject(new Error("A file from the vendor folder is missing, so this CV cannot be read. Paste the text instead."));
      };
      document.head.append(script);
    });
    return loaded[src];
  }

  async function readPdf(data) {
    await load("vendor/pdf.min.js");
    // Loading the worker as a script lets this work when index.html is opened directly.
    await load("vendor/pdf.worker.min.js");
    // Keep isEvalSupported false: it blocks a known pdf.js security problem (CVE-2024-4367).
    const task = pdfjsLib.getDocument({ data, isEvalSupported: false });
    try {
      const pdf = await task.promise;
      const pages = [];
      for (let n = 1; n <= pdf.numPages; n++) {
        const content = await (await pdf.getPage(n)).getTextContent();
        pages.push(content.items.map((i) => i.str + (i.hasEOL ? "\n" : "")).join(""));
      }
      return pages.join("\n");
    } catch (error) {
      if (error.name === "PasswordException") throw new Error("This PDF has a password. Remove it or paste the text instead.");
      throw new Error("This PDF could not be read. Paste the text instead.");
    } finally {
      task.destroy();
    }
  }

  async function readDocx(arrayBuffer) {
    await load("vendor/mammoth.browser.min.js");
    try {
      return (await mammoth.extractRawText({ arrayBuffer })).value;
    } catch {
      throw new Error("This Word file could not be read. Paste the text instead.");
    }
  }

  async function readFile(file) {
    const type = file.name.split(".").pop().toLowerCase();
    if (type === "doc") throw new Error("Old .doc files are not supported. Save it as .docx or PDF first.");
    if (!["pdf", "docx", "txt"].includes(type)) throw new Error("Choose a PDF, .docx or .txt file.");
    if (file.size > MAX_BYTES) throw new Error("This file is larger than 10 MB. Choose a smaller one.");

    let text;
    if (type === "txt") text = await file.text();
    else {
      const data = await file.arrayBuffer();
      text = type === "pdf" ? await readPdf(data) : await readDocx(data);
    }
    text = text.replace(/\n{3,}/g, "\n\n").trim();
    if (!text) throw new Error("No text was found. The file may be a scan, so paste the text instead.");
    return text;
  }

  window.FileReaderHelper = { readFile };
})();
