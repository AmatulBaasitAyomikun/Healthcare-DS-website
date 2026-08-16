/* =====================================================
   PORTFOLIO DATA FILE
   Users should customize most content here.
   Add more projects or case studies by copying one object.
   ===================================================== */

const projects = [
  {
    title: "AI-Assisted Emergency Department Triage",
    description:
      "Evaluated an AI-assisted triage system using randomized A/B testing, statistical analysis and an executive dashboard to assess its impact on patient waiting time.",
    image: "assets/images/project_triage.png",
    tags: ["A/B Testing", "Statistics", "Power BI"],
    metric: "−7.4 min",
    impact: "Operational Evaluation",
    link: "https://github.com/AmatulBaasitAyomikun/ai-assisted-emergency-department-triage-ab-testing",
  },

  {
    title: "Healthcare Business Intelligence",
    description:
      "Built a healthcare BI solution that transforms operational data into interactive dashboards and decision-focused insights for healthcare performance.",
    image: "assets/images/project_bi.png",
    tags: ["Tableau", "SQL", "Healthcare"],
    metric: "Healthcare BI",
    impact: "Decision Support",
    link: "https://github.com/AmatulBaasitAyomikun/-Healthcare-Business-Intelligence-Capstone",
  },

  {
    title: "Healthcare Analytics with PostgreSQL",
    description:
      "Used PostgreSQL to query and analyze healthcare data, uncover operational patterns and translate complex datasets into actionable insights.",
    image: "assets/images/project-postgres.png",
    tags: ["PostgreSQL", "SQL", "Healthcare"],
    metric: "Healthcare Data",
    impact: "Operational Insights",
    link: "https://github.com/AmatulBaasitAyomikun/Healthcare-Analytics-SQL-Capstone",
  },

  {
    title: "Medical Insurance Cost Prediction",
    description:
      "Developed a machine learning model to predict medical insurance costs and identify the factors contributing to differences in healthcare expenditure.",
    image: "assets/images/project-insurance.png",
    tags: ["Python", "XGBoost", "Machine Learning"],
    metric: "Cost Prediction",
    impact: "Predictive Modeling",
    link: "https://github.com/AmatulBaasitAyomikun/Medical_Insurance_cost_prediction_model",
  },

  {
    title: "Tumor Classification",
    description:
      "Developed a machine learning classification model to distinguish tumor types from clinical features and evaluated its predictive performance.",
    image: "assets/images/project-tumor.png",
    tags: ["Python", "Scikit-learn", "Classification"],
    metric: "Classification",
    impact: "Healthcare ML",
    link: "https://github.com/AmatulBaasitAyomikun/Breast_Tumor_prediction_model",
  },
];
const services = [
  {
    icon: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M4 19V5"/>
        <path d="M4 19h16"/>
        <path d="M8 16v-5"/>
        <path d="M12 16V8"/>
        <path d="M16 16v-8"/>
      </svg>
    `,
    title: "Healthcare Analytics",
    text: "Turn healthcare data into insights that support better operational and strategic decisions.",
  },

  {
    icon: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="3" y="4" width="18" height="16" rx="2"/>
        <path d="M3 9h18"/>
        <path d="M8 14h3"/>
        <path d="M8 17h6"/>
        <path d="M15 13h3"/>
      </svg>
    `,
    title: "Business Intelligence",
    text: "Build interactive dashboards and reporting systems that make performance easier to understand and monitor.",
  },

  {
    icon: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M4 18L9 13L13 16L20 7"/>
        <path d="M20 7v5"/>
        <path d="M20 7h-5"/>
      </svg>
    `,
    title: "Data Analysis & Reporting",
    text: "Explore complex datasets, uncover meaningful patterns and communicate findings through clear, decision-ready reports.",
  },

  {
    icon: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="8"/>
        <path d="M12 8v4l3 2"/>
      </svg>
    `,
    title: "Statistical & Experimental Analysis",
    text: "Use A/B testing and statistical methods to evaluate interventions and distinguish meaningful results from random variation.",
  },

  {
    icon: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82"/>
        <path d="M4.6 9a1.65 1.65 0 0 0-.33-1.82"/>
        <path d="M9 4.6a1.65 1.65 0 0 0-1.82-.33"/>
        <path d="M15 19.4a1.65 1.65 0 0 0 1.82.33"/>
      </svg>
    `,
    title: "Healthcare Machine Learning",
    text: "Develop and evaluate machine learning solutions for healthcare prediction and classification problems.",
  },

  {
    icon: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 3v18"/>
        <path d="M3 12h18"/>
        <circle cx="12" cy="12" r="8"/>
      </svg>
    `,
    title: "Data & AI Strategy",
    text: "Translate healthcare and operational problems into practical data and AI opportunities with measurable goals.",
  },
];