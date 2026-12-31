(function (global) {
  const DOMAINS = {
    reading_writing: [
      "Information and Ideas",
      "Craft and Structure",
      "Expression of Ideas",
      "Standard English Conventions",
    ],
    math: [
      "Algebra",
      "Advanced Math",
      "Problem-Solving and Data Analysis",
      "Geometry and Trigonometry",
    ],
  };

  const SKILLS = {
    "Information and Ideas": [
      "Central Ideas and Details",
      "Inferences",
      "Command of Evidence - Textual",
      "Command of Evidence - Quantitative",
    ],
    "Craft and Structure": ["Words in Context", "Text Structure and Purpose", "Cross-Text Connections"],
    "Expression of Ideas": ["Rhetorical Synthesis", "Transitions"],
    "Standard English Conventions": ["Boundaries", "Form, Structure, and Sense"],
    Algebra: [
      "Linear equations in one variable",
      "Linear equations in two variables",
      "Linear functions",
      "Systems of linear equations",
      "Linear inequalities",
    ],
    "Advanced Math": ["Equivalent expressions", "Nonlinear equations and systems", "Nonlinear functions"],
    "Problem-Solving and Data Analysis": [
      "Ratios, rates, proportional relationships, and units",
      "Percentages",
      "One-variable data",
      "Two-variable data",
      "Probability",
      "Inference from sample statistics and margin of error",
      "Evaluating statistical claims",
    ],
    "Geometry and Trigonometry": [
      "Area and volume",
      "Lines, angles, and triangles",
      "Right triangles and trigonometry",
      "Circles",
    ],
  };

  const REVIEW_INTERVALS_DAYS = [1, 3, 7, 14];

  function labelize(value) {
    return String(value || "")
      .replaceAll("_", " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function sectionLabel(section) {
    return section === "math" ? "Math" : "Reading and Writing";
  }

  global.NorthstarTaxonomy = { DOMAINS, SKILLS, REVIEW_INTERVALS_DAYS, labelize, sectionLabel };
})(window);
