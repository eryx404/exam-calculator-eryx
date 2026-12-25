const I18N = {
  kk: {
    pageTitle: "Рейтинг және Қорытынды баға калькуляторы — Ш. Уәлиханов атындағы КУ",
    menuTitle: "Мәзір",
    menuCalculators: "Калькуляторлар",
    menuApp: "Қосымша (PWA)",
    navExamTitle: "Емтихан калькуляторы",
    navExamSub: "Рейтинг, қорытынды баға және стипендия",
    navGpaTitle: "GPA калькуляторы",
    navGpaSub: "Бірнеше пән бойынша семестрлік GPA",
    pwaInstallBtn: "Экранға орнату",
    pwaTipTitle: "Телефонға орнату",
    pwaTipText: "iPhone (Safari): «Бөлісу» → «Басты экранға». Android (Chrome): мәзір → «Қосымшаны орнату».",
    heroTitle: "Рейтинг және Қорытынды баға калькуляторы",
    heroSubtitle: "Рұқсат рейтингін, қорытынды балды, GPA және емтиханға қажетті балды лезде есептеңіз",
    gpaHeroTitle: "Семестрлік GPA калькуляторы",
    gpaHeroSubtitle: "Барлық пәндер бойынша семестрлік GPA және стипендия статусын есептеңіз",
    universityName: "Ш. Уәлиханов атындағы КУ",
    inputSectionTitle: "Мәліметтерді енгізу",
    resetBtn: "Тазалау",
    sendToGpaBtn: "+ GPA-ға қосу",
    addedToGpaToast: "Пән GPA тізіміне қосылды",
    modeFull: "Ағымдағы + АБ1 + АБ2",
    modeDirect: "Дайын рейтинг",
    directHint: "Ағымдағы баға, АБ1 және АБ2 енгізбей-ақ дайын рұқсат рейтингіңізді бірден жазыңыз.",
    labelTek: "Ағымдағы баға",
    labelRk1: "Аралық бақылау 1",
    labelRk2: "Аралық бақылау 2",
    labelDirectReit: "Рұқсат рейтингі",
    labelExam: "Емтихан бағасы",
    phScore: "0 – 100",
    phExam: "0 – 100 (міндетті емес)",
    errRange: "0 мен 100 аралығында сан енгізіңіз",
    resultTitle: "Есептеу нәтижесі",
    reitCardLabel: "Рұқсат рейтингі",
    itogCardLabel: "Қорытынды баға",
    statusWait: "Балл енгізіңіз",
    statusOk: "Емтиханға рұқсат бар",
    statusFail: "Рұқсат жоқ (< 50)",
    progressLabel: "Жалпы үлгерім",
    targetsTitle: "Емтиханнан қанша балл керек?",
    targetsDesc: "Қазіргі рұқсат рейтингіңізге сәйкес мақсатты бағаға жету үшін қажет минималды емтихан балы (емтихан шегі — кемінде 50 балл):",
    colGrade: "Баға",
    colMinItog: "Мин. балл",
    colNeedExam: "Қажетті емтихан",
    emptyTargetsFull: "Ағымдағы баға, АБ1 және АБ2 мәндерін енгізіңіз",
    emptyTargetsDirect: "Дайын рұқсат рейтингін енгізіңіз",
    passLabel: "D (өту)",
    needThreshold: "50 балл (шекті)",
    needImpossible: (val) => `Мүмкін емес (${val})`,
    needScore: (val) => `${val} балл`,
    exactScoreHint: (val) => `Нақты: ${val}`,
    schHighTitle: "Көтеріңкі стипендия деңгейі (90+)",
    schHighDesc: "Барлық пәндер осы деңгейде болса, көтеріңкі стипендияға сәйкес келеді.",
    schStdTitle: "Стипендия сақталады (70+)",
    schStdDesc: "Бұл пән бойынша стипендия талабы (70 балдан жоғары) орындалды.",
    schPassTitle: "Пән сәтті өтті, бірақ стипендиясыз (50–69)",
    schPassDesc: "Емтихан тапсырылды, алайда стипендия үшін кемінде 70 балл (C+) қажет.",
    schExamFailFxTitle: "Емтихан өтпеді — FX (шекті балл < 50)",
    schExamFailFxDesc: "Рейтинг жоғары болса да, емтихан 25–49 аралығында болғандықтан ақылы қайта тапсыру (FX) тағайындалады.",
    schExamFailFTitle: "Емтихан өтпеді — F (балл < 25)",
    schExamFailFDesc: "Емтихан балы 25-тен төмен — пәнді жазғы семестрде қайта оқу (F) қажет.",
    schFinalFailFxTitle: "Қорытынды баға өтпеді — FX (< 50)",
    schFinalFailFxDesc: "Қорытынды балл 50-ден төмен — емтиханды қайта тапсыру (FX) қажет.",
    schFinalFailFTitle: "Қорытынды баға өтпеді — F (< 25)",
    schFinalFailFDesc: "Қорытынды балл 25-тен төмен — пәнді қайта оқу (F) қажет.",
    schNoAdmitTitle: "Емтиханға рұқсат жоқ (< 50)",
    schNoAdmitDesc: "Рұқсат рейтингі 50 балдан төмен болғандықтан студент емтиханға жіберілмейді.",
    gpaBigLabel: "Семестрлік GPA",
    gpaTotalCredits: "Жалпы кредит",
    gpaAvgScore: "Орташа балл",
    gpaSubjectCount: "Пән саны",
    gpaSubjectsTitle: "Семестр пәндері",
    addSubjectBtn: "+ Пән қосу",
    gpaDesc: "Әр пәннің кредитін және қорытынды балын (0–100) немесе әріптік бағасын енгізіңіз — деректер автоматты сақталады.",
    subNameLabel: "Пән атауы",
    subNamePh: "Мысалы: Математика",
    subCreditLabel: "Кредит (ECTS)",
    subScoreLabel: "Балл (0–100)",
    subGradeLabel: "Баға / GPA",
    subDeleteLabel: "Өшіру",
    subDefaultName: (n) => `Пән ${n}`,
    gpaSchHighTitle: "Көтеріңкі стипендия!",
    gpaSchHighDesc: "Барлық пәндер A / A- (90+) деңгейінде — үздік нәтиже.",
    gpaSchStdTitle: "Стипендия сақталады",
    gpaSchStdDesc: "Барлық пәндер 70+ (C+ және одан жоғары) — семестрлік стипендия сақталады.",
    gpaSchNoTitle: "Стипендиясыз өтті",
    gpaSchNoDesc: "Кемінде бір пәнде баға 70-тен төмен (C, C-, D+, D), бірақ қарыз жоқ.",
    gpaSchDebtTitle: "Академиялық қарыз бар (FX / F)",
    gpaSchDebtDesc: "Кемінде бір пәнде 50-ден төмен баға бар — қайта тапсыру қажет.",
    gpaFormulaHeading: "GPA есептеу формуласы",
    gpaFormulaDesc: "Семестрлік орташа өлшенген балл әр пәннің кредит саны мен сандық баламасы бойынша есептеледі",
    formulasTitle: "Қолданылатын формулалар",
    formulasSubtitle: "Барлық есептеулер төмендегі бекітілген академиялық формулалар бойынша орындалады",
    formula1Title: "Рұқсат рейтингі",
    formula1Note: "Ағымдағы бағаның үлесі — 60%, екі аралық бақылаудың орташа мәні — 40%.",
    formula2Title: "Қорытынды баға",
    formula2Note: "Рұқсат рейтингінің үлесі — 60%, емтихан бағасының үлесі — 40%. Емтихан балы 50-ден төмен болса, пән өтпейді.",
    formula3Title: "Мақсатты емтихан балы",
    formula3Note: "Қалаған қорытынды бағаға жету үшін емтиханнан жинау қажет ең төменгі балл (кемінде 50).",
    texReit: String.raw`\text{Рейтинг} = (\text{Ағымдағы} \times 0.6) + \left(0.4 \times \frac{\text{АБ1} + \text{АБ2}}{2}\right)`,
    texItog: String.raw`\text{Қорытынды} = (0.6 \times \text{Рейтинг}) + (0.4 \times \text{Емтихан})`,
    texNeed: String.raw`\text{Емтихан}_{\min} = \max\!\left(50,\; \frac{\text{Қорытынды}_{\text{мақсат}} - 0.6 \times \text{Рейтинг}}{0.4}\right)`,
    texGpa: String.raw`\text{GPA} = \frac{\sum_{i=1}^{n} (\text{Кредит}_i \times \text{Балл}_i)}{\sum_{i=1}^{n} \text{Кредит}_i}`,
  },
  ru: {
    pageTitle: "Калькулятор рейтинга и итоговой оценки — КУ им. Ш. Уалиханова",
    menuTitle: "Меню",
    menuCalculators: "Калькуляторы",
    menuApp: "Приложение (PWA)",
    navExamTitle: "Калькулятор экзамена",
    navExamSub: "Рейтинг, итоговая оценка и стипендия",
    navGpaTitle: "GPA калькулятор",
    navGpaSub: "Семестровый GPA по нескольким предметам",
    pwaInstallBtn: "Установить на экран",
    pwaTipTitle: "Установка на телефон",
    pwaTipText: "iPhone (Safari): «Поделиться» → «На экран Домой». Android (Chrome): меню → «Установить приложение».",
    heroTitle: "Калькулятор рейтинга и итоговой оценки",
    heroSubtitle: "Мгновенный расчёт рейтинга допуска, итоговой оценки, GPA и нужного балла на экзамене",
    gpaHeroTitle: "Семестровый GPA калькулятор",
    gpaHeroSubtitle: "Рассчитайте семестровый GPA и статус стипендии по всем предметам",
    universityName: "КУ им. Ш. Уалиханова",
    inputSectionTitle: "Ввод данных",
    resetBtn: "Очистить",
    sendToGpaBtn: "+ В GPA",
    addedToGpaToast: "Предмет добавлен в список GPA",
    modeFull: "Текущая + РК1 + РК2",
    modeDirect: "Готовый рейтинг",
    directHint: "Введите сразу готовый рейтинг допуска без ввода текущей оценки и рубежных контролей.",
    labelTek: "Текущая оценка",
    labelRk1: "Рубежный контроль 1",
    labelRk2: "Рубежный контроль 2",
    labelDirectReit: "Рейтинг допуска",
    labelExam: "Оценка за экзамен",
    phScore: "0 – 100",
    phExam: "0 – 100 (необязательно)",
    errRange: "Введите число от 0 до 100",
    resultTitle: "Результат расчёта",
    reitCardLabel: "Рейтинг допуска",
    itogCardLabel: "Итоговая оценка",
    statusWait: "Введите баллы",
    statusOk: "Допуск к экзамену есть",
    statusFail: "Нет допуска (< 50)",
    progressLabel: "Общая успеваемость",
    targetsTitle: "Сколько баллов нужно на экзамене?",
    targetsDesc: "Минимальный балл на экзамене для целевой оценки (порог сдачи экзамена — минимум 50 баллов):",
    colGrade: "Оценка",
    colMinItog: "Мин. балл",
    colNeedExam: "Нужно на экзамене",
    emptyTargetsFull: "Введите текущую оценку, РК1 и РК2",
    emptyTargetsDirect: "Введите готовый рейтинг допуска",
    passLabel: "D (зачёт)",
    needThreshold: "50 б. (порог)",
    needImpossible: (val) => `Невозможно (${val})`,
    needScore: (val) => `${val} б.`,
    exactScoreHint: (val) => `Точно: ${val}`,
    schHighTitle: "Уровень повышенной стипендии (90+)",
    schHighDesc: "Если все предметы на этом уровне, назначается повышенная стипендия.",
    schStdTitle: "Стипендия сохраняется (70+)",
    schStdDesc: "По этому предмету выполнено условие для стипендии (70 и выше).",
    schPassTitle: "Сдано, но без стипендии (50–69)",
    schPassDesc: "Экзамен сдан, однако для сохранения стипендии нужно минимум 70 баллов (C+).",
    schExamFailFxTitle: "Экзамен не сдан — FX (балл < 50)",
    schExamFailFxDesc: "Даже при высоком рейтинге балл 25–49 на экзамене означает пересдачу (FX).",
    schExamFailFTitle: "Экзамен не сдан — F (балл < 25)",
    schExamFailFDesc: "Балл на экзамене ниже 25 — требуется повторное изучение предмета (F).",
    schFinalFailFxTitle: "Итог ниже порога — FX (< 50)",
    schFinalFailFxDesc: "Итоговая оценка ниже 50 — требуется пересдача экзамена (FX).",
    schFinalFailFTitle: "Итог ниже порога — F (< 25)",
    schFinalFailFDesc: "Итоговая оценка ниже 25 — требуется повторный курс (F).",
    schNoAdmitTitle: "Нет допуска к экзамену (< 50)",
    schNoAdmitDesc: "При рейтинге допуска ниже 50 баллов студент не допускается к экзамену.",
    gpaBigLabel: "Семестровый GPA",
    gpaTotalCredits: "Всего кредитов",
    gpaAvgScore: "Средний балл",
    gpaSubjectCount: "Предметов",
    gpaSubjectsTitle: "Предметы семестра",
    addSubjectBtn: "+ Добавить предмет",
    gpaDesc: "Укажите кредиты и итоговый балл (0–100) или буквенную оценку по каждому предмету — данные сохраняются автоматически.",
    subNameLabel: "Название предмета",
    subNamePh: "Например: Математика",
    subCreditLabel: "Кредиты (ECTS)",
    subScoreLabel: "Балл (0–100)",
    subGradeLabel: "Оценка / GPA",
    subDeleteLabel: "Удалить",
    subDefaultName: (n) => `Предмет ${n}`,
    gpaSchHighTitle: "Повышенная стипендия!",
    gpaSchHighDesc: "Все предметы сданы на A / A- (90+) — отличный результат.",
    gpaSchStdTitle: "Стипендия сохраняется",
    gpaSchStdDesc: "Все предметы на 70+ (C+ и выше) — стипендия за семестр сохраняется.",
    gpaSchNoTitle: "Сдано без стипендии",
    gpaSchNoDesc: "Есть минимум один предмет ниже 70 баллов (C, C-, D+, D), академических долгов нет.",
    gpaSchDebtTitle: "Есть академическая задолженность (FX / F)",
    gpaSchDebtDesc: "Есть минимум один предмет ниже 50 баллов — требуется пересдача.",
    gpaFormulaHeading: "Формула расчёта GPA",
    gpaFormulaDesc: "Семестровый средневзвешенный балл рассчитывается по кредитам и цифровому эквиваленту оценок",
    formulasTitle: "Используемые формулы",
    formulasSubtitle: "Все расчёты выполняются строго по утверждённым академическим формулам",
    formula1Title: "Рейтинг допуска",
    formula1Note: "Доля текущей оценки — 60%, среднее двух рубежных контролей — 40%.",
    formula2Title: "Итоговая оценка",
    formula2Note: "Доля рейтинга допуска — 60%, доля экзамена — 40%. При балле за экзамен ниже 50 предмет не засчитывается.",
    formula3Title: "Целевой балл экзамена",
    formula3Note: "Минимальный балл на экзамене для достижения выбранной оценки (не ниже 50).",
    texReit: String.raw`\text{Рейтинг} = (\text{Текущая} \times 0.6) + \left(0.4 \times \frac{\text{РК1} + \text{РК2}}{2}\right)`,
    texItog: String.raw`\text{Итог} = (0.6 \times \text{Рейтинг}) + (0.4 \times \text{Экзамен})`,
    texNeed: String.raw`\text{Экзамен}_{\min} = \max\!\left(50,\; \frac{\text{Итог}_{\text{цель}} - 0.6 \times \text{Рейтинг}}{0.4}\right)`,
    texGpa: String.raw`\text{GPA} = \frac{\sum_{i=1}^{n} (\text{Кредит}_i \times \text{Балл}_i)}{\sum_{i=1}^{n} \text{Кредит}_i}`,
  },
  en: {
    pageTitle: "Rating & Final Grade Calculator — Sh. Ualikhanov KU",
    menuTitle: "Menu",
    menuCalculators: "Calculators",
    menuApp: "App (PWA)",
    navExamTitle: "Exam Calculator",
    navExamSub: "Rating, final score & scholarship status",
    navGpaTitle: "GPA Calculator",
    navGpaSub: "Multi-subject semester GPA calculator",
    pwaInstallBtn: "Install App",
    pwaTipTitle: "Install on Phone",
    pwaTipText: "iPhone (Safari): Share → Add to Home Screen. Android (Chrome): Menu → Install App.",
    heroTitle: "Rating & Final Grade Calculator",
    heroSubtitle: "Instantly calculate admission rating, final score, GPA, and required exam score",
    gpaHeroTitle: "Semester GPA Calculator",
    gpaHeroSubtitle: "Calculate weighted semester GPA and scholarship eligibility across all courses",
    universityName: "Sh. Ualikhanov Kokshetau University",
    inputSectionTitle: "Enter Scores",
    resetBtn: "Reset",
    sendToGpaBtn: "+ Add to GPA",
    addedToGpaToast: "Course added to GPA list",
    modeFull: "Current + Mid1 + Mid2",
    modeDirect: "Direct Rating",
    directHint: "Skip current grade and midterms and enter your ready admission rating directly.",
    labelTek: "Current Grade",
    labelRk1: "Midterm 1",
    labelRk2: "Midterm 2",
    labelDirectReit: "Admission Rating",
    labelExam: "Exam Score",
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
    targetsDesc: "Minimum exam score needed for each target grade (exam passing threshold is at least 50):",
    colGrade: "Grade",
    colMinItog: "Min Score",
    colNeedExam: "Required Exam",
    emptyTargetsFull: "Enter Current Grade, Midterm 1, and Midterm 2 scores",
    emptyTargetsDirect: "Enter your Admission Rating score",
    passLabel: "D (Pass)",
    needThreshold: "50 pts (min)",
    needImpossible: (val) => `Impossible (${val})`,
    needScore: (val) => `${val} pts`,
    exactScoreHint: (val) => `Exact: ${val}`,
    schHighTitle: "Increased Scholarship Level (90+)",
    schHighDesc: "Eligible for increased scholarship if all courses are at 90+ (A- / A).",
    schStdTitle: "Scholarship Maintained (70+)",
    schStdDesc: "Meets the standard scholarship requirement (70+ / C+ and above).",
    schPassTitle: "Passed, No Scholarship (50–69)",
    schPassDesc: "Course passed, but 70+ (C+) is required to maintain a scholarship.",
    schExamFailFxTitle: "Exam Failed — FX (Exam < 50)",
    schExamFailFxDesc: "Even with a high rating, an exam score of 25–49 results in FX (retake required).",
    schExamFailFTitle: "Exam Failed — F (Exam < 25)",
    schExamFailFDesc: "Exam score below 25 results in F — course retake required.",
    schFinalFailFxTitle: "Final Score Below 50 — FX",
    schFinalFailFxDesc: "Final score is below 50 — exam retake (FX) required.",
    schFinalFailFTitle: "Final Score Below 25 — F",
    schFinalFailFDesc: "Final score is below 25 — full course retake (F) required.",
    schNoAdmitTitle: "Not Admitted to Exam (< 50)",
    schNoAdmitDesc: "Admission rating must be at least 50 to sit for the final exam.",
    gpaBigLabel: "Semester GPA",
    gpaTotalCredits: "Total Credits",
    gpaAvgScore: "Avg Score",
    gpaSubjectCount: "Courses",
    gpaSubjectsTitle: "Semester Courses",
    addSubjectBtn: "+ Add Course",
    gpaDesc: "Enter credits and final score (0–100) or select a letter grade for each course — saved automatically.",
    subNameLabel: "Course Name",
    subNamePh: "e.g. Mathematics",
    subCreditLabel: "Credits (ECTS)",
    subScoreLabel: "Score (0–100)",
    subGradeLabel: "Grade / GPA",
    subDeleteLabel: "Remove",
    subDefaultName: (n) => `Course ${n}`,
    gpaSchHighTitle: "Increased Scholarship!",
    gpaSchHighDesc: "All courses are A / A- (90+) — outstanding semester.",
    gpaSchStdTitle: "Standard Scholarship Maintained",
    gpaSchStdDesc: "All courses are 70+ (C+ or higher) — scholarship maintained.",
    gpaSchNoTitle: "Passed Without Scholarship",
    gpaSchNoDesc: "At least one course is below 70 (C, C-, D+, D), no failed courses.",
    gpaSchDebtTitle: "Academic Debt Detected (FX / F)",
    gpaSchDebtDesc: "At least one course is below 50 — retake required.",
    gpaFormulaHeading: "GPA Formula",
    gpaFormulaDesc: "Weighted semester GPA is calculated using course credits and grade point equivalents",
    formulasTitle: "Formulas Used",
    formulasSubtitle: "All calculations follow the official university grading formulas below",
    formula1Title: "Admission Rating",
    formula1Note: "Current grade weight is 60%; average of the two midterms is 40%.",
    formula2Title: "Final Grade",
    formula2Note: "Admission rating weight is 60%; exam weight is 40%. Exam score below 50 fails the course.",
    formula3Title: "Target Exam Score",
    formula3Note: "Minimum exam score required for a target grade (at least 50 to pass).",
    texReit: String.raw`\text{Rating} = (\text{Current} \times 0.6) + \left(0.4 \times \frac{\text{Mid1} + \text{Mid2}}{2}\right)`,
    texItog: String.raw`\text{Final} = (0.6 \times \text{Rating}) + (0.4 \times \text{Exam})`,
    texNeed: String.raw`\text{Exam}_{\min} = \max\!\left(50,\; \frac{\text{Final}_{\text{target}} - 0.6 \times \text{Rating}}{0.4}\right)`,
    texGpa: String.raw`\text{GPA} = \frac{\sum_{i=1}^{n} (\text{Credit}_i \times \text{GP}_i)}{\sum_{i=1}^{n} \text{Credit}_i}`,
  },
};

const GRADE_SCALE = [
  { letter: "A", min: 95, max: 100, gpa: 4.0, gpaStr: "4.00", mid: 97 },
  { letter: "A-", min: 90, max: 94.99, gpa: 3.67, gpaStr: "3.67", mid: 92 },
  { letter: "B+", min: 85, max: 89.99, gpa: 3.33, gpaStr: "3.33", mid: 87 },
  { letter: "B", min: 80, max: 84.99, gpa: 3.0, gpaStr: "3.00", mid: 82 },
  { letter: "B-", min: 75, max: 79.99, gpa: 2.67, gpaStr: "2.67", mid: 77 },
  { letter: "C+", min: 70, max: 74.99, gpa: 2.33, gpaStr: "2.33", mid: 72 },
  { letter: "C", min: 65, max: 69.99, gpa: 2.0, gpaStr: "2.00", mid: 67 },
  { letter: "C-", min: 60, max: 64.99, gpa: 1.67, gpaStr: "1.67", mid: 62 },
  { letter: "D+", min: 55, max: 59.99, gpa: 1.33, gpaStr: "1.33", mid: 57 },
  { letter: "D", min: 50, max: 54.99, gpa: 1.0, gpaStr: "1.00", mid: 52 },
  { letter: "FX", min: 25, max: 49.99, gpa: 0.0, gpaStr: "0.00", mid: 35 },
  { letter: "F", min: 0, max: 24.99, gpa: 0.0, gpaStr: "0.00", mid: 10 },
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

// DOM Elements — Exam Calculator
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
const itogExactHintEl = document.getElementById("itogExactHint");
const letterGradeEl = document.getElementById("letterGrade");
const gpaValueEl = document.getElementById("gpaValue");
const progressTextEl = document.getElementById("progressText");
const progressFillEl = document.getElementById("progressFill");
const targetsBodyEl = document.getElementById("targetsBody");
const resetBtn = document.getElementById("resetBtn");
const sendToGpaBtn = document.getElementById("sendToGpaBtn");
const resultCardEl = document.getElementById("resultCard");

const scholarshipBannerEl = document.getElementById("scholarshipBanner");
const scholarshipIconEl = document.getElementById("scholarshipIcon");
const scholarshipTitleEl = document.getElementById("scholarshipTitle");
const scholarshipDescEl = document.getElementById("scholarshipDesc");

// Mobile Sticky Bar
const mobileStickyBar = document.getElementById("mobileStickyBar");
const stickyReitEl = document.getElementById("stickyReit");
const stickyItogEl = document.getElementById("stickyItog");
const stickyGradeEl = document.getElementById("stickyGrade");
const stickyScrollBtn = document.getElementById("stickyScrollBtn");

// Topbar, Drawer, Views
const themeToggleBtn = document.getElementById("themeToggle");
const themeIconEl = document.getElementById("themeIcon");
const themeColorMeta = document.getElementById("themeColorMeta");

const openMenuBtn = document.getElementById("openMenuBtn");
const closeMenuBtn = document.getElementById("closeMenuBtn");
const navDrawer = document.getElementById("navDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const drawerNavItems = document.querySelectorAll(".drawer-nav-item");

const examView = document.getElementById("examView");
const gpaView = document.getElementById("gpaView");
const activeViewText = document.getElementById("activeViewText");
const heroTitleEl = document.getElementById("heroTitleEl");
const heroSubtitleEl = document.getElementById("heroSubtitleEl");

// GPA Elements
const subjectsListEl = document.getElementById("subjectsList");
const addSubjectBtn = document.getElementById("addSubjectBtn");
const clearGpaBtn = document.getElementById("clearGpaBtn");
const semGpaValueEl = document.getElementById("semGpaValue");
const semTotalCreditsEl = document.getElementById("semTotalCredits");
const semAvgScoreEl = document.getElementById("semAvgScore");
const semSubjectCountEl = document.getElementById("semSubjectCount");
const gpaProgressTextEl = document.getElementById("gpaProgressText");
const gpaProgressFillEl = document.getElementById("gpaProgressFill");
const gpaScholarshipBannerEl = document.getElementById("gpaScholarshipBanner");
const gpaScholarshipIconEl = document.getElementById("gpaScholarshipIcon");
const gpaScholarshipTitleEl = document.getElementById("gpaScholarshipTitle");
const gpaScholarshipDescEl = document.getElementById("gpaScholarshipDesc");

// KaTeX Containers
const formulaReitEl = document.getElementById("formulaReit");
const formulaItogEl = document.getElementById("formulaItog");
const formulaNeedEl = document.getElementById("formulaNeed");
const formulaGpaEl = document.getElementById("formulaGpa");

// PWA & Toast
const pwaInstallBtn = document.getElementById("pwaInstallBtn");
const toastEl = document.getElementById("toast");

// State
let currentLang = localStorage.getItem("grade_calc_lang") || "kk";
let currentMode = localStorage.getItem("grade_calc_mode") || "full";
let currentTheme = localStorage.getItem("grade_calc_theme") || "light";
let currentView = localStorage.getItem("grade_calc_view") || "exam";
let lastCalculatedFinal = null;
let deferredInstallPrompt = null;
let toastTimer = null;

function cryptoId() {
  return "s_" + Math.random().toString(36).slice(2, 9);
}

function loadSavedSubjects() {
  try {
    const raw = localStorage.getItem("grade_calc_gpa_subjects");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore
  }
  return [
    { id: cryptoId(), name: "", credits: 5, score: "", letter: "" },
    { id: cryptoId(), name: "", credits: 5, score: "", letter: "" },
    { id: cryptoId(), name: "", credits: 5, score: "", letter: "" },
  ];
}

let gpaSubjects = loadSavedSubjects();

function saveSubjects() {
  try {
    localStorage.setItem("grade_calc_gpa_subjects", JSON.stringify(gpaSubjects));
  } catch {
    // ignore
  }
}

function t() {
  return I18N[currentLang] || I18N.kk;
}

function formatNum(num) {
  const rounded = Math.round(num * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

function roundHalfUp(num) {
  return Math.floor(num + 0.5 + 1e-9);
}

function getGradeByScore(score) {
  const rounded = roundHalfUp(score);
  for (const item of GRADE_SCALE) {
    if (rounded >= item.min) return item;
  }
  return GRADE_SCALE[GRADE_SCALE.length - 1];
}

function getGradeByLetter(letter) {
  return GRADE_SCALE.find((item) => item.letter === letter) || null;
}

/* ==========================================
   DRAWER MENU & VIEW SWITCHING
========================================== */
function openDrawer() {
  navDrawer.classList.add("open");
  drawerBackdrop.classList.add("open");
  document.body.classList.add("drawer-open");
  navDrawer.setAttribute("aria-hidden", "false");
  openMenuBtn.setAttribute("aria-expanded", "true");
}

function closeDrawer() {
  navDrawer.classList.remove("open");
  drawerBackdrop.classList.remove("open");
  document.body.classList.remove("drawer-open");
  navDrawer.setAttribute("aria-hidden", "true");
  openMenuBtn.setAttribute("aria-expanded", "false");
}

function applyView(view) {
  currentView = view === "gpa" ? "gpa" : "exam";
  localStorage.setItem("grade_calc_view", currentView);

  examView.classList.toggle("hidden", currentView !== "exam");
  gpaView.classList.toggle("hidden", currentView !== "gpa");

  drawerNavItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.view === currentView);
  });

  const dict = t();
  if (currentView === "gpa") {
    activeViewText.textContent = dict.navGpaTitle;
    heroTitleEl.textContent = dict.gpaHeroTitle;
    heroSubtitleEl.textContent = dict.gpaHeroSubtitle;
    mobileStickyBar.classList.add("hidden");
  } else {
    activeViewText.textContent = dict.navExamTitle;
    heroTitleEl.textContent = dict.heroTitle;
    heroSubtitleEl.textContent = dict.heroSubtitle;
    calculate();
  }

  renderKaTeXFormulas();
  closeDrawer();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==========================================
   KATEX RENDERING + AUTO-FIT (NO CLIPPING!)
========================================== */
function fitKaTeXFormulas() {
  document.querySelectorAll(".katex-box").forEach((box) => {
    const katexEl = box.querySelector(".katex");
    if (!katexEl) return;

    // Reset to base size first
    katexEl.style.fontSize = "";

    const available = box.clientWidth - 18;
    if (available <= 0) return;

    const needed = katexEl.scrollWidth;
    if (needed > available) {
      const basePx = parseFloat(getComputedStyle(katexEl).fontSize) || 15;
      const ratio = available / needed;
      const newPx = Math.max(9.5, Math.floor(basePx * ratio * 10) / 10);
      katexEl.style.fontSize = `${newPx}px`;
    }
  });
}

function renderKaTeXFormulas() {
  const dict = t();
  const pairs = [
    [formulaReitEl, dict.texReit],
    [formulaItogEl, dict.texItog],
    [formulaNeedEl, dict.texNeed],
    [formulaGpaEl, dict.texGpa],
  ];

  pairs.forEach(([el, tex]) => {
    if (!el) return;
    if (window.katex && typeof window.katex.render === "function") {
      try {
        window.katex.render(tex, el, {
          displayMode: true,
          throwOnError: false,
          strict: false,
        });
      } catch {
        el.textContent = tex;
      }
    } else {
      el.textContent = tex;
    }
  });

  requestAnimationFrame(fitKaTeXFormulas);
}

/* ==========================================
   LANGUAGE & THEME
========================================== */
function applyLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  localStorage.setItem("grade_calc_lang", lang);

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

  if (currentView === "gpa") {
    activeViewText.textContent = dict.navGpaTitle;
    heroTitleEl.textContent = dict.gpaHeroTitle;
    heroSubtitleEl.textContent = dict.gpaHeroSubtitle;
  } else {
    activeViewText.textContent = dict.navExamTitle;
    heroTitleEl.textContent = dict.heroTitle;
    heroSubtitleEl.textContent = dict.heroSubtitle;
  }

  langButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  renderKaTeXFormulas();
  calculate();
  renderSubjectsList();
  calculateSemesterGpa();
}

function applyMode(mode) {
  currentMode = mode === "direct" ? "direct" : "full";
  localStorage.setItem("grade_calc_mode", currentMode);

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
  localStorage.setItem("grade_calc_theme", currentTheme);
  document.documentElement.setAttribute("data-theme", currentTheme);
  themeIconEl.textContent = currentTheme === "dark" ? "☀️" : "🌙";
  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", currentTheme === "dark" ? "#0b1120" : "#4f46e5");
  }
}

/* ==========================================
   EXAM CALCULATOR LOGIC + < 50 RULE + SCHOLARSHIP
========================================== */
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

function setScholarshipBanner(el, iconEl, titleEl, descEl, config) {
  if (!config) {
    el.className = "scholarship-banner hidden";
    return;
  }
  el.className = `scholarship-banner ${config.tier}`;
  iconEl.textContent = config.icon;
  titleEl.textContent = config.title;
  descEl.textContent = config.desc;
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
    const rawNeeded = (target.min - 0.6 * reit) / 0.4;
    const effectiveNeeded = Math.max(50, rawNeeded);
    const label = target.isPass ? dict.passLabel : target.key;
    let badgeHtml = "";

    if (reit < 50) {
      badgeHtml = `<span class="badge-need badge-hard">${dict.statusFail}</span>`;
    } else if (rawNeeded <= 50) {
      badgeHtml = `<span class="badge-need badge-easy">${dict.needThreshold}</span>`;
    } else if (effectiveNeeded > 100) {
      badgeHtml = `<span class="badge-need badge-hard">${dict.needImpossible(formatNum(effectiveNeeded))}</span>`;
    } else if (effectiveNeeded <= 65) {
      badgeHtml = `<span class="badge-need badge-easy">${dict.needScore(formatNum(effectiveNeeded))}</span>`;
    } else if (effectiveNeeded <= 85) {
      badgeHtml = `<span class="badge-need badge-medium">${dict.needScore(formatNum(effectiveNeeded))}</span>`;
    } else {
      badgeHtml = `<span class="badge-need badge-hard">${dict.needScore(formatNum(effectiveNeeded))}</span>`;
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

function updateProgress(score, isFail = false) {
  const clamped = Math.max(0, Math.min(100, score));
  progressFillEl.style.width = `${clamped}%`;
  progressTextEl.textContent = `${formatNum(clamped)}%`;

  if (isFail || (clamped > 0 && clamped < 50)) {
    progressFillEl.style.background = "linear-gradient(90deg, #dc2626, #f97316)";
  } else if (clamped >= 90) {
    progressFillEl.style.background = "linear-gradient(90deg, #f59e0b, #16a34a)";
  } else if (clamped >= 70) {
    progressFillEl.style.background = "linear-gradient(90deg, #16a34a, #22c55e)";
  } else if (clamped >= 50) {
    progressFillEl.style.background = "linear-gradient(90deg, #4f46e5, #06b6d4)";
  } else {
    progressFillEl.style.background = "linear-gradient(90deg, var(--primary), var(--accent))";
  }
}

function updateMobileSticky(reit, itog, letter, isFail) {
  if (currentView !== "exam" || reit === null) {
    mobileStickyBar.classList.add("hidden");
    return;
  }
  mobileStickyBar.classList.remove("hidden");
  stickyReitEl.textContent = formatNum(reit);
  stickyItogEl.textContent = itog !== null ? formatNum(itog) : "—";
  stickyGradeEl.textContent = letter || "—";
  stickyGradeEl.classList.toggle("fail-grade", Boolean(isFail));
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
    lastCalculatedFinal = null;
    sendToGpaBtn.classList.add("hidden");
    reitValueEl.textContent = "—";
    reitStatusEl.textContent = dict.statusWait;
    reitStatusEl.className = "status-pill";
    itogValueEl.textContent = "—";
    itogExactHintEl.textContent = "";
    itogExactHintEl.classList.add("hidden");
    letterGradeEl.textContent = "—";
    letterGradeEl.classList.remove("fail-grade");
    gpaValueEl.textContent = "GPA: —";
    setScholarshipBanner(scholarshipBannerEl, scholarshipIconEl, scholarshipTitleEl, scholarshipDescEl, null);
    updateProgress(0);
    renderTargets(null);
    updateMobileSticky(null, null, null, false);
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

  if (reit < 50) {
    lastCalculatedFinal = null;
    sendToGpaBtn.classList.add("hidden");
    itogValueEl.textContent = "—";
    itogExactHintEl.textContent = "";
    itogExactHintEl.classList.add("hidden");
    letterGradeEl.textContent = "F";
    letterGradeEl.classList.add("fail-grade");
    gpaValueEl.textContent = "GPA: 0.00";
    setScholarshipBanner(scholarshipBannerEl, scholarshipIconEl, scholarshipTitleEl, scholarshipDescEl, {
      tier: "tier-fail",
      icon: "⛔",
      title: dict.schNoAdmitTitle,
      desc: dict.schNoAdmitDesc,
    });
    updateProgress(reit, true);
    updateMobileSticky(reit, null, "F", true);
    return;
  }

  if (!exam.empty && exam.valid) {
    const itogExact = 0.6 * reit + 0.4 * exam.value;
    const itogRounded = roundHalfUp(itogExact);
    let grade = getGradeByScore(itogRounded);
    let isFail = false;
    let bannerConfig = null;

    if (exam.value < 25) {
      grade = getGradeByLetter("F");
      isFail = true;
      bannerConfig = {
        tier: "tier-fail",
        icon: "⛔",
        title: dict.schExamFailFTitle,
        desc: dict.schExamFailFDesc,
      };
    } else if (exam.value < 50) {
      grade = getGradeByLetter("FX");
      isFail = true;
      bannerConfig = {
        tier: "tier-fail",
        icon: "⚠️",
        title: dict.schExamFailFxTitle,
        desc: dict.schExamFailFxDesc,
      };
    } else if (itogRounded < 25) {
      grade = getGradeByLetter("F");
      isFail = true;
      bannerConfig = {
        tier: "tier-fail",
        icon: "⛔",
        title: dict.schFinalFailFTitle,
        desc: dict.schFinalFailFDesc,
      };
    } else if (itogRounded < 50) {
      grade = getGradeByLetter("FX");
      isFail = true;
      bannerConfig = {
        tier: "tier-fail",
        icon: "⚠️",
        title: dict.schFinalFailFxTitle,
        desc: dict.schFinalFailFxDesc,
      };
    } else if (itogRounded >= 90) {
      bannerConfig = {
        tier: "tier-high",
        icon: "🏆",
        title: dict.schHighTitle,
        desc: dict.schHighDesc,
      };
    } else if (itogRounded >= 70) {
      bannerConfig = {
        tier: "tier-std",
        icon: "🎓",
        title: dict.schStdTitle,
        desc: dict.schStdDesc,
      };
    } else {
      bannerConfig = {
        tier: "tier-pass",
        icon: "ℹ️",
        title: dict.schPassTitle,
        desc: dict.schPassDesc,
      };
    }

    lastCalculatedFinal = {
      score: itogRounded,
      letter: grade.letter,
    };
    sendToGpaBtn.classList.remove("hidden");

    itogValueEl.textContent = String(itogRounded);
    if (Math.abs(itogExact - itogRounded) > 1e-6) {
      itogExactHintEl.textContent = dict.exactScoreHint(formatNum(itogExact));
      itogExactHintEl.classList.remove("hidden");
    } else {
      itogExactHintEl.textContent = "";
      itogExactHintEl.classList.add("hidden");
    }

    letterGradeEl.textContent = grade.letter;
    letterGradeEl.classList.toggle("fail-grade", isFail);
    gpaValueEl.textContent = `GPA: ${grade.gpaStr}`;
    setScholarshipBanner(scholarshipBannerEl, scholarshipIconEl, scholarshipTitleEl, scholarshipDescEl, bannerConfig);
    updateProgress(itogRounded, isFail);
    updateMobileSticky(reit, itogRounded, grade.letter, isFail);
  } else {
    lastCalculatedFinal = null;
    sendToGpaBtn.classList.add("hidden");
    itogValueEl.textContent = "—";
    itogExactHintEl.textContent = "";
    itogExactHintEl.classList.add("hidden");
    letterGradeEl.textContent = "—";
    letterGradeEl.classList.remove("fail-grade");
    gpaValueEl.textContent = "GPA: —";
    setScholarshipBanner(scholarshipBannerEl, scholarshipIconEl, scholarshipTitleEl, scholarshipDescEl, null);
    updateProgress(reit, false);
    updateMobileSticky(reit, null, "—", false);
  }
}

/* ==========================================
   SEMESTER GPA CALCULATOR
========================================== */
function buildGradeOptions(selectedLetter) {
  const placeholder = `<option value="">—</option>`;
  const opts = GRADE_SCALE.map(
    (g) =>
      `<option value="${g.letter}" ${g.letter === selectedLetter ? "selected" : ""}>${g.letter} (${g.gpaStr})</option>`
  ).join("");
  return placeholder + opts;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderSubjectsList() {
  const dict = t();
  subjectsListEl.innerHTML = "";

  gpaSubjects.forEach((sub, idx) => {
    const row = document.createElement("div");
    row.className = "subject-row";
    row.dataset.id = sub.id;

    row.innerHTML = `
      <div class="sub-field sub-field-name">
        <span>${dict.subNameLabel} #${idx + 1}</span>
        <input type="text" class="sub-name" value="${escapeHtml(sub.name)}" placeholder="${dict.subNamePh}" />
      </div>

      <div class="sub-field">
        <span>${dict.subCreditLabel}</span>
        <input type="number" class="sub-credits" min="1" max="20" step="1" inputmode="numeric" value="${sub.credits}" />
      </div>

      <div class="sub-field">
        <span>${dict.subScoreLabel}</span>
        <input type="number" class="sub-score" min="0" max="100" step="0.1" inputmode="decimal" value="${sub.score}" placeholder="0 – 100" />
      </div>

      <div class="sub-field">
        <span>${dict.subGradeLabel}</span>
        <select class="sub-letter">${buildGradeOptions(sub.letter)}</select>
      </div>

      <button type="button" class="sub-delete-btn" title="${dict.subDeleteLabel}" aria-label="${dict.subDeleteLabel}">✕</button>
    `;

    const nameInput = row.querySelector(".sub-name");
    const creditsInput = row.querySelector(".sub-credits");
    const scoreInput = row.querySelector(".sub-score");
    const letterSelect = row.querySelector(".sub-letter");
    const delBtn = row.querySelector(".sub-delete-btn");

    nameInput.addEventListener("input", () => {
      sub.name = nameInput.value;
      saveSubjects();
    });

    creditsInput.addEventListener("input", () => {
      const val = Number(creditsInput.value);
      sub.credits = !Number.isNaN(val) && val > 0 ? val : 0;
      saveSubjects();
      calculateSemesterGpa();
    });

    scoreInput.addEventListener("input", () => {
      const raw = scoreInput.value.trim();
      sub.score = raw;
      if (raw === "") {
        scoreInput.classList.remove("invalid");
        sub.letter = "";
        letterSelect.value = "";
      } else {
        const num = Number(raw);
        if (Number.isNaN(num) || num < 0 || num > 100) {
          scoreInput.classList.add("invalid");
        } else {
          scoreInput.classList.remove("invalid");
          const g = getGradeByScore(num);
          sub.letter = g.letter;
          letterSelect.value = g.letter;
        }
      }
      saveSubjects();
      calculateSemesterGpa();
    });

    letterSelect.addEventListener("change", () => {
      sub.letter = letterSelect.value;
      if (sub.letter) {
        const g = getGradeByLetter(sub.letter);
        const currScore = sub.score === "" ? null : Number(sub.score);
        if (currScore === null || getGradeByScore(currScore).letter !== sub.letter) {
          sub.score = String(g.mid);
          scoreInput.value = sub.score;
          scoreInput.classList.remove("invalid");
        }
      } else {
        sub.score = "";
        scoreInput.value = "";
      }
      saveSubjects();
      calculateSemesterGpa();
    });

    delBtn.addEventListener("click", () => {
      if (gpaSubjects.length <= 1) {
        sub.name = "";
        sub.credits = 5;
        sub.score = "";
        sub.letter = "";
      } else {
        gpaSubjects = gpaSubjects.filter((item) => item.id !== sub.id);
      }
      saveSubjects();
      renderSubjectsList();
      calculateSemesterGpa();
    });

    subjectsListEl.appendChild(row);
  });
}

function calculateSemesterGpa() {
  const dict = t();
  let totalCredits = 0;
  let weightedGpaSum = 0;
  let weightedScoreSum = 0;
  let scoreCredits = 0;
  let countedSubjects = 0;

  let hasFail = false;
  let allHigh = true;
  let allStd = true;

  gpaSubjects.forEach((sub) => {
    const credits = Number(sub.credits);
    if (!credits || credits <= 0) return;

    let gradeInfo = null;
    let numericScore = null;

    if (sub.score !== "" && !Number.isNaN(Number(sub.score))) {
      const n = Number(sub.score);
      if (n >= 0 && n <= 100) {
        numericScore = n;
        gradeInfo = getGradeByScore(n);
      }
    }

    if (!gradeInfo && sub.letter) {
      gradeInfo = getGradeByLetter(sub.letter);
    }

    if (!gradeInfo) return;

    countedSubjects += 1;
    totalCredits += credits;
    weightedGpaSum += credits * gradeInfo.gpa;

    if (numericScore !== null) {
      weightedScoreSum += credits * numericScore;
      scoreCredits += credits;
    }

    if (gradeInfo.letter === "F" || gradeInfo.letter === "FX") {
      hasFail = true;
      allHigh = false;
      allStd = false;
    } else if (gradeInfo.min < 70) {
      allHigh = false;
      allStd = false;
    } else if (gradeInfo.min < 90) {
      allHigh = false;
    }
  });

  semTotalCreditsEl.textContent = String(totalCredits);
  semSubjectCountEl.textContent = String(countedSubjects);

  if (totalCredits === 0 || countedSubjects === 0) {
    semGpaValueEl.textContent = "0.00";
    semAvgScoreEl.textContent = "—";
    gpaProgressFillEl.style.width = "0%";
    gpaProgressTextEl.textContent = "0%";
    setScholarshipBanner(
      gpaScholarshipBannerEl,
      gpaScholarshipIconEl,
      gpaScholarshipTitleEl,
      gpaScholarshipDescEl,
      null
    );
    return;
  }

  const semGpa = weightedGpaSum / totalCredits;
  semGpaValueEl.textContent = semGpa.toFixed(2);
  semAvgScoreEl.textContent = scoreCredits > 0 ? formatNum(weightedScoreSum / scoreCredits) : "—";

  const pct = Math.min(100, Math.max(0, (semGpa / 4.0) * 100));
  gpaProgressFillEl.style.width = `${pct}%`;
  gpaProgressTextEl.textContent = `${Math.round(pct)}%`;

  if (hasFail) {
    gpaProgressFillEl.style.background = "linear-gradient(90deg, #dc2626, #f97316)";
    setScholarshipBanner(gpaScholarshipBannerEl, gpaScholarshipIconEl, gpaScholarshipTitleEl, gpaScholarshipDescEl, {
      tier: "tier-fail",
      icon: "⚠️",
      title: dict.gpaSchDebtTitle,
      desc: dict.gpaSchDebtDesc,
    });
  } else if (allHigh) {
    gpaProgressFillEl.style.background = "linear-gradient(90deg, #f59e0b, #16a34a)";
    setScholarshipBanner(gpaScholarshipBannerEl, gpaScholarshipIconEl, gpaScholarshipTitleEl, gpaScholarshipDescEl, {
      tier: "tier-high",
      icon: "🏆",
      title: dict.gpaSchHighTitle,
      desc: dict.gpaSchHighDesc,
    });
  } else if (allStd) {
    gpaProgressFillEl.style.background = "linear-gradient(90deg, #16a34a, #22c55e)";
    setScholarshipBanner(gpaScholarshipBannerEl, gpaScholarshipIconEl, gpaScholarshipTitleEl, gpaScholarshipDescEl, {
      tier: "tier-std",
      icon: "🎓",
      title: dict.gpaSchStdTitle,
      desc: dict.gpaSchStdDesc,
    });
  } else {
    gpaProgressFillEl.style.background = "linear-gradient(90deg, #4f46e5, #06b6d4)";
    setScholarshipBanner(gpaScholarshipBannerEl, gpaScholarshipIconEl, gpaScholarshipTitleEl, gpaScholarshipDescEl, {
      tier: "tier-pass",
      icon: "ℹ️",
      title: dict.gpaSchNoTitle,
      desc: dict.gpaSchNoDesc,
    });
  }
}

/* ==========================================
   EVENT LISTENERS
========================================== */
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

sendToGpaBtn.addEventListener("click", () => {
  if (!lastCalculatedFinal) return;
  const emptySlot = gpaSubjects.find((s) => s.score === "" && s.letter === "");
  if (emptySlot) {
    emptySlot.score = String(lastCalculatedFinal.score);
    emptySlot.letter = lastCalculatedFinal.letter;
  } else {
    gpaSubjects.push({
      id: cryptoId(),
      name: t().subDefaultName(gpaSubjects.length + 1),
      credits: 5,
      score: String(lastCalculatedFinal.score),
      letter: lastCalculatedFinal.letter,
    });
  }
  saveSubjects();
  renderSubjectsList();
  calculateSemesterGpa();
  showToast(t().addedToGpaToast);
});

stickyScrollBtn.addEventListener("click", () => {
  resultCardEl.scrollIntoView({ behavior: "smooth", block: "start" });
});

openMenuBtn.addEventListener("click", openDrawer);
closeMenuBtn.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDrawer();
});

drawerNavItems.forEach((item) => {
  item.addEventListener("click", () => applyView(item.dataset.view));
});

addSubjectBtn.addEventListener("click", () => {
  gpaSubjects.push({
    id: cryptoId(),
    name: "",
    credits: 5,
    score: "",
    letter: "",
  });
  saveSubjects();
  renderSubjectsList();
  calculateSemesterGpa();
});

clearGpaBtn.addEventListener("click", () => {
  gpaSubjects = [
    { id: cryptoId(), name: "", credits: 5, score: "", letter: "" },
    { id: cryptoId(), name: "", credits: 5, score: "", letter: "" },
    { id: cryptoId(), name: "", credits: 5, score: "", letter: "" },
  ];
  saveSubjects();
  renderSubjectsList();
  calculateSemesterGpa();
});

window.addEventListener("resize", () => {
  requestAnimationFrame(fitKaTeXFormulas);
});

/* ==========================================
   PWA REGISTRATION & INSTALL PROMPT
========================================== */
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  pwaInstallBtn.classList.remove("hidden");
});

pwaInstallBtn.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  pwaInstallBtn.classList.add("hidden");
});

window.addEventListener("appinstalled", () => {
  pwaInstallBtn.classList.add("hidden");
});

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

/* ==========================================
   INITIALIZE
========================================== */
applyTheme(currentTheme);
applyMode(currentMode);
applyLanguage(currentLang);
applyView(currentView);

window.addEventListener("load", () => {
  renderKaTeXFormulas();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => fitKaTeXFormulas());
  }
});
