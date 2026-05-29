const quizQuestions = [
  {
    title: "Functions Sprint",
    topic: "Functions",
    question:
      "Let f(x)=x<sup>3</sup> - 3x + a. If the three distinct real roots of f(x)=0 form an arithmetic progression, find the value of a.",
    options: ["-2", "0", "2", "No real value"],
    answer: 1,
    explanation: "For a monic cubic with roots in AP, the middle root equals the average and sum is 0, so roots are -d, 0, d. Product is 0, hence a=0."
  },
  {
    title: "Calculus Trap",
    topic: "Calculus",
    question:
      "For positive x, the minimum value of x + 9/x + 4 is:",
    options: ["10", "12", "13", "16"],
    answer: 0,
    explanation: "By AM-GM, x + 9/x >= 6, so the expression is at least 10, achieved at x=3."
  },
  {
    title: "Coordinate Geometry",
    topic: "Geometry",
    question:
      "The locus of the midpoint of chords of x<sup>2</sup> + y<sup>2</sup> = 25 that pass through (3,4) is:",
    options: [
      "3x+4y=25",
      "x<sup>2</sup> + y<sup>2</sup> = 25",
      "3x + 4y = x<sup>2</sup> + y<sup>2</sup>",
      "4x-3y=0"
    ],
    answer: 2,
    explanation: "Using T=S1 for midpoint locus of chords through (3,4): 3x + 4y = x<sup>2</sup> + y<sup>2</sup>."
  },
  {
    title: "Sequence Logic",
    topic: "Algebra",
    question:
      "If a_n is an arithmetic progression and a_2+a_5+a_8=30, then a_5 equals:",
    options: ["6", "8", "10", "Cannot be determined"],
    answer: 2,
    explanation: "Terms a2, a5, a8 are equally spaced in an AP, so their average is a5. Thus 3a5=30."
  },
  {
    title: "Vector Precision",
    topic: "Vectors",
    question:
      "If vectors a and b are unit vectors and |a + b| = √3, then the angle between them is:",
    options: ["30 degrees", "45 degrees", "60 degrees", "90 degrees"],
    answer: 2,
    explanation: "|a+b|^2=2+2cos theta=3, so cos theta=1/2 and theta=60 degrees."
  },
  {
    title: "Complex Numbers",
    topic: "Complex",
    question:
      "If z satisfies |z-1|=|z+1|, then the locus of z in the complex plane is:",
    options: ["Real axis", "Imaginary axis", "Circle centered at origin", "Line y=1"],
    answer: 1,
    explanation: "Points equidistant from 1 and -1 lie on the perpendicular bisector of the segment, the imaginary axis."
  },
  {
    title: "Trigonometry Check",
    topic: "Trigonometry",
    question:
      "If sin x + cos x = √2, then the general value of x is:",
    options: ["n*pi + pi/4", "2n*pi + pi/4", "n*pi/2", "2n*pi - pi/4"],
    answer: 1,
    explanation: "sin x + cos x = √2 sin(x+45 degrees). Equality requires sin(x+45 degrees)=1."
  },
  {
    title: "Matrix Speed",
    topic: "Matrices",
    question:
      "If A is a 2 x 2 matrix with det(A)=3, then det(2A) equals:",
    options: ["6", "9", "12", "16"],
    answer: 2,
    explanation: "For a 2 x 2 matrix, det(kA)=k<sup>2</sup> det(A), so det(2A)=4 x 3=12."
  },
  {
    title: "Probability Precision",
    topic: "Probability",
    question:
      "Two dice are thrown. The probability that the sum is at least 10 is:",
    options: ["1/6", "1/12", "5/36", "1/4"],
    answer: 0,
    explanation: "Favorable sums are 10, 11, 12 with counts 3+2+1=6 out of 36."
  },
  {
    title: "3D Geometry",
    topic: "Vectors",
    question:
      "The distance of point (1,2,3) from the plane x+2y+2z=9 is:",
    options: ["1", "2/3", "4/3", "2"],
    answer: 1,
    explanation: "Distance = |1+4+6-9| / √(1+4+4) = 2/3."
  }
];

quizQuestions.splice(
  0,
  quizQuestions.length,
  {
    title: "Parameter Cubic",
    topic: "Algebra",
    question:
      '<div class="book-problem"><span class="problem-label">Problem 1</span><p>Let <span class="math-expression">p(x)=x<sup>3</sup>-3x+t</span>, where <span class="math-expression">t &isin; R</span>.</p><p>If the equation <span class="math-expression">p(p(x))=0</span> has exactly five distinct real roots, find the value of <span class="math-expression">t<sup>2</sup></span>.</p></div>',
    options: ["0", "1", "2", "4"],
    answer: 3,
    explanation: "The outer cubic must have three real roots and one selected root must make the inner cubic tangent at a critical value. This forces t=+/-2, hence t^2=4."
  },
  {
    title: "Functional Equation",
    topic: "Functions",
    question:
      '<div class="book-problem"><span class="problem-label">Problem 2</span><p>A continuous function <span class="math-expression">f:R -> R</span> satisfies</p><p class="display-eq">f(x)+f(1-x)=x<sup>2</sup>-x+3</p><p>for every real number <span class="math-expression">x</span>. Determine <span class="math-expression">f(1/2)</span>.</p></div>',
    options: ["9/8", "11/8", "5/4", "3/2"],
    answer: 1,
    explanation: "Putting x=1/2 gives 2f(1/2)=1/4-1/2+3=11/4. Therefore f(1/2)=11/8."
  },
  {
    title: "Midpoint Locus",
    topic: "Coordinate Geometry",
    question:
      '<div class="book-problem"><span class="problem-label">Problem 3</span><p>A variable chord of the circle <span class="math-expression">x<sup>2</sup>+y<sup>2</sup>=25</span> passes through the fixed point <span class="math-expression">(3,4)</span>.</p><p>If <span class="math-expression">(h,k)</span> is the midpoint of the chord, find the locus of <span class="math-expression">(h,k)</span>.</p></div>',
    options: ["3h+4k=25", "h<sup>2</sup>+k<sup>2</sup>=25", "h<sup>2</sup>+k<sup>2</sup>=3h+4k", "4h-3k=0"],
    answer: 2,
    explanation: "Using the midpoint-locus form T=S1 for chords through (3,4), we get h^2+k^2=3h+4k."
  },
  {
    title: "Integral Structure",
    topic: "Calculus",
    question:
      '<div class="book-problem"><span class="problem-label">Problem 4</span><p>For</p><p class="display-eq">I=&int;<sub>0</sub><sup>1</sup> \\frac{\\ln(1+x)}{1+x<sup>2</sup>} dx,</p><p>which substitution reveals the most natural trigonometric structure?</p></div>',
    options: ["x -> 1/x", "x -> (1-t)/(1+t)", "x -> tan u", "x -> t<sup>2</sup>"],
    answer: 2,
    explanation: "The denominator 1+x^2 is the signal. With x=tan u, the dx/(1+x^2) part becomes du."
  },
  {
    title: "Cyclic Inequality",
    topic: "Inequalities",
    question:
      '<div class="book-problem"><span class="problem-label">Problem 5</span><p>Let <span class="math-expression">a,b,c&gt;0</span> and <span class="math-expression">abc=1</span>.</p><p>Find the minimum value of</p><p class="display-eq">(a+b+c)\\left({1\\over a}+{1\\over b}+{1\\over c}\\right).</p></div>',
    options: ["6", "8", "9", "12"],
    answer: 2,
    explanation: "By Cauchy's inequality, (sum a)(sum 1/a) >= (1+1+1)^2=9. Equality occurs at a=b=c=1."
  },
  {
    title: "Apollonius Circle",
    topic: "Complex Numbers",
    question:
      '<div class="book-problem"><span class="problem-label">Problem 6</span><p>Let <span class="math-expression">z</span> be a complex number satisfying</p><p class="display-eq">|z-2|=2|z+1|.</p><p>The locus of <span class="math-expression">z</span> is:</p></div>',
    options: ["A straight line", "A circle", "A parabola", "A pair of lines"],
    answer: 1,
    explanation: "This is an Apollonius-locus condition. Since the distance ratio is fixed and not 1, the locus is a circle."
  },
  {
    title: "Geometric Progression",
    topic: "Sequences",
    question:
      '<div class="book-problem"><span class="problem-label">Problem 7</span><p>Suppose <span class="math-expression">a,b,c</span> are in geometric progression and</p><p class="display-eq">a+b+c=13, &nbsp; a<sup>2</sup>+b<sup>2</sup>+c<sup>2</sup>=91.</p><p>Find <span class="math-expression">b</span>.</p></div>',
    options: ["1", "2", "3", "4"],
    answer: 2,
    explanation: "Put a=b/r and c=br. Eliminating r+1/r from the two equations gives b=3."
  },
  {
    title: "Skew Lines",
    topic: "Vectors and 3D",
    question:
      '<div class="book-problem"><span class="problem-label">Problem 8</span><p>Find the shortest distance between the two lines</p><p class="display-eq">r=(1,0,1)+s(1,2,-1)</p><p class="display-eq">r=(0,2,3)+t(2,1,1).</p></div>',
    options: ["1", "2", "3/sqrt(2)", "5/sqrt(6)"],
    answer: 3,
    explanation: "Use |(b-a).(d1 x d2)|/|d1 x d2| for skew lines. The simplification gives 5/sqrt(6)."
  },
  {
    title: "Coefficient Extraction",
    topic: "Combinatorics",
    question:
      '<div class="book-problem"><span class="problem-label">Problem 9</span><p>Find the coefficient of <span class="math-expression">x<sup>10</sup></span> in</p><p class="display-eq">(1+x+x<sup>2</sup>)<sup>8</sup>.</p></div>',
    options: ["266", "322", "348", "392"],
    answer: 0,
    explanation: "Write it as (1-x^3)^8(1-x)^-8 and collect the coefficient of x^10. The value is 266."
  },
  {
    title: "Matrix Polynomial",
    topic: "Matrices",
    question:
      '<div class="book-problem"><span class="problem-label">Problem 10</span><p>A real <span class="math-expression">3 x 3</span> matrix <span class="math-expression">A</span> satisfies</p><p class="display-eq">A<sup>2</sup>-4A+3I=0.</p><p>If <span class="math-expression">A</span> is neither <span class="math-expression">I</span> nor <span class="math-expression">3I</span>, which eigenvalues can occur?</p></div>',
    options: ["Only 1", "Only 3", "1 and 3", "0 and 4"],
    answer: 2,
    explanation: "The polynomial factors as (A-I)(A-3I)=0. Hence eigenvalues are drawn from 1 and 3, and both can occur in a non-scalar case."
  }
);

const papers = [
  {
    title: "Resource Hub JEE Main PYQs",
    tag: "main",
    level: "Curated Resource Hub",
    questions: "2025 to 2002",
    price: "Free",
    desc: "Year-wise and shift-wise JEE Main previous year question papers with answer keys on Resource Hub.",
    rating: "Curated",
    pages: "PYQ library",
    url: "pages/paper-library.html",
    source: "Resource Hub"
  },
  {
    title: "JEE Main Chapter-wise Questions",
    tag: "chapterwise",
    level: "Curated Resource Hub",
    questions: "Physics, Chemistry, Mathematics",
    price: "Free",
    desc: "Chapter-wise solved questions prepared by Resource Hub for JEE Main practice.",
    rating: "Curated",
    pages: "PDF links",
    url: "pages/paper-library.html",
    source: "Resource Hub"
  },
  {
    title: "Top 500 JEE Main Question Bank",
    tag: "main",
    level: "Curated Resource Hub",
    questions: "Top 500",
    price: "Free",
    desc: "A hand-picked Top 500 question bank for Physics, Chemistry, and Mathematics.",
    rating: "Curated",
    pages: "Question bank",
    url: "pages/paper-library.html",
    source: "Resource Hub"
  },
  {
    title: "Priority-wise Chapter PYQs",
    tag: "chapterwise",
    level: "Curated Resource Hub",
    questions: "A/B/C/D priority",
    price: "Free",
    desc: "Priority-wise JEE Main chapter PDFs from Resource Hub for fast revision planning.",
    rating: "Curated",
    pages: "Priority PDFs",
    url: "pages/paper-library.html",
    source: "Resource Hub"
  },
  {
    title: "Resource Hub PYQ Books",
    tag: "books",
    level: "Curated Resource Hub",
    questions: "2019 to 2025",
    price: "Book/PDF",
    desc: "JEE Main PCM PYQ books organised chapter and topic-wise with difficulty labels.",
    rating: "Curated",
    pages: "PYQ books",
    url: "pages/paper-library.html",
    source: "Resource Hub"
  },
  {
    title: "JEE Advanced PYQs",
    tag: "advanced",
    level: "Curated Resource Hub",
    questions: "2013 to 2019",
    price: "Free",
    desc: "JEE Advanced previous year question papers with solutions available on Resource Hub.",
    rating: "Curated",
    pages: "Advanced papers",
    url: "pages/paper-library.html",
    source: "Resource Hub"
  },
  {
    title: "JEE Advanced 2026 Solutions",
    tag: "advanced",
    level: "Curated Resource Hub",
    questions: "Paper 1 + Paper 2",
    price: "resource page",
    desc: "JEE Advanced 2026 answer keys, question papers, and worked solution resources.",
    rating: "Curated",
    pages: "Answer keys",
    url: "pages/paper-library.html",
    source: "Resource Hub"
  },
  {
    title: "Open Test",
    tag: "mock",
    level: "Curated Resource Hub",
    questions: "All India test",
    price: "Free",
    desc: "All India Resource Hub Open Test, a free quality online mock test initiative for JEE Main Math.",
    rating: "Curated",
    pages: "Open test",
    url: "pages/paper-library.html",
    source: "Resource Hub"
  },
  {
    title: "Practice App",
    tag: "mock",
    level: "Curated Resource Hub",
    questions: "PYQ practice",
    price: "App",
    desc: "Practice chapter-wise previous year questions for JEE Main, Advanced, and other exams through Practice.",
    rating: "Curated",
    pages: "Practice app",
    url: "pages/Practice-arena.html",
    source: "Resource Hub"
  },
  {
    title: "Mock Tests Test Series",
    tag: "mock",
    level: "Powered by Resource Hub",
    questions: "Mock tests",
    price: "Test series",
    desc: "Mock Tests is the resource-powered test-series destination for JEE Main and Advanced mocks.",
    rating: "Curated",
    pages: "Test series",
    url: "pages/Practice-arena.html",
    source: "Mock Tests"
  },
  {
    title: "JEE Main 2026 Test Schedule",
    tag: "mock",
    level: "Mock Tests by Resource Hub",
    questions: "896 tests listed",
    price: "Schedule PDF",
    desc: "Curated mock test schedule PDF showing chapterwise tests, part tests, full tests, and PYQ mocks.",
    rating: "Curated",
    pages: "Schedule",
    url: "pages/paper-library.html",
    source: "Resource Hub"
  },
  {
    title: "Study Resource Hub",
    tag: "all",
    level: "Curated Resource Hub",
    questions: "Free materials",
    price: "Curated",
    desc: "The Resource Hub home page includes free study materials, apps, PYQs, and course/test-series links.",
    rating: "Curated",
    pages: "Resource hub",
    url: "pages/paper-library.html",
    source: "Resource Hub"
  }
];

const ranks = [
  ["Sayan Kundu Demo", "6/6 solved", "Top score"],
  ["Aarav", "5/6 solved", "92% accuracy"],
  ["Meera", "5/6 solved", "88% accuracy"],
  ["Dev", "4/6 solved", "77% accuracy"],
  ["Nisha", "4/6 solved", "74% accuracy"]
];

const roadmapItems = [
  ["01", "Concept Filter", "Pick calculus, algebra, coordinate geometry, vectors, or mixed mock."],
  ["02", "Attempt Timed Sheet", "Solve the quiz first, then download the handwritten paper for deeper work."],
  ["03", "Error Notebook", "Mark weak topics and convert mistakes into a revision checklist."],
  ["04", "Focused Re-attempt", "Retake the same sheet after 48 hours and compare speed plus accuracy."]
];

const faqItems = [
  ["Can I add my own PDFs?", "Yes. The Paper Vault has an upload control for local PDF previews, and the sample download generator can be replaced with your real PDF links."],
  ["Is payment connected?", "The current version is a premium storefront demo. A payment gateway like Razorpay or Stripe can be connected next."],
  ["Are the questions original?", "The visible quiz questions are original JEE Maths-style questions written for this website demo."],
  ["Can buyers download after purchase?", "Yes. The UI already has download buttons and locked-looking premium cards. A real checkout can unlock exact files."],
  ["What should each PDF include?", "Add questions, answer key, hints, handwritten solutions, common mistakes, and a short re-attempt plan."],
  ["Can this become a full web app?", "Yes. The current site is static, but the design is ready for login, payments, database-backed PDFs, and real attempt history."]
];

const plannerRoutes = {
  calculus: {
    title: "Calculus pressure drill",
    copy: "Attempt 12 mixed questions in 35 minutes, then mark every step where a theorem was used without checking conditions.",
    steps: ["Limits warm-up", "AOD timed block", "Error notebook"]
  },
  algebra: {
    title: "Algebra rank booster",
    copy: "Solve sequences, inequalities, and complex numbers in one sitting so pattern recognition becomes faster under pressure.",
    steps: ["Sequence scan", "Inequality traps", "Complex plane review"]
  },
  geometry: {
    title: "Geometry locus clinic",
    copy: "Use one focused coordinate geometry set to train diagram discipline, chord logic, and conic condition checking.",
    steps: ["Circle chords", "Conic tangent drill", "Locus summary"]
  },
  vectors: {
    title: "Vectors and 3D precision block",
    copy: "Practice dot product, plane distance, and shortest-distance questions with a strict habit of writing the target formula first.",
    steps: ["Vector identities", "Plane distance", "Projection mistakes"]
  }
};

const plans = {
  monthly: [
    {
      name: "Starter",
      price: "Rs. 99",
      suffix: "/mo",
      desc: "For students testing Sayan Kundu's style.",
      features: ["2 downloadable sheets", "Quiz arena access", "Topic filters"]
    },
    {
      name: "Core",
      price: "Rs. 299",
      suffix: "/mo",
      desc: "Best for regular JEE Maths practice.",
      featured: true,
      features: ["All monthly sheets", "Solutions + hints", "Leaderboard access", "Priority paper drops"]
    },
    {
      name: "Mentor",
      price: "Rs. 699",
      suffix: "/mo",
      desc: "For students who want personal direction.",
      features: ["All Core features", "Doubt form priority", "Custom weak-topic sheets"]
    }
  ],
  bundle: [
    {
      name: "Mini Pack",
      price: "Rs. 199",
      suffix: "",
      desc: "One focused downloadable pack.",
      features: ["1 full paper", "Answer key", "Lifetime access"]
    },
    {
      name: "Mega Vault",
      price: "Rs. 999",
      suffix: "",
      desc: "The complete launch bundle.",
      featured: true,
      features: ["10 handwritten papers", "Quiz access", "Solution notes", "Future update discount"]
    },
    {
      name: "Custom Drop",
      price: "Rs. 1499",
      suffix: "",
      desc: "Topic pack designed around buyer demand.",
      features: ["Custom topic focus", "Timed mock format", "Detailed answer key"]
    }
  ]
};

let currentQuestion = 0;
let selectedAnswers = Array(quizQuestions.length).fill(null);
let secondsLeft = 600;
let activePlanMode = "monthly";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function renderQuiz() {
  const item = quizQuestions[currentQuestion];
  $("#questionNumber").textContent = currentQuestion + 1;
  $("#questionTotal").textContent = quizQuestions.length;
  $("#questionTitle").textContent = item.title;
  $("#quizQuestion").innerHTML = item.question;
  $("#quizProgress").style.width = `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

  $("#optionGrid").innerHTML = item.options
    .map((option, index) => {
      const selected = selectedAnswers[currentQuestion] === index;
      const known = selectedAnswers[currentQuestion] !== null;
      const state = known && index === item.answer ? "correct" : selected ? "wrong" : "";
      return `<button class="option ${state}" data-option="${index}">${option}</button>`;
    })
    .join("");

  $$(".option").forEach((button) => {
    button.addEventListener("click", () => {
      selectedAnswers[currentQuestion] = Number(button.dataset.option);
      renderQuiz();
      updateScore();
    });
  });

  $("#prevQuestion").disabled = currentQuestion === 0;
  $("#nextQuestion").innerHTML =
    currentQuestion === quizQuestions.length - 1
      ? 'Finish <i data-lucide="flag"></i>'
      : 'Next <i data-lucide="arrow-right"></i>';
  refreshIcons();
}

function updateScore() {
  const answered = selectedAnswers.filter((answer) => answer !== null).length;
  const correct = selectedAnswers.reduce((sum, answer, index) => {
    return sum + (answer === quizQuestions[index].answer ? 1 : 0);
  }, 0);
  const percent = answered ? Math.round((correct / answered) * 100) : 0;
  const angle = Math.round((percent / 100) * 360);
  $(".score-ring").style.setProperty("--score", `${angle}deg`);
  $("#scorePercent").textContent = `${percent}%`;
  $("#scoreText").innerHTML = answered
    ? `${correct}/${answered} correct. ${quizQuestions[currentQuestion].explanation}`
    : "Answer a question to activate your score.";

  const topics = [...new Set(quizQuestions.slice(0, answered || 1).map((q) => q.topic))];
  $("#topicTags").innerHTML = topics.map((topic) => `<span>${topic}</span>`).join("");
}

function renderPapers(filter = "all") {
  const filtered = papers.filter((paper) => filter === "all" || paper.tag === filter || paper.tag === "all");
  $("#paperGrid").innerHTML = filtered.map(renderPaperCard).join("");
  bindDownloadButtons();
}

function renderPaperCard(paper, index = 0) {
  const fileAttr = paper.file ? `data-file="${paper.file}"` : "";
  const urlAttr = paper.url ? `data-url="${paper.url}"` : "";
  const buttonLabel = paper.url ? "Open Curated Link" : paper.file ? "Download PDF" : "Download Sample";
  return `
    <article class="paper-card" data-paper-tag="${paper.tag}">
      <div>
        <div class="paper-card-top">
          <strong>${paper.title}</strong>
          <span class="paper-badge">${paper.price}</span>
        </div>
        <p>${paper.desc}</p>
        <div class="paper-meta">
          <span>${paper.level}</span>
          <span>${paper.questions}</span>
          <span>${paper.pages}</span>
          <span>Rating ${paper.rating}</span>
          ${paper.source ? `<span>${paper.source}</span>` : ""}
        </div>
      </div>
      <button class="btn primary download-paper" data-title="${paper.title}" data-index="${index}" ${fileAttr} ${urlAttr}>
        <i data-lucide="${paper.url ? "external-link" : "download"}"></i>
        ${buttonLabel}
      </button>
    </article>
  `;
}

function renderUploadedDefaults() {
  const samples = papers.slice(0, 3);
  $("#uploadedPapers").innerHTML = samples.map(renderPaperCard).join("");
  bindDownloadButtons();
}

function renderRanks() {
  $("#rankTable").innerHTML = ranks
    .map(
      ([name, solved, score], index) => `
        <div class="rank-row">
          <div>
            <strong>#${index + 1} ${name}</strong>
            <span>${solved}</span>
          </div>
          <div class="rank-score">${score}</div>
        </div>
      `
    )
    .join("");
}

function renderRoadmap() {
  $("#roadmap").innerHTML = roadmapItems
    .map(
      ([step, title, copy]) => `
        <div class="roadmap-item">
          <span class="roadmap-index">${step}</span>
          <div class="roadmap-copy">
            <strong>${title}</strong>
            <p>${copy}</p>
          </div>
          <i data-lucide="chevron-right"></i>
        </div>
      `
    )
    .join("");
}

function renderFAQ() {
  $("#faqList").innerHTML = faqItems
    .map(
      ([question, answer], index) => `
        <div class="faq-item ${index === 0 ? "open" : ""}">
          <button class="faq-question" type="button">
            ${question}
            <i data-lucide="${index === 0 ? "minus" : "plus"}"></i>
          </button>
          <p class="faq-answer">${answer}</p>
        </div>
      `
    )
    .join("");

  $$(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      item.classList.toggle("open");
      refreshIcons();
    });
  });
}

function renderPricing(mode = activePlanMode) {
  const selectedPlans = plans[mode] || plans.monthly;
  $("#pricingGrid").innerHTML = selectedPlans
    .map(
      (plan) => `
        <article class="price-card ${plan.featured ? "featured" : ""}">
          <h3>${plan.name}</h3>
          <p>${plan.desc}</p>
          <div class="price">${plan.price}<small>${plan.suffix}</small></div>
          <ul>${plan.features.map((feature) => `<li>${feature}</li>`).join("")}</ul>
          <a class="btn ${plan.featured ? "primary" : "secondary"} full" href="#contact">
            <i data-lucide="shopping-bag"></i>
            Choose Pack
          </a>
        </article>
      `
    )
    .join("");
  refreshIcons();
}

function renderPlanner(topic = "calculus") {
  const route = plannerRoutes[topic] || plannerRoutes.calculus;
  $("#plannerResult").innerHTML = `
    <span>Recommended route</span>
    <h3>${route.title}</h3>
    <p>${route.copy}</p>
    <div class="planner-steps">
      ${route.steps.map((step, index) => `<strong>${index + 1}. ${step}</strong>`).join("")}
    </div>
  `;
}

function makePdf(title) {
  const safeTitle = title.replace(/[()\\]/g, "");
  const lines = [
    "Sayan Kundu's JEE Maths Arena",
    safeTitle,
    "",
    "Sample questions:",
    "1. Let f(x)=x³-3x+a have roots in AP. Find a.",
    "2. Minimize x + 9/x + 4 for x > 0.",
    "3. Find the locus of midpoint of chords of x²+y²=25 through (3,4).",
    "4. If |a+b|=√3 for unit vectors a,b, find their angle.",
    "",
    "Replace this generated sample with Sayan Kundu's real handmade PDF."
  ];
  const content = [
    "BT",
    "/F1 18 Tf",
    "72 760 Td",
    `(${safeTitle}) Tj`,
    "/F1 11 Tf",
    ...lines.map((line, index) => {
      const escaped = line.replace(/[()\\]/g, "");
      return `${index === 0 ? "0 -30 Td" : "0 -20 Td"} (${escaped}) Tj`;
    }),
    "ET"
  ].join("\n");
  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj",
    `4 0 obj << /Length ${content.length} >> stream\n${content}\nendstream endobj`,
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj"
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object) => {
    offsets.push(pdf.length);
    pdf += `${object}\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

function downloadBlob(blob, filename) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function bindDownloadButtons() {
  $$(".download-paper").forEach((button) => {
    button.addEventListener("click", () => {
      const title = button.dataset.title;
      if (button.dataset.url) {
        window.open(button.dataset.url, "_blank", "noopener,noreferrer");
        return;
      }
      if (button.dataset.file) {
        const link = document.createElement("a");
        link.href = button.dataset.file;
        link.download = button.dataset.file.split("/").pop();
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }
      const filename = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.pdf`;
      downloadBlob(makePdf(title), filename);
    });
  });
  refreshIcons();
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function bindEvents() {
  $("#menuToggle").addEventListener("click", () => document.body.classList.toggle("menu-open"));
  $$(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => document.body.classList.remove("menu-open"));
  });

  $("#themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("light");
    $("#themeToggle").innerHTML = document.body.classList.contains("light")
      ? '<i data-lucide="sun"></i>'
      : '<i data-lucide="moon"></i>';
    refreshIcons();
  });

  $$("[data-hero-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      $$("[data-hero-answer]").forEach((item) => item.classList.remove("correct", "wrong"));
      const right = button.dataset.heroAnswer === "right";
      button.classList.add(right ? "correct" : "wrong");
      $("#heroFeedback").textContent = right
        ? "Correct. AP roots force the middle root to be 0, so a=0."
        : "Close, but check the root-sum and product conditions.";
    });
  });

  $$(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      $$(".tab").forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-selected", "false");
      });
      $$(".panel").forEach((panel) => panel.classList.remove("active"));
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      $(`#${tab.dataset.tab}`).classList.add("active");
    });
  });

  $("#nextQuestion").addEventListener("click", () => {
    if (currentQuestion < quizQuestions.length - 1) {
      currentQuestion += 1;
      renderQuiz();
    } else {
      updateScore();
      $("#scoreText").textContent = "Quiz finished. Use the paper vault to download a deeper practice sheet.";
    }
  });

  $("#prevQuestion").addEventListener("click", () => {
    if (currentQuestion > 0) {
      currentQuestion -= 1;
      renderQuiz();
    }
  });

  $("#resetQuiz").addEventListener("click", () => {
    currentQuestion = 0;
    selectedAnswers = Array(quizQuestions.length).fill(null);
    secondsLeft = 600;
    renderQuiz();
    updateScore();
  });

  $$(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".filter").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderPapers(button.dataset.filter);
    });
  });

  $("#pricing .billing-toggle").addEventListener("click", (event) => {
    const button = event.target.closest("[data-plan-mode]");
    if (!button) return;
    activePlanMode = button.dataset.planMode || "monthly";
    $$("#pricing .billing-toggle button").forEach((item) => {
      item.classList.toggle("active", item === button);
    });
    renderPricing(activePlanMode);
  });

  $$(".planner-chip").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".planner-chip").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderPlanner(button.dataset.planTopic);
    });
  });

  $("#paperUpload").addEventListener("change", (event) => {
    const files = [...event.target.files].filter((file) => file.type === "application/pdf");
    if (!files.length) return;
    const cards = files
      .map((file) => {
        const url = URL.createObjectURL(file);
        return `
          <article class="paper-card">
            <div>
              <div class="paper-card-top">
                <strong>${file.name.replace(/\.pdf$/i, "")}</strong>
                <span class="paper-badge">Uploaded</span>
              </div>
              <p>Your local PDF is ready for buyer-style downloading in this preview.</p>
              <div class="paper-meta">
                <span>${Math.max(1, Math.round(file.size / 1024))} KB</span>
                <span>Handmade PDF</span>
                <span>Sayan Kundu Vault</span>
              </div>
            </div>
            <a class="btn primary" href="${url}" download="${file.name}">
              <i data-lucide="download"></i>
              Download PDF
            </a>
          </article>
        `;
      })
      .join("");
    $("#uploadedPapers").innerHTML = cards;
    refreshIcons();
  });

  $("#contactForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    $("#formStatus").textContent = `Thanks, ${data.get("name")}. Your interest request is ready for Sayan Kundu to review.`;
    event.currentTarget.reset();
  });
}

function startTimers() {
  setInterval(() => {
    secondsLeft = Math.max(0, secondsLeft - 1);
    $("#quizTimer").textContent = formatTime(secondsLeft);
  }, 1000);

  let heroSeconds = 1500;
  setInterval(() => {
    heroSeconds = heroSeconds <= 0 ? 1500 : heroSeconds - 1;
    $("#heroTimer").textContent = formatTime(heroSeconds);
  }, 1000);
}

function startMathCanvas() {
  const canvas = $("#mathCanvas");
  if (!canvas) return;
  const context = canvas.getContext("2d");
  const symbols = ["∫", "Σ", "π", "√", "∞", "θ", "Δ", "ƒ", "lim", "dx"];
  const colors = ["#00ffc8", "#ffe66d", "#ff4d8d", "#4db5ff", "#b14dff"];
  let width = 0;
  let height = 0;
  let particles = [];

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    particles = Array.from({ length: Math.min(72, Math.floor(width / 18)) }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 12 + Math.random() * 24,
      speed: 0.18 + Math.random() * 0.55,
      drift: -0.18 + Math.random() * 0.36,
      symbol: symbols[index % symbols.length],
      color: colors[index % colors.length],
      alpha: 0.18 + Math.random() * 0.34
    }));
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    context.save();
    context.globalCompositeOperation = "lighter";
    particles.forEach((particle) => {
      context.globalAlpha = particle.alpha;
      context.fillStyle = particle.color;
      context.font = `${particle.size}px "JetBrains Mono", monospace`;
      context.fillText(particle.symbol, particle.x, particle.y);
      particle.y -= particle.speed;
      particle.x += particle.drift;
      if (particle.y < -40) {
        particle.y = height + 40;
        particle.x = Math.random() * width;
      }
      if (particle.x < -60) particle.x = width + 60;
      if (particle.x > width + 60) particle.x = -60;
    });
    context.restore();
    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

function makeMathArt(label, index) {
  const palettes = [
    ["#00ffc8", "#10201c", "#ffe66d"],
    ["#4db5ff", "#07131d", "#ff4d8d"],
    ["#b14dff", "#13071d", "#00ffc8"],
    ["#ffe66d", "#1d1607", "#4db5ff"],
    ["#ff4d8d", "#1d0710", "#ffe66d"]
  ];
  const [accent, base, second] = palettes[index % palettes.length];
  const symbols = ["∫", "Σ", "π", "√", "∞", "θ", "Δ", "f(x)", "lim", "dx"];
  const symbol = symbols[index % symbols.length];
  const safeLabel = String(label || "Math Practice").replace(/[<>&"]/g, "");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="620" viewBox="0 0 900 620">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop stop-color="${base}" offset="0"/>
          <stop stop-color="#000000" offset="0.58"/>
          <stop stop-color="${accent}" offset="1"/>
        </linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="900" height="620" fill="url(#g)"/>
      <path d="M70 500 C210 310 310 610 475 390 S680 190 830 310" fill="none" stroke="${accent}" stroke-width="5" opacity=".75"/>
      <path d="M90 130 H810 M90 250 H810 M90 370 H810" stroke="#ffffff" stroke-opacity=".09" stroke-width="2"/>
      <path d="M180 70 V550 M360 70 V550 M540 70 V550 M720 70 V550" stroke="#ffffff" stroke-opacity=".07" stroke-width="2"/>
      <circle cx="690" cy="165" r="92" fill="none" stroke="${second}" stroke-width="4" opacity=".75"/>
      <text x="76" y="205" fill="${accent}" font-family="Georgia, serif" font-size="132" filter="url(#glow)" opacity=".9">${symbol}</text>
      <text x="78" y="520" fill="#fffdf4" font-family="Inter, Arial, sans-serif" font-size="44" font-weight="800">${safeLabel}</text>
      <text x="80" y="566" fill="#ffffff" opacity=".68" font-family="Inter, Arial, sans-serif" font-size="24">Advanced problem solving • clean revision • timed practice</text>
    </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function hydrateLocalImages() {
  const setFallback = (img, index) => {
    img.onerror = null;
    img.src = makeMathArt(img.alt || "JEE Maths", index + 30);
  };

  $$("img").forEach((img, index) => {
    img.loading = img.loading || "lazy";
    img.addEventListener("error", () => setFallback(img, index));
    if (img.complete && img.naturalWidth === 0) {
      setFallback(img, index);
    }
  });

  const galleryImages = $$(".math-gallery figure img");
  galleryImages.forEach((img, index) => {
    const label = img.closest("figure")?.querySelector("figcaption")?.textContent || img.alt || "Math Practice";
    img.src = makeMathArt(label, index);
    img.loading = "lazy";
  });
}

function init() {
  bindEvents();
  startMathCanvas();
  hydrateLocalImages();
  renderPlanner();
  renderQuiz();
  updateScore();
  renderPapers();
  renderUploadedDefaults();
  renderRanks();
  renderRoadmap();
  renderFAQ();
  renderPricing();
  startTimers();
  refreshIcons();
}

document.addEventListener("DOMContentLoaded", init);
