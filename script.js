"use strict";

document.documentElement.classList.add("js");

const englishContent = [
  { selector: ".skip-link", value: "Skip to content" },
  { selector: ".brand-mark", value: "KP" },
  { selector: ".brand-text", value: "Finance Director · Consultant" },
  {
    selector: ".main-nav a",
    value: ["Who I Help", "Outcomes", "How I Work", "Case Studies", "About", "Contact"],
  },
  { selector: ".hero-name", value: "Kseniia<br>Plotnikova" },
  {
    selector: ".hero-role",
    value: "Finance Director <span aria-hidden=\"true\">|</span> Financial Management Consultant",
  },
  {
    selector: ".hero-lead",
    value: "Building transparent financial management systems for Russian and international businesses",
  },
  {
    selector: ".hero-summary",
    value: "I help business owners gain a clear, regular view of profit for the business as a whole and for individual projects, expected cash inflows and outflows, and the reasons for variances from plan. If a system is already in place, I review the methodology and data, correct errors, and establish a reliable recurring process for working with financial data.",
  },
  {
    selector: ".hero-action-row .button",
    value: "Discuss Your Needs on WhatsApp <span aria-hidden=\"true\">↗</span>",
  },
  {
    selector: ".hero-caption",
    value: "A financial system built for decisions, not for producing more spreadsheets",
  },
  { selector: ".hero-facts dt", value: ["10 years", "11 companies", "RU · EN"] },
  {
    selector: ".hero-facts dd",
    value: ["in corporate finance", "over the past 2.5 years", "management reporting"],
  },
  { selector: "#clients .eyebrow", value: "Growth opportunities and risks" },
  { selector: "#useful-title", value: "When my work is most valuable" },
  {
    selector: "#clients .section-intro",
    value: "A finance function becomes essential when the business outgrows its management accounting system and management lacks a coherent financial picture for decision-making.",
  },
  {
    selector: ".problem-grid p",
    value: [
      "As the business grows and the number of projects increases, there is no single, reliable view of profit and cash flow.",
      "The company’s overall result is known, but the profitability of individual projects, orders, or client engagements is not.",
      "Data is gathered manually from multiple systems, while reports arrive late or contradict one another.",
      "Budgets are not updated when costs, scope, or timelines change.",
      "Declining margins or future cash shortfalls become visible too late.",
      "Reporting depends on individual employees, while calculation rules and close deadlines are not formally documented.",
    ],
  },
  { selector: ".client-profile .eyebrow", value: "Industries and scale" },
  { selector: "#profile-title", value: "Who I work with" },
  { selector: ".profile-card-light .profile-label", value: "Core specialization" },
  { selector: ".profile-card-light h3", value: "Construction and project-based businesses" },
  {
    selector: ".profile-card-light > p:nth-of-type(2)",
    value: "Construction and property development, make-to-order manufacturing, equipment rental, and other businesses where it is important to understand the economics of individual projects, orders, assets, or business lines.",
  },
  {
    selector: ".profile-card-light .scale-note",
    value: "indicative annual revenue range for Russian companies",
  },
  { selector: ".profile-card-light .scale-value", value: "RUB 300 million–1.5 billion" },
  { selector: ".profile-card-dark .profile-label", value: "International focus" },
  { selector: ".profile-card-dark h3", value: "B2B IT and technology companies" },
  {
    selector: ".profile-card-dark > p:nth-of-type(2)",
    value: "Companies with distributed teams that need comparable management reporting in English across multiple currencies, analysis of client project performance, and regular financial planning.",
  },
  {
    selector: ".profile-card-dark .scale-note",
    value: "indicative annual revenue range for international companies",
  },
  { selector: ".profile-card-dark .scale-value", value: "EUR 2–10 million" },
  {
    selector: ".profile-footnote p",
    value: [
      "<strong>Additional experience:</strong> healthcare services, retail, commercial real estate leasing, and professional services.",
      "Scale is not a strict limitation. What matters more is the complexity of projects and financial flows, together with the owner’s need for regular management information.",
    ],
  },
  { selector: "#results .eyebrow", value: "Management system" },
  { selector: "#results-title", value: "What the owner gains" },
  {
    selector: "#results .section-intro",
    value: "After implementation, the company has an agreed methodology and a regular management accounting cycle.",
  },
  {
    selector: ".result-card h3",
    value: ["Consistent management reporting", "Control and planning", "A fully operational system"],
  },
  {
    selector: ".result-card:nth-child(1) li",
    value: [
      "profit and loss statement",
      "cash flow statement",
      "management balance sheet",
      "analysis by project and business line",
    ],
  },
  {
    selector: ".result-card:nth-child(2) li",
    value: [
      "budgets and budget-versus-actual analysis on a like-for-like basis",
      "explanations of material variances",
      "financial performance forecasts",
      "cash flow forecast",
    ],
  },
  {
    selector: ".result-card:nth-child(3) li",
    value: [
      "data preparation rules",
      "financial close calendar and clear ownership",
      "interactive dashboards",
      "trained team",
    ],
  },
  {
    selector: "#results .section-conclusion",
    value: "The reporting scope and level of detail are defined by the needs of the business. The goal is to give management the information required to make timely decisions.",
  },
  { selector: "#formats .eyebrow", value: "Engagement options and process" },
  { selector: "#formats-title", value: "How the work is structured" },
  {
    selector: "#formats .section-intro",
    value: "The scope and depth of the work depend on the company’s needs, the current state of management accounting, and the data available.",
  },
  { selector: ".work-label", value: "Engagement model" },
  {
    selector: ".work-panel-intro",
    value: "The work can be structured in one of two ways.",
  },
  {
    selector: ".engagement-models h3",
    value: ["Standalone assignment", "Full-cycle project"],
  },
  {
    selector: ".engagement-models p",
    value: [
      "An assessment, analytics setup, or another specific financial management task.",
      "Building or redesigning the complete system—from assessment to regular reporting and handover to the team.",
    ],
  },
  { selector: ".work-services-label", value: "Finance Director services" },
  {
    selector: ".work-options h3",
    value: [
      "Financial management system assessment",
      "Management accounting implementation or redesign",
      "Project-level financial control",
      "Ongoing support",
    ],
  },
  {
    selector: ".work-options article div p",
    value: [
      "I review the existing data, reporting, and processes, identify key gaps, and recommend a sequence of improvements.",
      "I develop the methodology and reporting, set up budgets and a regular close cycle, train the team, and hand over the process.",
      "I set up financial analysis and performance forecasts for individual projects, orders, or client contracts.",
      "I provide ongoing financial performance analysis and expert support for the owner, CEO, or internal finance team after implementation.",
    ],
  },
  { selector: ".role-note-label", value: "Roles and responsibilities" },
  {
    selector: ".role-note > p:last-child",
    value: "I define the methodology and organize the financial processes. I work with the finance and accounting teams, project managers, and department heads to compile operational data and define forecasting assumptions. The project team remains responsible for day-to-day project delivery and deadlines.",
  },
  { selector: "#cases .eyebrow", value: "Selected experience" },
  { selector: "#cases-title", value: "Case studies" },
  {
    selector: "#cases .section-intro",
    value: "These examples show the nature of the assignments and the scope of completed work. Company names are not disclosed.",
  },
  {
    selector: ".case-card:nth-child(1) .case-meta span",
    value: ["Construction", "Revenue of approximately RUB 1 billion"],
  },
  {
    selector: ".case-card:nth-child(1) > h3",
    value: "Industrial construction and manufacturing",
  },
  {
    selector: ".case-card:nth-child(2) .case-meta span",
    value: ["International IT", "Multi-currency reporting in English"],
  },
  { selector: ".case-card:nth-child(2) > h3", value: "Cybersecurity company" },
  {
    selector: ".case-card:nth-child(3) .case-meta span",
    value: ["Healthcare services", "Ongoing support for over 2.5 years"],
  },
  {
    selector: ".case-card:nth-child(3) > h3",
    value: "Chain of clinics specializing in device-based aesthetic treatments",
  },
  {
    selector: ".case-card:nth-child(4) .case-meta span",
    value: ["Heavy equipment rental", "14 months · 40+ vehicles", "Approx. RUB 30 million in monthly revenue"],
  },
  {
    selector: ".case-card:nth-child(4) > h3",
    value: "From overall profit to the economics of each vehicle",
  },
  {
    selector: ".case-columns h4",
    value: [
      "Objective", "Work completed", "Outcome",
      "Objective", "Work completed", "Outcome",
      "Analysis focus", "Work completed", "Outcome",
      "Objective", "Work completed", "Outcome",
    ],
  },
  {
    selector: ".case-columns p",
    value: [
      "Establish management reporting and financial performance tracking for individual projects.",
      "The reporting system was built from scratch. Project managers received metrics to monitor revenue, costs, and projected financial results, along with training on how to use them.",
      "The owner now has regular visibility into the financial results of the business and individual projects, budget variances, and financial risks. Monthly analysis supports discussion of appropriate actions before project completion.",
      "Further develop an existing management reporting system and correct identified errors.",
      "Reporting and analysis covered P&amp;L, the cash flow statement, the management balance sheet, project and business line performance, employee utilization, the monthly close, and budget-versus-actual analysis.",
      "The owner receives a regular management overview of the company and its projects. Local specialists manage statutory accounting and tax compliance in each country.",
      "Equipment utilization, service cost and margin analysis, and performance by business line, clinic, and acquisition channel.",
      "Patient acquisition and retention costs were compared with patient lifetime value, and a loyalty program was developed based on treatment frequency and average spend.",
      "The analysis supports decisions on pricing, equipment utilization, the staff incentive system, and priorities for developing individual business lines.",
      "Build a management accounting system from scratch for 14 business lines and give the owner visibility into the revenue, costs, and result of each vehicle.",
      "P&amp;L, cash flow reporting, a management balance sheet, indirect cost allocation, and a close by the 15th were implemented. A vehicle-level model now tracks revenue, utilization, and direct costs.",
      "Average net profit margin increased from 2% to 7%. Fifteen of 40 vehicles and contracts priced below variable cost were identified as loss-making. Pricing, fleet utilization, and CRM-based data automation are now being addressed.",
    ],
  },
  { selector: ".other-work > h3", value: "Other assignments" },
  {
    selector: ".other-grid h4",
    value: ["Wholesale and retail", "Residential and commercial real estate"],
  },
  {
    selector: ".other-grid p",
    value: [
      "Sales budget-versus-actual analysis, revenue and margin analysis by channel, inventory turnover, stock levels, and purchasing requirements.",
      "Financial analysis of residential and commercial properties: construction costs and profitability for individual houses and apartment buildings, occupancy and rental income for commercial space, payback periods, and sale scenarios.",
    ],
  },
  { selector: "#about .eyebrow", value: "Experience" },
  { selector: "#about-title", value: "About me" },
  {
    selector: ".about-facts dd",
    value: ["years of experience", "companies advised over 2.5 years", "management accounting systems built from scratch"],
  },
  {
    selector: ".about-copy p",
    value: [
      "10 years in corporate finance, management accounting, budgeting, financial modeling, and investment analysis.",
      "Before moving into project-based consulting, I gained experience in banking and large real estate development companies. Over the past 2.5 years, I have worked with 11 companies as an external finance director and consultant: I built management accounting from scratch in five of them and improved or adapted the existing system in the others.",
      "I work with Russian companies and international teams. I can deliver management reporting in both Russian and English, including in multi-currency environments.",
    ],
  },
  { selector: "#contact .eyebrow", value: "Next step" },
  { selector: "#contact-title", value: "Let’s discuss your needs" },
  {
    selector: ".contact-copy > p:first-child",
    value: "Tell me what your company does, which decisions are difficult to make because the necessary financial data is unavailable, and what reporting is already in place. At our first meeting, we will discuss which metrics the owner needs, what is preventing regular access to them, and whether it makes more sense to begin with an assessment or implementation.",
  },
  {
    selector: ".contact-actions .button",
    value: [
      "Message me on WhatsApp <span aria-hidden=\"true\">↗</span>",
      "Message me on Telegram <span aria-hidden=\"true\">↗</span>",
    ],
  },
  { selector: ".language-note", value: "Available in Russian and English" },
  {
    selector: ".site-footer p",
    value: "Kseniia Plotnikova · Finance Director · Financial Management Consultant",
  },
  {
    selector: ".site-footer > .container > a",
    value: "Back to top <span aria-hidden=\"true\">↑</span>",
  },
];

const calculatorTranslations = {
  ru: {
    "calculator.eyebrow": "Экспресс-диагностика",
    "calculator.title": "Сколько приносит ваш автопарк",
    "calculator.intro": "Введите укрупнённые данные за один месяц. Калькулятор покажет предварительный результат по всему парку, средние показатели на одну машину и качество исходных данных.",
    "calculator.note": "Расчёт не заменяет полноценный управленческий учёт. Если показатель неизвестен, оставьте поле пустым или отметьте «Не знаю» — калькулятор не будет считать его нулём.",
    "calculator.caseProof": "Методика основана на 14-месячной работе с компанией по аренде спецтехники.",
    "calculator.caseLink": "Посмотреть кейс ↑",
    "calculator.toolbarLabel": "Действия с примером",
    "calculator.toolbarText": "Можно начать с пустой формы или посмотреть расчёт на обезличенном примере за август.",
    "calculator.loadExample": "Загрузить пример",
    "calculator.reset": "Очистить",
    "calculator.periodTitle": "Период и основа расчёта",
    "calculator.month": "Месяц",
    "calculator.currency": "Валюта",
    "calculator.vatBasis": "Суммы указаны",
    "calculator.withoutVat": "без НДС",
    "calculator.withVat": "с НДС",
    "calculator.fleetTitle": "Состав парка",
    "calculator.fleetHelp": "Укажите все машины, включая те, которые не принесли выручку в выбранном месяце.",
    "calculator.fleetTotal": "Всего машин",
    "calculator.fleetOwned": "В собственности",
    "calculator.fleetLeased": "В лизинге",
    "calculator.fleetExternal": "Привлечённые",
    "calculator.financialTitle": "Выручка и расходы",
    "calculator.revenue": "Выручка парка за месяц",
    "calculator.directCosts": "Прямые расходы всего",
    "calculator.unknown": "Не знаю",
    "calculator.breakdownHelp": "Если общая сумма расходов неизвестна, заполните доступные статьи ниже. Они нужны и для структуры затрат, но не будут повторно вычтены из общей суммы.",
    "calculator.costDrivers": "Водители с начислениями",
    "calculator.costFuel": "Топливо",
    "calculator.costRefunds": "Возвраты клиентам",
    "calculator.costDepreciation": "Амортизация",
    "calculator.costMaintenance": "Ремонт, ТО и запчасти",
    "calculator.costLease": "Лизинговые платежи",
    "calculator.costExternal": "Аренда привлечённой техники",
    "calculator.costTax": "Транспортный налог и страхование",
    "calculator.costOther": "Прочие прямые расходы",
    "calculator.resultKicker": "Предварительный результат",
    "calculator.resultTitle": "Экономика парка за месяц",
    "calculator.resultRevenue": "Выручка",
    "calculator.resultAverageRevenue": "Выручка на машину",
    "calculator.resultAverage": "Результат на машину",
    "calculator.resultCostShare": "Доля расходов",
    "calculator.completeness": "Полнота данных",
    "calculator.costStructure": "Структура известных расходов",
    "calculator.nextStepLabel": "Что делать дальше",
    "calculator.nextStepTitle": "Получите полный разбор",
    "calculator.nextStepText": "Оставьте контакты — сайт сформирует PDF с вашими показателями, пояснениями и первыми рекомендациями. После этого я смогу предложить бесплатную диагностическую встречу.",
    "calculator.nextStepButton": "Получить PDF и рекомендации",
    "calculator.nextStepNote": "PDF формируется автоматически на основе введённых данных.",
    "calculator.disclaimer": "Расчёт предварительный: точность результата зависит от полноты введённых данных.",
    "lead.close": "Закрыть форму",
    "lead.eyebrow": "PDF-отчёт",
    "lead.title": "Куда можно обратиться по результату",
    "lead.intro": "Заполните контакты. После проверки формы PDF автоматически скачается на ваше устройство.",
    "lead.testNotice": "Тестовый режим: контакты никуда не отправляются. Можно безопасно проверить форму и PDF.",
    "lead.lastName": "Фамилия",
    "lead.firstName": "Имя",
    "lead.middleName": "Отчество",
    "lead.noMiddleName": "Нет отчества",
    "lead.email": "Email",
    "lead.phone": "Номер телефона",
    "lead.channel": "Как с вами связаться",
    "lead.consent": "Я согласен(на) на обработку указанных персональных данных для получения отчёта и обратной связи.",
    "lead.policy": "Открыть проект политики обработки персональных данных",
    "lead.submit": "Скачать PDF-отчёт",
    "lead.footnote": "Отчёт формируется автоматически. Заявка сохраняется в защищённой базе, а уведомление поступает Ксении в Telegram.",
    leadNeedCalculation: "Сначала укажите выручку и общее количество машин — эти данные нужны для отчёта.",
    leadInvalid: "Проверьте обязательные поля и подтвердите согласие на обработку данных.",
    leadDownloaded: "PDF сформирован и скачан. В тестовом режиме контакты не отправлены.",
    leadUnavailable: "PDF сформирован. Передача заявки пока отключена до подключения защищённого хранилища данных.",
    leadSending: "Сохраняю заявку и формирую PDF…",
    leadSuccess: "Заявка принята, PDF сформирован и скачан.",
    leadError: "Не удалось отправить заявку. Данные не сохранены — попробуйте ещё раз позднее.",
    statusInitial: "Заполните выручку и количество машин",
    statusComplete: "Результат рассчитан по общей сумме прямых расходов.",
    statusBreakdownComplete: "Результат рассчитан по заполненной расшифровке расходов.",
    statusPartial: "Показан остаток после известных расходов. Неизвестные расходы не приравнены к нулю.",
    mainFull: "Результат после прямых расходов",
    mainKnown: "Остаток после известных расходов",
    costsFull: "Прямые расходы",
    costsKnown: "Известные расходы",
    warningFleet: "Количество собственной, лизинговой и привлечённой техники не совпадает с общим количеством машин.",
    warningUnknown: (count) => `Не заполнено статей расходов: ${count}. Итог является предварительным.`,
    warningVat: "Суммы указаны с НДС. Для управленческого сравнения обычно лучше использовать единую базу без НДС.",
    warningMismatch: "Общая сумма прямых расходов отличается от суммы заполненных статей более чем на 1%. В результате используется общая сумма; проверьте расшифровку.",
    warningNoRevenue: "Укажите выручку за месяц, чтобы рассчитать результат.",
    warningNoFleet: "Укажите общее количество машин, чтобы рассчитать показатели на одну единицу.",
  },
  en: {
    "calculator.eyebrow": "Express diagnostic",
    "calculator.title": "How much does your fleet generate?",
    "calculator.intro": "Enter high-level figures for one month. The calculator will show a preliminary fleet-wide result, average metrics per vehicle, and the completeness of the source data.",
    "calculator.note": "This calculation does not replace a full management accounting system. If a figure is unknown, leave the field blank or select “Unknown” — the calculator will not treat it as zero.",
    "calculator.caseProof": "The methodology is based on a 14-month engagement with a heavy equipment rental company.",
    "calculator.caseLink": "View the case study ↑",
    "calculator.toolbarLabel": "Example controls",
    "calculator.toolbarText": "Start with a blank form or review an anonymized August example.",
    "calculator.loadExample": "Load example",
    "calculator.reset": "Clear",
    "calculator.periodTitle": "Period and calculation basis",
    "calculator.month": "Month",
    "calculator.currency": "Currency",
    "calculator.vatBasis": "Figures are entered",
    "calculator.withoutVat": "excluding VAT",
    "calculator.withVat": "including VAT",
    "calculator.fleetTitle": "Fleet composition",
    "calculator.fleetHelp": "Include every vehicle, including those that generated no revenue in the selected month.",
    "calculator.fleetTotal": "Total vehicles",
    "calculator.fleetOwned": "Owned",
    "calculator.fleetLeased": "Under finance lease",
    "calculator.fleetExternal": "Third-party vehicles",
    "calculator.financialTitle": "Revenue and costs",
    "calculator.revenue": "Monthly fleet revenue",
    "calculator.directCosts": "Total direct costs",
    "calculator.unknown": "Unknown",
    "calculator.breakdownHelp": "If the total cost figure is unavailable, enter the cost categories you know below. The breakdown also shows the cost structure, but it will not be deducted again from the total.",
    "calculator.costDrivers": "Drivers, including payroll charges",
    "calculator.costFuel": "Fuel",
    "calculator.costRefunds": "Customer refunds",
    "calculator.costDepreciation": "Depreciation",
    "calculator.costMaintenance": "Repairs, maintenance, and spare parts",
    "calculator.costLease": "Finance lease payments",
    "calculator.costExternal": "Third-party vehicle hire",
    "calculator.costTax": "Vehicle tax and insurance",
    "calculator.costOther": "Other direct costs",
    "calculator.resultKicker": "Preliminary result",
    "calculator.resultTitle": "Monthly fleet economics",
    "calculator.resultRevenue": "Revenue",
    "calculator.resultAverageRevenue": "Revenue per vehicle",
    "calculator.resultAverage": "Result per vehicle",
    "calculator.resultCostShare": "Cost share",
    "calculator.completeness": "Data completeness",
    "calculator.costStructure": "Known cost structure",
    "calculator.nextStepLabel": "What to do next",
    "calculator.nextStepTitle": "Get the full review",
    "calculator.nextStepText": "Leave your contact details and the website will generate a PDF with your figures, explanations, and initial recommendations. I can then offer a free diagnostic meeting.",
    "calculator.nextStepButton": "Get PDF and recommendations",
    "calculator.nextStepNote": "The PDF is generated automatically from the figures entered.",
    "calculator.disclaimer": "This is a preliminary calculation: its accuracy depends on the completeness of the data entered.",
    "lead.close": "Close form",
    "lead.eyebrow": "PDF report",
    "lead.title": "How may I contact you about the result?",
    "lead.intro": "Enter your contact details. Once the form has been checked, the PDF will download automatically.",
    "lead.testNotice": "Test mode: your contact details will not be sent anywhere. You can safely test the form and PDF.",
    "lead.lastName": "Last name",
    "lead.firstName": "First name",
    "lead.middleName": "Middle name",
    "lead.noMiddleName": "I do not use a middle name",
    "lead.email": "Email",
    "lead.phone": "Phone number",
    "lead.channel": "Preferred contact channel",
    "lead.consent": "I consent to the processing of the personal data provided for the purpose of receiving the report and a follow-up.",
    "lead.policy": "Open the draft personal data processing policy",
    "lead.submit": "Download PDF report",
    "lead.footnote": "The report is generated automatically. Your enquiry is stored securely, and Kseniia receives a Telegram notification.",
    leadNeedCalculation: "Enter monthly revenue and the total number of vehicles first — the report needs these figures.",
    leadInvalid: "Check the required fields and confirm your consent to personal data processing.",
    leadDownloaded: "The PDF has been generated and downloaded. Contact details were not sent in test mode.",
    leadUnavailable: "The PDF has been generated. Enquiry transmission remains disabled until secure data storage is connected.",
    leadSending: "Saving your enquiry and generating the PDF…",
    leadSuccess: "Your enquiry has been received and the PDF has been generated and downloaded.",
    leadError: "The enquiry could not be sent. No data was saved; please try again later.",
    statusInitial: "Enter revenue and the total number of vehicles",
    statusComplete: "The result is calculated using the total direct cost figure.",
    statusBreakdownComplete: "The result is calculated using the completed cost breakdown.",
    statusPartial: "The figure shown is the balance after known costs. Unknown costs have not been treated as zero.",
    mainFull: "Result after direct costs",
    mainKnown: "Balance after known costs",
    costsFull: "Direct costs",
    costsKnown: "Known costs",
    warningFleet: "The sum of owned, leased, and third-party vehicles does not match the total fleet size.",
    warningUnknown: (count) => `Cost categories not completed: ${count}. The result is preliminary.`,
    warningVat: "Figures are entered including VAT. A consistent VAT-exclusive basis is generally preferable for management analysis.",
    warningMismatch: "Total direct costs differ from the completed cost breakdown by more than 1%. The total figure is used for the result; please review the breakdown.",
    warningNoRevenue: "Enter monthly revenue to calculate the result.",
    warningNoFleet: "Enter the total number of vehicles to calculate per-vehicle metrics.",
  },
};

let activeLanguage = "ru";

function translateCalculator(language) {
  const dictionary = calculatorTranslations[language];

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = dictionary[element.dataset.i18n];
    if (typeof value === "string") element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = dictionary[element.dataset.i18nAria];
    if (typeof value === "string") element.setAttribute("aria-label", value);
  });
}

const bindings = englishContent.map(({ selector, value }) => {
  const elements = [...document.querySelectorAll(selector)];
  const englishValues = Array.isArray(value) ? value : elements.map(() => value);

  if (elements.length !== englishValues.length) {
    throw new Error(`Translation mapping mismatch for ${selector}`);
  }

  return {
    elements,
    englishValues,
    russianValues: elements.map((element) => element.innerHTML),
  };
});

const pageMetadata = {
  ru: {
    title: "Ксения Плотникова — финансовый директор и консультант",
    description:
      "Ксения Плотникова — финансовый директор и консультант по управлению финансами. Построение прозрачной системы управления финансами для российского и международного бизнеса.",
    navigationLabel: "Основная навигация",
    languageLabel: "Выбор языка",
    brandLabel: "Ксения Плотникова — к началу страницы",
    factsLabel: "Ключевые факты",
    heroImageAlt: "Ксения Плотникова, финансовый директор и консультант по управлению финансами",
    aboutImageAlt: "Ксения Плотникова",
    whatsappMessage: "Здравствуйте, Ксения! Хочу обсудить финансовую систему моей компании",
    calculatorWhatsappMessage: "Здравствуйте, Ксения! Я рассчитал(а) экономику автопарка на сайте и хочу обсудить результат.",
  },
  en: {
    title: "Kseniia Plotnikova — Finance Director and Financial Management Consultant",
    description:
      "Kseniia Plotnikova — Finance Director and Financial Management Consultant. Building transparent financial management systems for Russian and international businesses.",
    navigationLabel: "Primary navigation",
    languageLabel: "Language selection",
    brandLabel: "Kseniia Plotnikova — back to top",
    factsLabel: "Key facts",
    heroImageAlt: "Kseniia Plotnikova, Finance Director and Financial Management Consultant",
    aboutImageAlt: "Kseniia Plotnikova",
    whatsappMessage: "Hello, Kseniia! I would like to discuss the financial management system for my company.",
    calculatorWhatsappMessage: "Hello, Kseniia! I calculated my fleet economics on your website and would like to discuss the result.",
  },
};

const languageLinks = [...document.querySelectorAll("[data-language]")];
const descriptionElement = document.querySelector('meta[name="description"]');
const navigationElement = document.querySelector(".main-nav");
const languageSwitcher = document.querySelector(".language-switcher");
const brandElement = document.querySelector(".brand");
const factsElement = document.querySelector(".hero-facts");
const images = [...document.querySelectorAll("img")];
const whatsappLinks = [...document.querySelectorAll('a[href^="https://wa.me/"]')];

function readSavedLanguage() {
  try {
    return window.localStorage.getItem("site-language");
  } catch {
    return null;
  }
}

function saveLanguage(language) {
  try {
    window.localStorage.setItem("site-language", language);
  } catch {
    // The site still works when browser storage is unavailable.
  }
}

function updateLanguageInUrl(language) {
  const url = new URL(window.location.href);

  if (language === "en") {
    url.searchParams.set("lang", "en");
  } else {
    url.searchParams.delete("lang");
  }

  window.history.replaceState({}, "", url);
}

function applyLanguage(language, updateUrl = true) {
  const selectedLanguage = language === "en" ? "en" : "ru";
  const metadata = pageMetadata[selectedLanguage];
  activeLanguage = selectedLanguage;

  bindings.forEach(({ elements, englishValues, russianValues }) => {
    elements.forEach((element, index) => {
      element.innerHTML = selectedLanguage === "en" ? englishValues[index] : russianValues[index];
    });
  });

  document.documentElement.lang = selectedLanguage;
  document.title = metadata.title;
  descriptionElement?.setAttribute("content", metadata.description);
  navigationElement?.setAttribute("aria-label", metadata.navigationLabel);
  languageSwitcher?.setAttribute("aria-label", metadata.languageLabel);
  brandElement?.setAttribute("aria-label", metadata.brandLabel);
  factsElement?.setAttribute("aria-label", metadata.factsLabel);

  if (images[0]) images[0].alt = metadata.heroImageAlt;
  if (images[1]) images[1].alt = metadata.aboutImageAlt;

  whatsappLinks.forEach((link) => {
    const message = link.dataset.whatsappContext === "calculator"
      ? metadata.calculatorWhatsappMessage
      : metadata.whatsappMessage;
    link.setAttribute("href", `https://wa.me/79362628540?text=${encodeURIComponent(message)}`);
  });

  translateCalculator(selectedLanguage);
  calculateFleetResults();

  languageLinks.forEach((link) => {
    if (link.dataset.language === selectedLanguage) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  saveLanguage(selectedLanguage);
  if (updateUrl) updateLanguageInUrl(selectedLanguage);
}

languageLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    applyLanguage(link.dataset.language);
  });
});

const calculatorForm = document.querySelector("#fleet-calculator");
const calculatorStorageKey = "fleet-calculator-draft-v1";
const costFieldConfigs = [
  { id: "cost-drivers", key: "calculator.costDrivers" },
  { id: "cost-fuel", key: "calculator.costFuel" },
  { id: "cost-refunds", key: "calculator.costRefunds" },
  { id: "cost-depreciation", key: "calculator.costDepreciation" },
  { id: "cost-maintenance", key: "calculator.costMaintenance" },
  { id: "cost-lease", key: "calculator.costLease", condition: "lease" },
  { id: "cost-external", key: "calculator.costExternal", condition: "external" },
  { id: "cost-tax", key: "calculator.costTax" },
  { id: "cost-other", key: "calculator.costOther" },
];
let latestCalculatorResult = null;

function getInput(id) {
  return document.getElementById(id);
}

function getUnknownToggle(id) {
  return calculatorForm?.querySelector(`[data-unknown-for="${id}"]`) ?? null;
}

function isExplicitlyUnknown(id) {
  return Boolean(getUnknownToggle(id)?.checked);
}

function readNonNegativeNumber(id) {
  const input = getInput(id);
  if (!input || input.disabled || isExplicitlyUnknown(id) || input.value.trim() === "") return null;

  const value = Number(input.value);
  const valid = Number.isFinite(value) && value >= 0;
  input.setAttribute("aria-invalid", String(!valid));
  return valid ? value : null;
}

function clearValidationState() {
  calculatorForm?.querySelectorAll('[aria-invalid="true"]').forEach((input) => {
    input.removeAttribute("aria-invalid");
  });
}

function formatMoney(value) {
  if (!Number.isFinite(value)) return "—";
  const locale = activeLanguage === "en" ? "en-GB" : "ru-RU";
  const currency = getInput("calc-currency")?.value || "RUB";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatPercent(value) {
  if (!Number.isFinite(value)) return "—";
  const locale = activeLanguage === "en" ? "en-GB" : "ru-RU";
  return new Intl.NumberFormat(locale, {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

function setResultText(id, value) {
  const element = getInput(id);
  if (element) element.textContent = value;
}

function applicableCostFields(leased, external) {
  return costFieldConfigs.filter((config) => {
    if (config.condition === "lease") {
      const value = readNonNegativeNumber(config.id);
      return leased !== 0 || value !== null || isExplicitlyUnknown(config.id);
    }
    if (config.condition === "external") {
      const value = readNonNegativeNumber(config.id);
      return external !== 0 || value !== null || isExplicitlyUnknown(config.id);
    }
    return true;
  });
}

function renderCostBars(costValues) {
  const structure = getInput("cost-structure");
  const container = getInput("cost-bars");
  if (!structure || !container) return;

  const positiveValues = costValues.filter(({ value }) => Number.isFinite(value) && value > 0);
  const total = positiveValues.reduce((sum, item) => sum + item.value, 0);
  container.replaceChildren();
  structure.hidden = total <= 0;
  if (total <= 0) return;

  positiveValues
    .sort((a, b) => b.value - a.value)
    .forEach(({ config, value }) => {
      const row = document.createElement("div");
      row.className = "cost-bar";

      const heading = document.createElement("div");
      const name = document.createElement("span");
      const amount = document.createElement("span");
      name.textContent = calculatorTranslations[activeLanguage][config.key];
      amount.textContent = formatPercent(value / total);
      heading.append(name, amount);

      const track = document.createElement("div");
      track.className = "cost-bar-track";
      const fill = document.createElement("span");
      fill.style.width = `${Math.max(1, (value / total) * 100)}%`;
      track.append(fill);
      row.append(heading, track);
      container.append(row);
    });
}

function renderWarnings(messages) {
  const container = getInput("result-warnings");
  if (!container) return;
  container.replaceChildren();

  messages.forEach((message) => {
    const paragraph = document.createElement("p");
    paragraph.className = "result-warning";
    paragraph.textContent = message;
    container.append(paragraph);
  });
}

function calculateFleetResults() {
  if (!calculatorForm) return;

  clearValidationState();
  const copy = calculatorTranslations[activeLanguage];
  const totalFleet = readNonNegativeNumber("fleet-total");
  const owned = readNonNegativeNumber("fleet-owned");
  const leased = readNonNegativeNumber("fleet-leased");
  const external = readNonNegativeNumber("fleet-external");
  const revenue = readNonNegativeNumber("fleet-revenue");
  const directCosts = readNonNegativeNumber("fleet-direct-costs");
  const relevantCosts = applicableCostFields(leased, external);
  const costValues = relevantCosts.map((config) => ({
    config,
    value: readNonNegativeNumber(config.id),
  }));
  const knownBreakdown = costValues.reduce((sum, item) => sum + (item.value ?? 0), 0);
  const unknownCostCount = costValues.filter((item) => item.value === null).length;
  const usesTotalCosts = directCosts !== null;
  const costBasis = usesTotalCosts ? directCosts : knownBreakdown;
  const result = revenue === null ? null : revenue - costBasis;
  const isComplete = usesTotalCosts || unknownCostCount === 0;
  const warnings = [];
  const warningFlags = {
    fleetMismatch: false,
    unknownCostCount,
    vatIncluded: getInput("calc-vat")?.value === "with",
    costMismatch: false,
    missingRevenue: revenue === null,
    missingFleet: totalFleet === null || totalFleet === 0,
  };

  const ownershipValues = [owned, leased, external];
  if (totalFleet !== null && ownershipValues.every((value) => value !== null)) {
    const ownershipTotal = ownershipValues.reduce((sum, value) => sum + value, 0);
    if (ownershipTotal !== totalFleet) {
      warningFlags.fleetMismatch = true;
      warnings.push(copy.warningFleet);
    }
  }

  if (unknownCostCount > 0 && !usesTotalCosts) warnings.push(copy.warningUnknown(unknownCostCount));
  if (warningFlags.vatIncluded) warnings.push(copy.warningVat);

  if (usesTotalCosts && unknownCostCount === 0 && directCosts > 0) {
    const difference = Math.abs(directCosts - knownBreakdown) / directCosts;
    if (difference > 0.01) {
      warningFlags.costMismatch = true;
      warnings.push(copy.warningMismatch);
    }
  }

  if (revenue === null) warnings.push(copy.warningNoRevenue);
  if (totalFleet === null || totalFleet === 0) warnings.push(copy.warningNoFleet);

  const completenessInputs = [totalFleet, owned, leased, external, revenue, directCosts];
  const knownInputCount = completenessInputs.filter((value) => value !== null).length
    + costValues.filter((item) => item.value !== null).length;
  const completenessTotal = completenessInputs.length + costValues.length;
  const completeness = completenessTotal > 0 ? knownInputCount / completenessTotal : 0;

  setResultText("result-main-label", isComplete ? copy.mainFull : copy.mainKnown);
  setResultText("result-cost-label", isComplete ? copy.costsFull : copy.costsKnown);
  setResultText("result-main", result === null ? "—" : formatMoney(result));
  setResultText("result-revenue", revenue === null ? "—" : formatMoney(revenue));
  setResultText("result-costs", revenue === null && costBasis === 0 ? "—" : formatMoney(costBasis));
  setResultText(
    "result-average-revenue",
    revenue !== null && totalFleet > 0 ? formatMoney(revenue / totalFleet) : "—",
  );
  setResultText(
    "result-average",
    result !== null && totalFleet > 0 ? formatMoney(result / totalFleet) : "—",
  );
  setResultText(
    "result-cost-share",
    revenue !== null && revenue > 0 ? formatPercent(costBasis / revenue) : "—",
  );
  setResultText("result-completeness", formatPercent(completeness));

  const status = revenue === null
    ? copy.statusInitial
    : usesTotalCosts
      ? copy.statusComplete
      : unknownCostCount === 0
        ? copy.statusBreakdownComplete
        : copy.statusPartial;
  setResultText("result-status", status);

  const completenessBar = getInput("completeness-bar");
  if (completenessBar) completenessBar.style.width = `${completeness * 100}%`;

  renderCostBars(costValues);
  renderWarnings(warnings);

  latestCalculatorResult = {
    month: getInput("calc-month")?.value || "",
    currency: getInput("calc-currency")?.value || "RUB",
    vatBasis: getInput("calc-vat")?.value || "without",
    totalFleet,
    owned,
    leased,
    external,
    revenue,
    directCosts,
    costValues: costValues.map(({ config, value }) => ({
      id: config.id,
      key: config.key,
      value,
      unknown: value === null,
    })),
    knownBreakdown,
    costBasis,
    result,
    isComplete,
    usesTotalCosts,
    completeness,
    warnings,
    warningFlags,
  };

  return latestCalculatorResult;
}

function syncUnknownInputs() {
  calculatorForm?.querySelectorAll("[data-unknown-for]").forEach((toggle) => {
    const input = getInput(toggle.dataset.unknownFor);
    if (!input) return;
    input.disabled = toggle.checked;
    input.setAttribute("aria-disabled", String(toggle.checked));
  });
}

function saveCalculatorState() {
  if (!calculatorForm) return;
  const values = {};
  calculatorForm.querySelectorAll("input[name], select[name]").forEach((element) => {
    values[element.name] = element.value;
  });
  const unknown = {};
  calculatorForm.querySelectorAll("[data-unknown-for]").forEach((toggle) => {
    unknown[toggle.dataset.unknownFor] = toggle.checked;
  });

  try {
    window.localStorage.setItem(calculatorStorageKey, JSON.stringify({ values, unknown }));
  } catch {
    // Calculations continue to work when browser storage is unavailable.
  }
}

function restoreCalculatorState() {
  if (!calculatorForm) return false;
  try {
    const saved = JSON.parse(window.localStorage.getItem(calculatorStorageKey));
    if (!saved || typeof saved !== "object") return false;

    Object.entries(saved.values ?? {}).forEach(([name, value]) => {
      const element = calculatorForm.elements.namedItem(name);
      if (element && "value" in element) element.value = value;
    });
    Object.entries(saved.unknown ?? {}).forEach(([id, checked]) => {
      const toggle = getUnknownToggle(id);
      if (toggle) toggle.checked = Boolean(checked);
    });
    return true;
  } catch {
    return false;
  }
}

function setCalculatorValues(values) {
  Object.entries(values).forEach(([id, value]) => {
    const input = getInput(id);
    if (input) input.value = String(value);
  });
  calculatorForm?.querySelectorAll("[data-unknown-for]").forEach((toggle) => {
    toggle.checked = false;
  });
  syncUnknownInputs();
  calculateFleetResults();
  saveCalculatorState();
}

function loadAugustExample() {
  setCalculatorValues({
    "calc-month": "2026-08",
    "calc-currency": "RUB",
    "calc-vat": "without",
    "fleet-total": 51,
    "fleet-owned": 43,
    "fleet-leased": 8,
    "fleet-external": 0,
    "fleet-revenue": 14809380.66,
    "fleet-direct-costs": 6713481,
    "cost-drivers": 1830190,
    "cost-fuel": 1174086.08,
    "cost-refunds": 0,
    "cost-depreciation": 1312299.98,
    "cost-maintenance": 1449938.61,
    "cost-lease": 889448.33,
    "cost-external": 0,
    "cost-tax": 57518,
    "cost-other": 0,
  });
}

function resetCalculator() {
  if (!calculatorForm) return;
  calculatorForm.reset();
  const now = new Date();
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  getInput("calc-month").value = month;
  calculatorForm.querySelectorAll('input[type="number"]').forEach((input) => {
    input.value = "";
  });
  calculatorForm.querySelectorAll("[data-unknown-for]").forEach((toggle) => {
    toggle.checked = false;
  });
  syncUnknownInputs();
  try {
    window.localStorage.removeItem(calculatorStorageKey);
  } catch {
    // Nothing else is required when storage is unavailable.
  }
  calculateFleetResults();
}

if (calculatorForm) {
  const restored = restoreCalculatorState();
  if (!restored) {
    const now = new Date();
    getInput("calc-month").value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  }
  syncUnknownInputs();

  calculatorForm.addEventListener("input", () => {
    syncUnknownInputs();
    calculateFleetResults();
    saveCalculatorState();
  });
  calculatorForm.addEventListener("change", () => {
    syncUnknownInputs();
    calculateFleetResults();
    saveCalculatorState();
  });
  getInput("load-august-example")?.addEventListener("click", loadAugustExample);
  getInput("reset-calculator")?.addEventListener("click", resetCalculator);
}

const leadDialog = getInput("lead-dialog");
const leadForm = getInput("lead-form");
const leadFormStatus = getInput("lead-form-status");
const leadApiUrl = "https://functions.yandexcloud.net/d4e9coc3ujblqkn79jli";
const isLocalPreview = ["", "localhost", "127.0.0.1"].includes(window.location.hostname);

function formatReportMoney(value, currency, language) {
  if (!Number.isFinite(value)) return language === "en" ? "Not provided" : "Не указано";
  return new Intl.NumberFormat(language === "en" ? "en-GB" : "ru-RU", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatReportPercent(value, language) {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat(language === "en" ? "en-GB" : "ru-RU", {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

function formatReportMonth(month, language) {
  if (!/^\d{4}-\d{2}$/.test(month)) return language === "en" ? "Not provided" : "Не указан";
  const [year, monthNumber] = month.split("-").map(Number);
  return new Intl.DateTimeFormat(language === "en" ? "en-GB" : "ru-RU", {
    month: "long",
    year: "numeric",
  }).format(new Date(Date.UTC(year, monthNumber - 1, 15)));
}

function getSnapshotWarnings(snapshot, language) {
  const copy = calculatorTranslations[language];
  const flags = snapshot.warningFlags;
  const warnings = [];
  if (flags.fleetMismatch) warnings.push(copy.warningFleet);
  if (flags.unknownCostCount > 0 && !snapshot.usesTotalCosts) {
    warnings.push(copy.warningUnknown(flags.unknownCostCount));
  }
  if (flags.vatIncluded) warnings.push(copy.warningVat);
  if (flags.costMismatch) warnings.push(copy.warningMismatch);
  if (flags.missingRevenue) warnings.push(copy.warningNoRevenue);
  if (flags.missingFleet) warnings.push(copy.warningNoFleet);
  return warnings;
}

function getReportRecommendations(snapshot, language) {
  const ru = language === "ru";
  const recommendations = [];
  const costShare = snapshot.revenue > 0 ? snapshot.costBasis / snapshot.revenue : null;
  const maintenance = snapshot.costValues.find(({ id }) => id === "cost-maintenance")?.value;

  if (snapshot.completeness < 0.75) {
    recommendations.push(ru
      ? "Дополните отсутствующие статьи расходов. До этого итог следует считать ориентиром, а не окончательной оценкой рентабельности."
      : "Complete the missing cost categories. Until then, treat the result as an indicator rather than a final profitability assessment.");
  }
  if (Number.isFinite(snapshot.result) && snapshot.result < 0) {
    recommendations.push(ru
      ? "Разложите отрицательный результат по машинам и контрактам: проверьте ставки, загрузку, топливо и ФОТ водителей по убыточным единицам."
      : "Break the negative result down by vehicle and contract: review rates, utilisation, fuel, and driver payroll for loss-making units.");
  } else if (Number.isFinite(costShare) && costShare > 0.85) {
    recommendations.push(ru
      ? "Запас после прямых расходов невелик. Проверьте минимально допустимые ставки по контрактам и причины отклонений основных затрат."
      : "The headroom after direct costs is limited. Review minimum acceptable contract rates and the drivers of major cost variances.");
  } else if (Number.isFinite(snapshot.result)) {
    recommendations.push(ru
      ? "Положительный остаток после прямых расходов ещё не равен чистой прибыли: сопоставьте его с общехозяйственными расходами, налогами и стоимостью финансирования."
      : "A positive balance after direct costs is not yet net profit: compare it with overheads, taxes, and financing costs.");
  }
  if (Number.isFinite(maintenance) && snapshot.revenue > 0 && maintenance / snapshot.revenue >= 0.1) {
    recommendations.push(ru
      ? "Ремонт, ТО и запчасти составляют не менее 10% выручки. Выделите машины с повторными ремонтами и сравните простой с вариантом замены или продажи."
      : "Repairs, maintenance, and spare parts equal at least 10% of revenue. Identify vehicles with recurring repairs and compare downtime with replacement or disposal options.");
  }
  if (snapshot.warningFlags.fleetMismatch) {
    recommendations.push(ru
      ? "Сверьте реестр парка: сумма собственной, лизинговой и привлечённой техники должна совпадать с общим количеством машин."
      : "Reconcile the fleet register: owned, leased, and third-party vehicles should add up to the total fleet size.");
  }
  if (snapshot.warningFlags.costMismatch) {
    recommendations.push(ru
      ? "Сверьте общую сумму прямых расходов с расшифровкой, чтобы исключить пропуски и двойной учёт."
      : "Reconcile total direct costs with the breakdown to eliminate omissions and double counting.");
  }
  recommendations.push(ru
    ? "Следующий уровень анализа — юнит-экономика по каждой машине: выручка, прямые расходы, дни работы и простоя, результат и загрузка."
    : "The next level of analysis is unit economics by vehicle: revenue, direct costs, working and idle days, result, and utilisation.");
  return recommendations.slice(0, 5);
}

function buildReportSection(snapshot, language) {
  const ru = language === "ru";
  const currency = snapshot.currency;
  const copy = calculatorTranslations[language];
  const warnings = getSnapshotWarnings(snapshot, language);
  const recommendations = getReportRecommendations(snapshot, language);
  const costRows = snapshot.costValues.map(({ key, value }) => [
    { text: copy[key], style: "tableLabel" },
    { text: formatReportMoney(value, currency, language), alignment: "right" },
  ]);

  return [
    { text: ru ? "ЭКОНОМИКА АВТОПАРКА" : "FLEET ECONOMICS", style: "kicker" },
    { text: ru ? "Предварительный отчёт за месяц" : "Preliminary monthly report", style: "title" },
    {
      columns: [
        { text: `${ru ? "Период" : "Period"}\n${formatReportMonth(snapshot.month, language)}`, style: "meta" },
        { text: `${ru ? "Валюта" : "Currency"}\n${currency}`, style: "meta" },
        { text: `${ru ? "Основа" : "Basis"}\n${snapshot.vatBasis === "with" ? (ru ? "с НДС" : "including VAT") : (ru ? "без НДС" : "excluding VAT")}`, style: "meta" },
      ],
      columnGap: 12,
      margin: [0, 0, 0, 14],
    },
    { text: ru ? "Ключевые показатели" : "Key figures", style: "sectionTitle" },
    {
      table: {
        widths: ["*", "auto"],
        body: [
          [ru ? "Выручка" : "Revenue", formatReportMoney(snapshot.revenue, currency, language)],
          [snapshot.isComplete ? (ru ? "Результат после прямых расходов" : "Result after direct costs") : (ru ? "Остаток после известных расходов" : "Balance after known costs"), formatReportMoney(snapshot.result, currency, language)],
          [snapshot.isComplete ? (ru ? "Прямые расходы" : "Direct costs") : (ru ? "Известные расходы" : "Known costs"), formatReportMoney(snapshot.costBasis, currency, language)],
          [ru ? "Доля расходов" : "Cost share", snapshot.revenue > 0 ? formatReportPercent(snapshot.costBasis / snapshot.revenue, language) : "—"],
          [ru ? "Выручка на машину" : "Revenue per vehicle", snapshot.revenue !== null && snapshot.totalFleet > 0 ? formatReportMoney(snapshot.revenue / snapshot.totalFleet, currency, language) : "—"],
          [ru ? "Результат на машину" : "Result per vehicle", snapshot.result !== null && snapshot.totalFleet > 0 ? formatReportMoney(snapshot.result / snapshot.totalFleet, currency, language) : "—"],
          [ru ? "Полнота данных" : "Data completeness", formatReportPercent(snapshot.completeness, language)],
        ].map(([label, value]) => [{ text: label, style: "tableLabel" }, { text: value, alignment: "right", bold: true }]),
      },
      layout: "lightHorizontalLines",
      margin: [0, 0, 0, 12],
    },
    { text: ru ? "Состав парка" : "Fleet composition", style: "sectionTitle" },
    {
      columns: [
        { text: `${ru ? "Всего" : "Total"}\n${snapshot.totalFleet ?? "—"}`, style: "metric" },
        { text: `${ru ? "В собственности" : "Owned"}\n${snapshot.owned ?? "—"}`, style: "metric" },
        { text: `${ru ? "В лизинге" : "Finance lease"}\n${snapshot.leased ?? "—"}`, style: "metric" },
        { text: `${ru ? "Привлечённые" : "Third-party"}\n${snapshot.external ?? "—"}`, style: "metric" },
      ],
      columnGap: 8,
      margin: [0, 0, 0, 12],
    },
    { text: ru ? "Расшифровка расходов" : "Cost breakdown", style: "sectionTitle" },
    { table: { widths: ["*", "auto"], body: costRows }, layout: "lightHorizontalLines", margin: [0, 0, 0, 12] },
    { text: ru ? "Качество исходных данных" : "Source data quality", style: "sectionTitle" },
    ...(warnings.length
      ? [{ ul: warnings, style: "body", margin: [0, 0, 0, 8] }]
      : [{ text: ru ? "Явных несоответствий в заполненных данных не обнаружено." : "No evident inconsistencies were found in the figures entered.", style: "body", margin: [0, 0, 0, 8] }]),
    { text: ru ? "Первые рекомендации" : "Initial recommendations", style: "sectionTitle" },
    { ol: recommendations, style: "body", margin: [0, 0, 0, 10] },
    {
      text: ru
        ? "Важно: расчёт предварительный и основан только на введённых данных. Он не заменяет управленческий учёт, проверку первичных документов и анализ по каждой единице техники."
        : "Important: this preliminary calculation is based solely on the figures entered. It does not replace management accounting, source-document checks, or analysis by individual vehicle.",
      style: "disclaimer",
    },
  ];
}

function buildPdfDefinition(snapshot) {
  return {
    pageSize: "A4",
    pageMargins: [46, 38, 46, 48],
    info: {
      title: "Экономика автопарка / Fleet Economics",
      author: "Ксения Плотникова / Kseniia Plotnikova",
      subject: "Предварительный расчёт экономики автопарка",
    },
    footer(currentPage, pageCount) {
      return {
        columns: [
          { text: "fdkseniia.pro · plotnikovakseniia121@yandex.ru", alignment: "left" },
          { text: `${currentPage} / ${pageCount}`, alignment: "right" },
        ],
        margin: [46, 16, 46, 0],
        color: "#667269",
        fontSize: 8,
      };
    },
    content: [
      { stack: buildReportSection(snapshot, "ru") },
      { stack: buildReportSection(snapshot, "en"), pageBreak: "before" },
    ],
    defaultStyle: { font: "Roboto", fontSize: 9, color: "#17231C", lineHeight: 1.2 },
    styles: {
      kicker: { fontSize: 9, bold: true, color: "#8A7137", characterSpacing: 1.4, margin: [0, 0, 0, 8] },
      title: { fontSize: 23, bold: true, color: "#10271B", margin: [0, 0, 0, 14] },
      sectionTitle: { fontSize: 13, bold: true, color: "#10271B", margin: [0, 4, 0, 5] },
      meta: { fontSize: 9, color: "#4D5B52", fillColor: "#F1EDE4", margin: [8, 8, 8, 8] },
      metric: { fontSize: 10, bold: true, color: "#10271B", fillColor: "#F1EDE4", margin: [7, 8, 7, 8] },
      tableLabel: { color: "#4D5B52" },
      body: { fontSize: 9, lineHeight: 1.22 },
      disclaimer: { fontSize: 8.2, color: "#58645C", fillColor: "#F1EDE4", margin: [8, 7, 8, 7] },
    },
  };
}

function downloadFleetPdf(snapshot) {
  if (!window.pdfMake) throw new Error("PDF generator is unavailable");
  const suffix = snapshot.month || new Date().toISOString().slice(0, 7);
  window.pdfMake.createPdf(buildPdfDefinition(snapshot)).download(`fleet-economics-${suffix}.pdf`);
}

function setLeadStatus(message) {
  if (leadFormStatus) leadFormStatus.textContent = message;
}

function buildLeadPayload(snapshot) {
  const formData = new FormData(leadForm);
  return {
    submittedAt: new Date().toISOString(),
    language: activeLanguage,
    sourceUrl: window.location.href,
    contact: {
      lastName: String(formData.get("lastName") || "").trim(),
      firstName: String(formData.get("firstName") || "").trim(),
      middleName: formData.get("noMiddleName") ? "" : String(formData.get("middleName") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      preferredChannel: String(formData.get("preferredChannel") || ""),
    },
    consent: {
      accepted: formData.get("consent") === "on",
      acceptedAt: new Date().toISOString(),
      purpose: "fleet-report-and-follow-up",
      policyVersion: "2026-12-14",
    },
    calculator: snapshot,
  };
}

getInput("open-lead-form")?.addEventListener("click", () => {
  const copy = calculatorTranslations[activeLanguage];
  const snapshot = calculateFleetResults();
  if (!snapshot || snapshot.revenue === null || !snapshot.totalFleet) {
    setResultText("result-status", copy.leadNeedCalculation);
    getInput("result-status")?.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  setLeadStatus("");
  if (leadDialog?.showModal) leadDialog.showModal();
  else leadDialog?.setAttribute("open", "");
  if (leadDialog) leadDialog.scrollTop = 0;
});

getInput("close-lead-form")?.addEventListener("click", () => leadDialog?.close());
leadDialog?.addEventListener("click", (event) => {
  if (event.target === leadDialog) leadDialog.close();
});

getInput("lead-no-middle")?.addEventListener("change", (event) => {
  const middleName = getInput("lead-middle-name");
  if (!middleName) return;
  middleName.disabled = event.target.checked;
  middleName.required = !event.target.checked;
  if (event.target.checked) middleName.value = "";
});

if (leadForm) {
  const middleName = getInput("lead-middle-name");
  if (middleName) middleName.required = true;
  if (isLocalPreview) getInput("lead-test-notice").hidden = false;

  leadForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const copy = calculatorTranslations[activeLanguage];
    const snapshot = calculateFleetResults();
    if (!snapshot || snapshot.revenue === null || !snapshot.totalFleet) {
      setLeadStatus(copy.leadNeedCalculation);
      return;
    }
    if (leadForm.elements.website?.value) return;
    if (!leadForm.checkValidity()) {
      setLeadStatus(copy.leadInvalid);
      leadForm.reportValidity();
      return;
    }

    if (isLocalPreview || !leadApiUrl) {
      downloadFleetPdf(snapshot);
      setLeadStatus(isLocalPreview ? copy.leadDownloaded : copy.leadUnavailable);
      return;
    }

    const submitButton = leadForm.querySelector('[type="submit"]');
    submitButton.disabled = true;
    setLeadStatus(copy.leadSending);
    try {
      const response = await fetch(leadApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildLeadPayload(snapshot)),
      });
      if (!response.ok) throw new Error(`Lead endpoint returned ${response.status}`);
      downloadFleetPdf(snapshot);
      setLeadStatus(copy.leadSuccess);
    } catch (error) {
      console.error(error);
      setLeadStatus(copy.leadError);
    } finally {
      submitButton.disabled = false;
    }
  });
}

const requestedLanguage = new URL(window.location.href).searchParams.get("lang");
const initialLanguage = requestedLanguage === "en" || requestedLanguage === "ru"
  ? requestedLanguage
  : readSavedLanguage() === "en"
    ? "en"
    : "ru";

applyLanguage(initialLanguage, requestedLanguage !== initialLanguage);
