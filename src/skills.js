/*
 * Skill list. To add a skill, add a line: { name, group, aliases }.
 * Aliases ignore upper/lower case. Start an alias with "=" to make it
 * case-sensitive (useful for words such as "Excel", which is also a verb).
 */
(function (root) {
  const SKILLS = [
    // Civil engineering: software
    { name: "AutoCAD", group: "Civil", aliases: ["autocad", "auto cad"] },
    { name: "Civil 3D", group: "Civil", aliases: ["civil 3d", "civil3d"] },
    { name: "Revit", group: "Civil", aliases: ["revit"] },
    { name: "BIM", group: "Civil", aliases: ["bim", "building information modelling", "building information modeling"] },
    { name: "Navisworks", group: "Civil", aliases: ["navisworks"] },
    { name: "ETABS", group: "Civil", aliases: ["etabs"] },
    { name: "SAP2000", group: "Civil", aliases: ["sap2000", "sap 2000"] },
    { name: "STAAD.Pro", group: "Civil", aliases: ["staad", "staad.pro", "staad pro"] },
    { name: "Tekla", group: "Civil", aliases: ["tekla"] },
    { name: "MicroDrainage / InfoDrainage", group: "Civil", aliases: ["microdrainage", "micro drainage", "infodrainage"] },
    { name: "GIS", group: "Civil", aliases: ["gis", "arcgis", "qgis"] },
    { name: "Primavera P6", group: "Civil", aliases: ["primavera", "p6"] },
    { name: "Microsoft Project", group: "Civil", aliases: ["microsoft project", "ms project"] },

    // Civil engineering: practice
    { name: "Site supervision", group: "Civil", aliases: ["site supervision", "site supervisor", "supervising site", "site management"] },
    { name: "Setting out", group: "Civil", aliases: ["setting out", "setting-out"] },
    { name: "Surveying", group: "Civil", aliases: ["surveying", "total station", "topographic survey", "topographical survey"] },
    { name: "Structural design", group: "Civil", aliases: ["structural design", "structural analysis"] },
    { name: "Reinforced concrete", group: "Civil", aliases: ["reinforced concrete", "concrete works", "rebar"] },
    { name: "Eurocodes", group: "Civil", aliases: ["eurocode", "eurocodes"] },
    { name: "Drainage design", group: "Civil", aliases: ["drainage", "suds"] },
    { name: "Highways", group: "Civil", aliases: ["highways", "highway engineering", "highway design", "road design"] },
    { name: "Geotechnics", group: "Civil", aliases: ["geotechnical", "geotechnics", "ground investigation"] },
    { name: "Temporary works", group: "Civil", aliases: ["temporary works"] },
    { name: "Quality assurance", group: "Civil", aliases: ["quality assurance", "quality control", "qa/qc", "itp", "inspection and test plans"] },
    { name: "Quantity take-off", group: "Civil", aliases: ["quantity take-off", "quantity takeoff", "bill of quantities", "boq", "quantity surveying"] },
    { name: "NEC contracts", group: "Civil", aliases: ["nec3", "nec4", "nec contract", "nec contracts"] },
    { name: "CDM Regulations", group: "Civil", aliases: ["cdm", "cdm regulations", "cdm 2015"] },
    { name: "RAMS", group: "Civil", aliases: ["=RAMS", "method statement", "method statements"] },
    { name: "Health and safety", group: "Civil", aliases: ["health and safety", "health & safety", "hse"] },
    { name: "CSCS card", group: "Civil", aliases: ["cscs"] },
    { name: "SMSTS / SSSTS", group: "Civil", aliases: ["smsts", "sssts"] },
    { name: "ICE membership", group: "Civil", aliases: ["=ICE", "institution of civil engineers", "ceng", "ieng"] },

    // General
    { name: "Excel", group: "General", aliases: ["=Excel", "microsoft excel", "ms excel"] },
    { name: "Microsoft Office", group: "General", aliases: ["microsoft office", "ms office", "office 365", "microsoft 365"] },
    { name: "Power BI", group: "General", aliases: ["power bi", "powerbi"] },
    { name: "Project management", group: "General", aliases: ["project management", "prince2"] },
    { name: "Stakeholder management", group: "General", aliases: ["stakeholder", "stakeholders", "client liaison"] },
    { name: "Communication", group: "General", aliases: ["communication", "communicator"] },
    { name: "Teamwork", group: "General", aliases: ["teamwork", "team player", "collaborative", "collaboration"] },
    { name: "Leadership", group: "General", aliases: ["leadership", "team leader", "led a team", "leading a team"] },
    { name: "Problem solving", group: "General", aliases: ["problem solving", "problem-solving"] },
    { name: "Report writing", group: "General", aliases: ["report writing", "technical reports", "writing reports"] },
    { name: "Customer service", group: "General", aliases: ["customer service"] },
    { name: "Driving licence", group: "General", aliases: ["driving licence", "driving license", "driver's license", "driver's licence"] },

    // Software
    { name: "Python", group: "Software", aliases: ["python"] },
    { name: "JavaScript", group: "Software", aliases: ["javascript"] },
    { name: "TypeScript", group: "Software", aliases: ["typescript"] },
    { name: "Java", group: "Software", aliases: ["java"] },
    { name: "C++", group: "Software", aliases: ["c++"] },
    { name: "C#", group: "Software", aliases: ["c#"] },
    { name: "SQL", group: "Software", aliases: ["sql", "postgresql", "mysql"] },
    { name: "React", group: "Software", aliases: ["=React", "react.js", "reactjs"] },
    { name: "Git", group: "Software", aliases: ["git", "github", "gitlab"] },
    { name: "Docker", group: "Software", aliases: ["docker"] },
    { name: "AWS", group: "Software", aliases: ["aws", "amazon web services"] }
  ];

  if (typeof module !== "undefined" && module.exports) module.exports = SKILLS;
  else root.JOB_SKILLS = SKILLS;
})(typeof window !== "undefined" ? window : globalThis);
