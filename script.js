const I18N = {
  kk: {
    pageTitle: "ERYX — Рейтинг және Қорытынды баға калькуляторы",
    brandTag: "Университет калькуляторы",
    adTitle: "Windows, Office, бағдарламалар және оқу жұмыстары",
    adDesc: "Ноутбук баптау • Сайт/презентация жасау • Тез әрі сапалы көмек",
    adCta: "WhatsApp: +7 777 477 4044",
    heroTitle: "Рейтинг және Қорытынды баға калькуляторы",
    heroSubtitle: "Рұқсат рейтингін, қорытынды балды, GPA және емтиханға қажетті балды лезде есептеңіз",
    inputSectionTitle: "Мәліметтерді енгізу",
    resetBtn: "Тазалау",
    modeFull: "Тек + РК1 + РК2",
    modeDirect: "Дайын рейтинг",
    directHint: "Тек, РК1 және РК2 енгізбей-ақ дайын рұқсат рейтингіңізді (Рейт) бірден жазыңыз.",
    labelTek: "Ағымдағы баға (Тек)",
    labelRk1: "Аралық бақылау 1 (РК1)",
    labelRk2: "Аралық бақылау 2 (РК2)",
    labelDirectReit: "Рұқсат рейтингі (Рейт)",
    labelExam: "Емтихан бағасы (Экз)",
    phScore: "0 – 100",
    phExam: "0 – 100 (міндетті емес)",
    errRange: "0 мен 100 аралығында сан енгізіңіз",
    resultTitle: "Есептеу нәтижесі",
    reitCardLabel: "Рұқсат рейтингі (Рейт)",
    itogCardLabel: "Қорытынды баға (ИТОГ)",
    statusWait: "Балл енгізіңіз",
    statusOk: "Емтиханға рұқсат бар",
    statusFail: "Рұқсат жоқ (< 50)",
    progressLabel: "Жалпы үлгерім",
    targetsTitle: "Емтиханнан қанша балл керек?",
    targetsDesc: "Қазіргі рұқсат рейтингіңізге сәйкес мақсатты бағаға жету үшін қажет минималды емтихан балы:",
    colGrade: "Баға",
    colMinItog: "Мин. ИТОГ",
    colNeedExam: "Қажетті Экз",
    emptyTargetsFull: "Тек, РК1 және РК2 мәндерін енгізіңіз",
    emptyTargetsDirect: "Дайын рұқсат рейтингін (Рейт) енгізіңіз",
    passLabel: "D (өту)",
    needZero: "0 (жеткілікті)",
    needImpossible: (val) => `Мүмкін емес (${val})`,
    needScore: (val) => `${val} балл`,
    formulasTitle: "Қолданылатын формулалар",
    formulasSubtitle: "Барлық есептеулер төмендегі бекітілген академиялық формулалар бойынша орындалады",
    formula1Title: "Рұқсат рейтингі (Рейт)",
    formula1Note: "Ағымдағы бағаның үлесі — 60%, екі аралық бақылаудың орташа мәні — 40%.",
    formula2Title: "Қорытынды баға (ИТОГ)",
    formula2Note: "Рұқсат рейтингінің үлесі — 60%, емтихан бағасының үлесі — 40%.",
    formula3Title: "Мақсатты емтихан балы",
    formula3Note: "Қалаған қорытынды бағаға жету үшін емтиханнан жинау қажет ең төменгі балл.",
    footerCopy: "© 2026 ERYX • Студенттерге арналған заманауи баға калькуляторы",
    texReit: String.raw`	ext{Рейт} = (	ext{Тек} 	imes 0.6) + \left(0.4 	imes rac{	ext{РК1} + 	ext{РК2}}{2}ight)`,
    texItog: String.raw`	ext{ИТОГ} = (0.6 	imes 	ext{Рейт}) + (0.4 	imes 	ext{Экз})`,
    texNeed: String.raw`	ext{Экз}_{\min} = rac{	ext{ИТОГ}_{	ext{мақсат}} - 0.6 	imes 	ext{Рейт}}{0.4}`,
  },
  ru: {
    pageTitle: "ERYX — Калькулятор рейтинга и итоговой оценки",
    brandTag: "Университетский калькулятор",
    adTitle: "Windows, Office, программы и учебные работы",
    adDesc: "Настройка ноутбуков • Сайты и презентации • Быстрая помощь студентам",
    adCta: "WhatsApp: +7 777 477 4044",
    heroTitle: "Калькулятор рейтинга и итоговой оценки",
    heroSubtitle: "Мгновенный расчёт рейтинга допуска, итоговой оценки, GPA и нужного балла на экзамене",
    inputSectionTitle: "Ввод данных",
    resetBtn: "Очистить",
    modeFull: "Тек + РК1 + РК2",
    modeDirect: "Готовый рейтинг",
    directHint: "Введите сразу готовый рейтинг допуска (Рейт) без ввода текущей оценки и РК1/РК2.",
    labelTek: "Текущая оценка (Тек)",
    labelRk1: "Рубежный контроль 1 (РК1)",
    labelRk2: "Рубежный контроль 2 (РК2)",
    labelDirectReit: "Рейтинг допуска (Рейт)",
    labelExam: "Оценка за экзамен (Экз)",
    phScore: "0 – 100",
    phExam: "0 – 100 (необязательно)",
    errRange: "Введите число от 0 до 100",
    resultTitle: "Результат расчёта",
    reitCardLabel: "Рейтинг допуска (Рейт)",
    itogCardLabel: "Итоговая оценка (ИТОГ)",
    statusWait: "Введите баллы",
    statusOk: "Допуск к экзамену есть",
    statusFail: "Нет допуска (< 50)",
    progressLabel: "Общая успеваемость",
    targetsTitle: "Сколько баллов нужно на экзамене?",
    targetsDesc: "Минимальный балл на экзамене для получения целевой оценки при вашем текущем рейтинге:",
    colGrade: "Оценка",
    colMinItog: "Мин. ИТОГ",
    colNeedExam: "Нужно на Экз",
    emptyTargetsFull: "Введите значения Тек, РК1 и РК2",
    emptyTargetsDirect: "Введите готовый рейтинг допуска (Рейт)",
    passLabel: "D (зачёт)",
    needZero: "0 (достаточно)",
    needImpossible: (val) => `Невозможно (${val})`,
    needScore: (val) => `${val} б.`,
    formulasTitle: "Используемые формулы",
    formulasSubtitle: "Все расчёты выполняются строго по утверждённым академическим формулам",
    formula1Title: "Рейтинг допуска (Рейт)",
    formula1Note: "Доля текущей оценки — 60%, среднее двух рубежных контролей — 40%.",
    formula2Title: "Итоговая оценка (ИТОГ)",
    formula2Note: "Доля рейтинга допуска — 60%, доля экзаменационной оценки — 40%.",
    formula3Title: "Целевой балл экзамена",
    formula3Note: "Минимальный балл на экзамене для достижения выбранной итоговой оценки.",
    footerCopy: "© 2026 ERYX • Современный калькулятор оценок для студентов",
    texReit: String.raw`	ext{Рейт} = (	ext{Тек} 	imes 0.6) + \left(0.4 	imes rac{	ext{РК1} + 	ext{РК2}}{2}ight)`,
    texItog: String.raw`	ext{ИТОГ} = (0.6 	imes 	ext{Рейт}) + (0.4 	imes 	ext{Экз})`,
    texNeed: String.raw`	ext{Экз}_{\min} = rac{	ext{ИТОГ}_{	ext{цель}} - 0.6 	imes 	ext{Рейт}}{0.4}`,
  },
  en: {
    pageTitle: "ERYX — Rating & Final Grade Calculator",
    brandTag: "University Grade Calculator",
    adTitle: "Windows, Office, Software & Academic Services",
    adDesc: "Laptop Optimization • Websites & Presentations • Fast Student Tech Support",
    adCta: "WhatsApp: +7 777 477 4044",
    heroTitle: "Rating & Final Grade Calculator",
    heroSubtitle: "Instantly calculate admission rating, final score, GPA, and required exam score",
    inputSectionTitle: "Enter Scores",
    resetBtn: "Reset",
    modeFull: "Current + Mid1 + Mid2",
    modeDirect: "Direct Rating",
    directHint: "Skip Current, Mid1, and Mid2 and enter your ready Admission Rating directly.",
    labelTek: "Current Grade (Curr)",
    labelRk1: "Midterm 1 (Mid1)",
    labelRk2: "Midterm 2 (Mid2)",
    labelDirectReit: "Admission Rating (Rating)",
    labelExam: "Exam Score (Exam)",
    phScore: "0 – 100",
    phExam: "0 – 100 (optional)",
    errRange: "Enter a number between 0 and 100",
    resultTitle: "Calculation Result",
    reitCardLabel: "Admission Rating",
    itogCardLabel: "Final Grade",
    statusWait: "Enter scores",
    statusOk: "Admitted to exam",
    statusFail: "Not admitted (< 50)",
    progressLabel: "Overall Progress",
    targetsTitle: "Required Exam Score",
    targetsDesc: "Minimum exam score needed to achieve each target grade based on your current rating:",
    colGrade: "Grade",
    colMinItog: "Min Final",
    colNeedExam: "Required Exam",
    emptyTargetsFull: "Enter Current, Mid1, and Mid2 scores",
    emptyTargetsDirect: "Enter your Admission Rating score",
    passLabel: "D (Pass)",
    needZero: "0 (already enough)",
    needImpossible: (val) => `Impossible (${val})`,
    needScore: (val) => `${val} pts`,
    formulasTitle: "Formulas Used",
    formulasSubtitle: "All calculations follow the official university grading formulas below",
    formula1Title: "Admission Rating",
    formula1Note: "Current grade weight is 60%; average of the two midterms is 40%.",
    formula2Title: "Final Grade",
    formula2Note: "Admission rating weight is 60%; final exam weight is 40%.",
    formula3Title: "Target Exam Score",
    formula3Note: "Minimum exam score required to achieve a target final grade.",
    footerCopy: "© 2026 ERYX • Modern University Grade Calculator",
    texReit: String.raw`	ext{Rating} = (	ext{Curr} 	imes 0.6) + \left(0.4 	imes rac{	ext{Mid1} + 	ext{Mid2}}{2}ight)`,
    texItog: String.raw`	ext{Final} = (0.6 	imes 	ext{Rating}) + (0.4 	imes 	ext{Exam})`,
    texNeed: String.raw`	ext{Exam}_{\min} = rac{	ext{Final}_{	ext{target}} - 0.6 	imes 	ext{Rating}}{0.4}`,
  },
};

const GRADE_SCALE = [
  { letter: "A", min: 95, gpa: "4.00" },
  { letter: "A-", min: 90, gpa: "3.67" },
  { letter: "B+", min: 85, gpa: "3.33" },
  { letter: "B", min: 80, gpa: "3.00" },
  { letter: "B-", min: 75, gpa: "2.67" },
  { letter: "C+", min: 70, gpa: "2.33" },
  { letter: "C", min: 65, gpa: "2.00" },
  { letter: "C-", min: 60, gpa: "1.67" },
  { letter: "D+", min: 55, gpa: "1.33" },
  { letter: "D", min: 50, gpa: "1.00" },
  { letter: "FX", min: 25, gpa: "0.00" },
  { letter: "F", min: 0, gpa: "0.00" },
];

const TARGET_GRADES = [
  { key: "A", min: 95, gpa: "4.00" },
  { key: "A-", min: 90, gpa: "3.67" },
  { key: "B+", min: 85, gpa: "3.33" },
  { key: "B", min: 80, gpa: "3.00" },
  { key: "B-", min: 75, gpa: "2.67" },
  { key: "C+", min: 70, gpa: "2.33" },
  { key: "D", min: 50, gpa: "1.00", isPass: true },
];

// DOM Elements
const inputs = {
  tek: document.getElementById("tek"),
  rk1: document.getElementById("rk1"),
  rk2: document.getElementById("rk2"),
  directReit: document.getElementById("directReit"),
  exam: document.getElementById("exam"),
};

const errors = {
  tek: document.getElementById("tekError"),
  rk1: document.getElementById("rk1Error"),
  rk2: document.getElementById("rk2Error"),
  directReit: document.getElementById("directReitError"),
  exam: document.getElementById("examError"),
};

const fullModeFields = document.getElementById("fullModeFields");
const directModeFields = document.getElementById("directModeFields");
const modeButtons = document.querySelectorAll(".mode-btn");
const langButtons = document.querySelectorAll(".lang-btn");

const reitValueEl = document.getElementById("reitValue");
const reitStatusEl = document.getElementById("reitStatus");
const itogValueEl = document.getElementById("itogValue");
const letterGradeEl = document.getElementById("letterGrade");
const gpaValueEl = document.getElementById("gpaValue");
const progressTextEl = document.getElementById("progressText");
const progressFillEl = document.getElementById("progressFill");
const targetsBodyEl = document.getElementById("targetsBody");
const resetBtn = document.getElementById("resetBtn");

const adBanner = document.getElementById("adBanner");
const closeAdBtn = document.getElementById("closeAdBtn");
const adTitleEl = document.getElementById("adTitle");
const adDescEl = document.getElementById("adDesc");
const adCtaEl = document.getElementById("adCta");

const themeToggleBtn = document.getElementById("themeToggle");
const themeIconEl = document.getElementById("themeIcon");

const formulaReitEl = document.getElementById("formulaReit");
const formulaItogEl = document.getElementById("formulaItog");
const formulaNeedEl = document.getElementById("formulaNeed");

// State
let currentLang = localStorage.getItem("eryx_calc_lang") || "kk";
let currentMode = localStorage.getItem("eryx_calc_mode") || "full";
let currentTheme = localStorage.getItem("eryx_calc_theme") || "light";

function t() {
  return I18N[currentLang] || I18N.kk;
}

function formatNum(num) {
  const rounded = Math.round(num * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

function renderKaTeXFormulas() {
  const dict = t();
  const pairs = [
    [formulaReitEl, dict.texReit],
    [formulaItogEl, dict.texItog],
    [formulaNeedEl, dict.texNeed],
  ];

  pairs.forEach(([el, tex]) => {
    if (!el) return;
    if (window.katex && typeof window.katex.render === "function") {
      try {
        window.katex.render(tex, el, {
          displayMode: true,
          throwOnError: false,
        });
      } catch {
        el.textContent = tex;
      }
    } else {
      el.textContent = tex;
    }
  });
}

function applyLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  localStorage.setItem("eryx_calc_lang", lang);

  const dict = t();
  document.documentElement.lang = lang;
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] && typeof dict[key] === "string") {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) {
      el.placeholder = dict[key];
    }
  });

  // Update ad banner texts
  adTitleEl.textContent = dict.adTitle;
  adDescEl.textContent = dict.adDesc;
  adCtaEl.textContent = dict.adCta;

  langButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  renderKaTeXFormulas();
  calculate();
}

function applyMode(mode) {
  currentMode = mode === "direct" ? "direct" : "full";
  localStorage.setItem("eryx_calc_mode", currentMode);

  fullModeFields.classList.toggle("hidden", currentMode !== "full");
  directModeFields.classList.toggle("hidden", currentMode !== "direct");

  modeButtons.forEach((btn) => {
    const isActive = btn.dataset.mode === currentMode;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  calculate();
}

function applyTheme(theme) {
  currentTheme = theme === "dark" ? "dark" : "light";
  localStorage.setItem("eryx_calc_theme", currentTheme);
  document.documentElement.setAttribute("data-theme", currentTheme);
  themeIconEl.textContent = currentTheme === "dark" ? "☀️" : "🌙";
}

function parseScore(key) {
  const input = inputs[key];
  const errorEl = errors[key];
  const raw = input.value.trim();

  if (raw === "") {
    input.classList.remove("invalid");
    errorEl.textContent = "";
    return { empty: true, valid: true, value: null };
  }

  const num = Number(raw);
  if (Number.isNaN(num) || num < 0 || num > 100) {
    input.classList.add("invalid");
    errorEl.textContent = t().errRange;
    return { empty: false, valid: false, value: null };
  }

  input.classList.remove("invalid");
  errorEl.textContent = "";
  return { empty: false, valid: true, value: num };
}

function getGradeInfo(score) {
  for (const item of GRADE_SCALE) {
    if (score >= item.min) return item;
  }
  return GRADE_SCALE[GRADE_SCALE.length - 1];
}

function renderTargets(reit) {
  const dict = t();

  if (reit === null) {
    const emptyMsg =
      currentMode === "direct" ? dict.emptyTargetsDirect : dict.emptyTargetsFull;
    targetsBodyEl.innerHTML = `
      <tr>
        <td colspan="4" class="empty-row">${emptyMsg}</td>
      </tr>
    `;
    return;
  }

  const rows = TARGET_GRADES.map((target) => {
    const needed = (target.min - 0.6 * reit) / 0.4;
    const label = target.isPass ? dict.passLabel : target.key;
    let badgeHtml = "";

    if (needed <= 0) {
      badgeHtml = `<span class="badge-need badge-easy">${dict.needZero}</span>`;
    } else if (needed > 100) {
      badgeHtml = `<span class="badge-need badge-hard">${dict.needImpossible(formatNum(needed))}</span>`;
    } else if (needed <= 65) {
      badgeHtml = `<span class="badge-need badge-easy">${dict.needScore(formatNum(needed))}</span>`;
    } else if (needed <= 85) {
      badgeHtml = `<span class="badge-need badge-medium">${dict.needScore(formatNum(needed))}</span>`;
    } else {
      badgeHtml = `<span class="badge-need badge-hard">${dict.needScore(formatNum(needed))}</span>`;
    }

    return `
      <tr>
        <td><strong>${label}</strong></td>
        <td>${target.min}</td>
        <td>${target.gpa}</td>
        <td>${badgeHtml}</td>
      </tr>
    `;
  });

  targetsBodyEl.innerHTML = rows.join("");
}

function updateProgress(score) {
  const clamped = Math.max(0, Math.min(100, score));
  progressFillEl.style.width = `${clamped}%`;
  progressTextEl.textContent = `${formatNum(clamped)}%`;

  if (clamped >= 75) {
    progressFillEl.style.background = "linear-gradient(90deg, #16a34a, #22c55e)";
  } else if (clamped >= 50) {
    progressFillEl.style.background = "linear-gradient(90deg, #4f46e5, #06b6d4)";
  } else if (clamped > 0) {
    progressFillEl.style.background = "linear-gradient(90deg, #dc2626, #f97316)";
  } else {
    progressFillEl.style.background = "linear-gradient(90deg, var(--primary), var(--accent))";
  }
}

function calculate() {
  const dict = t();
  const exam = parseScore("exam");

  let reit = null;

  if (currentMode === "full") {
    const tek = parseScore("tek");
    const rk1 = parseScore("rk1");
    const rk2 = parseScore("rk2");

    if (!tek.empty && !rk1.empty && !rk2.empty && tek.valid && rk1.valid && rk2.valid) {
      reit = tek.value * 0.6 + 0.4 * ((rk1.value + rk2.value) / 2);
    }
  } else {
    const directReit = parseScore("directReit");
    if (!directReit.empty && directReit.valid) {
      reit = directReit.value;
    }
  }

  if (reit === null) {
    reitValueEl.textContent = "—";
    reitStatusEl.textContent = dict.statusWait;
    reitStatusEl.className = "status-pill";
    itogValueEl.textContent = "—";
    letterGradeEl.textContent = "—";
    gpaValueEl.textContent = "GPA: —";
    updateProgress(0);
    renderTargets(null);
    return;
  }

  reitValueEl.textContent = formatNum(reit);

  if (reit >= 50) {
    reitStatusEl.textContent = dict.statusOk;
    reitStatusEl.className = "status-pill ok";
  } else {
    reitStatusEl.textContent = dict.statusFail;
    reitStatusEl.className = "status-pill fail";
  }

  renderTargets(reit);

  if (!exam.empty && exam.valid) {
    const itog = 0.6 * reit + 0.4 * exam.value;
    const grade = getGradeInfo(itog);

    itogValueEl.textContent = formatNum(itog);
    letterGradeEl.textContent = grade.letter;
    gpaValueEl.textContent = `GPA: ${grade.gpa}`;
    updateProgress(itog);
  } else {
    itogValueEl.textContent = "—";
    letterGradeEl.textContent = "—";
    gpaValueEl.textContent = "GPA: —";
    updateProgress(reit);
  }
}

// Event Listeners
Object.values(inputs).forEach((input) => {
  input.addEventListener("input", calculate);
});

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyMode(btn.dataset.mode));
});

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

themeToggleBtn.addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

resetBtn.addEventListener("click", () => {
  Object.values(inputs).forEach((input) => {
    input.value = "";
  });
  calculate();
});

closeAdBtn.addEventListener("click", () => {
  adBanner.classList.add("hidden");
});

// Initialize
applyTheme(currentTheme);
applyMode(currentMode);
applyLanguage(currentLang);

// Re-render KaTeX once deferred KaTeX script finishes loading
window.addEventListener("load", () => {
  renderKaTeXFormulas();
});
