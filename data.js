// EDIT THIS FILE to change anything on the site. No other file needs touching.
window.SITE = {
  profile: {
    name: "Marco",
    // Two small lines at the foot of the hero, like a poster colophon.
    colophon: ["Marco · Third-year Computer Science", "Quezon City, Philippines · Portfolio 2026"],
    caption: "fig. I · Portfolio",
    headline: "I build data and software that get people where they’re going.",
    bio: "Third-year Computer Science student in Quezon City, looking for internships and entry-level roles in data engineering, analytics and software engineering.",
    email: "you@example.com",
    github: "https://github.com/Marcooooow",
    linkedin: "#",
    resume: "resume.pdf",
    // The five stops on the route line in the hero, left to right.
    route: ["CS, year 3", "Learning", "Building", "Shipping", "Next stop: your team"]
  },

  // Category lists set the order of the filter chips.
  // To add a category, add a name here, or just use a new name on any entry below and its chip appears.
  categories: {
    projects: ["Data", "Web and mobile", "Research"],
    certs: ["Software", "Productivity", "AI", "Finance"]
  },

  // PROJECTS. Copy this template into the list to add one:
  // { title: "Name", category: "Data", role: "Thesis · solo", color: "blue", // blue | amber | rose | green | violet
  //   blurb: "What it does and what you did.", tags: ["Python", "SQL"],
  //   links: [{ label: "Live demo", url: "https://..." }, { label: "Code", url: "https://github.com/..." }] },
  projects: [
    {
      title: "SakayGabay", category: "Web and mobile", role: "Capstone thesis · led development", color: "blue",
      blurb: "A commuter guide for the Greater Manila Area. It plans trips with the RAPTOR routing algorithm on GTFS data, shows LTFRB and DOTr fares, predicts waits and flags price gouging with on-device TensorFlow.js models, and lets commuters report hazards. Works in Filipino and English, with light and dark themes. I architected it and defended it before the academic panel.",
      tags: ["React", "Firebase", "Leaflet", "OSRM", "RAPTOR", "TensorFlow.js", "Gemini API"],
      links: []
    },
    {
      title: "F1 Data Analytics", category: "Data", role: "Personal project · in development", color: "amber",
      blurb: "A dashboard for Formula 1 race and season data. A FastAPI service built on FastF1 feeds a Flutter app that uses Riverpod for state. The backend runs on Railway and the frontend on Vercel.",
      tags: ["FastAPI", "FastF1", "Flutter", "Riverpod", "Railway", "Vercel"],
      links: []
    },
    {
      title: "IntelliBreak", category: "Research", role: "Capstone thesis · team of five · in progress", color: "violet",
      blurb: "A machine learning-based system that recommends breaks and work-life balance habits to virtual assistants and work-from-home professionals. It will be evaluated with an ISO/IEC 25010 questionnaire and the Technology Acceptance Model.",
      tags: ["Flutter", "Machine learning", "ISO/IEC 25010", "TAM"],
      links: [{ label: "Code", url: "https://github.com/Marcooooow/Thesis" }]
    }
  ],

  // BACKGROUND: the resume details shown in the Background section.
  // Add as many entries as you like. Leave a list empty ([]) to hide that block.
  // For education, add your school and dates in "meta", for example "Your University · 2023 to 2027".
  background: {
    education: [
      { title: "Computer Science", meta: "Third-year student · Quezon City, Philippines", detail: "" }
    ],
    skills: [
      { label: "Languages", items: ["Python", "JavaScript", "TypeScript", "Java", "Dart", "SQL", "C", "C++"] },
      { label: "Frameworks", items: ["Flutter", "React", "Spring Boot", "FastAPI"] },
      { label: "Data and cloud", items: ["Firebase", "Kafka", "TensorFlow.js", "Railway", "Vercel"] },
      { label: "Office", items: ["Excel", "Word", "PowerPoint", "Outlook", "Teams"] }
    ],
    training: [
      { title: "Microsoft Word seminar", meta: "Leadership", detail: "Prepared the course work and materials and led the seminar." },
      { title: "JPMorgan Chase virtual experience", meta: "Forage", detail: "Built a Spring Boot and Kafka service on an H2 database. Completed Python tasks on natural gas price estimation, loan default prediction with logistic regression, and FICO score bucketing with dynamic programming." }
    ]
  },

  // CERTIFICATES AND BADGES. type: certificate | badge | simulation
  // file: put the image or PDF in assets/certs/ and write its path. Leave "" until you have it.
  certs: [
    { title: "Java Fundamentals", issuer: "Oracle", type: "certificate", category: "Software", date: "", file: "", verify: "" },
    { title: "MOS Excel 2019 Associate", issuer: "Microsoft", type: "certificate", category: "Productivity", date: "2023-12-21", file: "assets/certs/microsoft-excel-2019-associate.pdf", thumbnail: "assets/certs/microsoft-excel-2019-associate.jpg", verify: "" },
    { title: "MOS Word 2019 Associate", issuer: "Microsoft", type: "certificate", category: "Productivity", date: "2025-02-15", file: "assets/certs/microsoft-word-2019-associate.pdf", thumbnail: "assets/certs/microsoft-word-2019-associate.jpg", verify: "" },
    { title: "AI Fluency", issuer: "Anthropic", type: "certificate", category: "AI", date: "", file: "", verify: "" },
    { title: "Software Engineering Job Simulation", issuer: "Forage · JPMorgan Chase", type: "simulation", category: "Software", date: "2026-07-29", file: "assets/certs/jpmorgan-software-engineering-simulation.pdf", thumbnail: "assets/certs/jpmorgan-software-engineering-simulation.jpg", verify: "" },
    { title: "Digital Skills: Data Analysis & Storytelling", issuer: "Springpod · Amazon", type: "certificate", category: "Data", date: "2026-08-04", file: "assets/certs/springpod-amazon-data-storytelling.pdf", thumbnail: "assets/certs/springpod-amazon-data-storytelling.jpg", verify: "" },
    { title: "Data Analytics with Barclays", issuer: "Springpod · Barclays", type: "certificate", category: "Data", date: "2026-08-06", file: "assets/certs/springpod-barclays-data-analytics.pdf", thumbnail: "assets/certs/springpod-barclays-data-analytics.jpg", verify: "" },
    { title: "Quantitative Research Job Simulation", issuer: "Forage · JPMorgan Chase", type: "simulation", category: "Finance", date: "2026-07-31", file: "assets/certs/jpmorgan-quantitative-research-simulation.pdf", thumbnail: "assets/certs/jpmorgan-quantitative-research-simulation.jpg", verify: "" },
    { title: "Microsoft Office Specialist: Excel Associate (Office 2019)", issuer: "Microsoft", type: "badge", category: "Productivity", date: "2023-12-20", file: "assets/badges/microsoft-excel-2019.png", description: "Microsoft Excel certification earners have a fundamental understanding of Excel.", credentialId: "53df7a66-ece5-46df-8e40-a8e8c9464ccb", verify: "https://www.credly.com/badges/53df7a66-ece5-46df-8e40-a8e8c9464ccb/public_url" },
    { title: "Microsoft Office Specialist: Word Associate (Office 2019)", issuer: "Microsoft", type: "badge", category: "Productivity", date: "2025-02-15", file: "assets/badges/microsoft-word-2019.png", description: "Microsoft Word certification earners have a fundamental understanding of Word.", credentialId: "426754f2-64f9-4b69-b58e-9fb42ed94c25", verify: "https://www.credly.com/badges/426754f2-64f9-4b69-b58e-9fb42ed94c25/public_url" },
    { title: "AI Skills Fest 2026", issuer: "Microsoft", type: "badge", category: "AI", date: "2026-06-19", file: "assets/badges/microsoft-ai-skills-fest-2026.png", description: "Earners demonstrate foundational and applied AI knowledge, including how to use AI.", credentialId: "866c52d6-670d-42f6-9e2a-8c0dcb2041f1", verify: "https://www.credly.com/badges/866c52d6-670d-42f6-9e2a-8c0dcb2041f1/public_url" },
    { title: "Data Collection and Analysis", issuer: "IBM SkillsBuild", type: "badge", category: "Data", date: "2026-07-01", file: "assets/badges/ibm-data-collection-analysis.png", description: "This credential earner has the advanced competencies to complete the five steps of…", credentialId: "8f4b822d-9f61-4a40-82da-cae2ae24b5ab", verify: "https://www.credly.com/badges/8f4b822d-9f61-4a40-82da-cae2ae24b5ab/public_url" },
    { title: "Data Fundamentals", issuer: "IBM SkillsBuild", type: "badge", category: "Data", date: "2026-06-29", file: "assets/badges/ibm-data-fundamentals.png", description: "This credential earner demonstrates knowledge of data analytics concepts, …", credentialId: "ecbf3bc2-81ea-4877-9dda-cdf4b9032b46", verify: "https://www.credly.com/badges/ecbf3bc2-81ea-4877-9dda-cdf4b9032b46/public_url" },
    { title: "Data Classification", issuer: "IBM SkillsBuild", type: "badge", category: "Data", date: "2026-06-30", file: "assets/badges/ibm-data-classification.png", description: "This credential earner has the advanced competencies to analyze data based on its…", credentialId: "ced5070d-892c-4fc5-97e1-b145b7fb86be", verify: "https://www.credly.com/badges/ced5070d-892c-4fc5-97e1-b145b7fb86be/public_url" },
    { title: "Data Usability for Organizations", issuer: "IBM SkillsBuild", type: "badge", category: "Data", date: "2026-07-01", file: "assets/badges/ibm-data-usability-organizations.png", description: "This credential earner has the advanced competencies to manipulate data for…", credentialId: "fb868379-a920-483c-b36c-cfb160d2005e", verify: "https://www.credly.com/badges/fb868379-a920-483c-b36c-cfb160d2005e/public_url" },
    { title: "Introduction to Inferential and Descriptive Statistics", issuer: "IBM SkillsBuild", type: "badge", category: "Data", date: "2026-07-01", file: "assets/badges/ibm-inferential-descriptive-statistics.png", description: "This credential earner has the advanced competencies to use statistics to make…", credentialId: "bf89cdb7-2465-4736-affb-83aa220f05c0", verify: "https://www.credly.com/badges/bf89cdb7-2465-4736-affb-83aa220f05c0/public_url" },
    { title: "Generative AI in Action", issuer: "IBM SkillsBuild", type: "badge", category: "AI", date: "2026-06-28", file: "assets/badges/ibm-generative-ai-in-action.png", description: "This credential earner has applied technical knowledge of principles of generative AI, …", credentialId: "d81aa2b5-edef-4e97-9775-7c3247527be8", verify: "https://www.credly.com/badges/d81aa2b5-edef-4e97-9775-7c3247527be8/public_url" },
    { title: "Getting Started with Generative AI", issuer: "IBM SkillsBuild", type: "badge", category: "AI", date: "2026-06-18", file: "assets/badges/ibm-getting-started-generative-ai.png", description: "This credential earner has an understanding of foundational concepts of generative…", credentialId: "15a38668-fb75-4b39-a2b5-3ff11ccf08b9", verify: "https://www.credly.com/badges/15a38668-fb75-4b39-a2b5-3ff11ccf08b9/public_url" },
    { title: "Getting Started with Data", issuer: "IBM SkillsBuild", type: "badge", category: "Data", date: "2026-07-01", file: "assets/badges/ibm-getting-started-data.png", description: "This credential earner demonstrates a foundational understanding of data concepts, …", credentialId: "a40ba5f7-96e5-49ab-a1a4-e73cf813e898", verify: "https://www.credly.com/badges/a40ba5f7-96e5-49ab-a1a4-e73cf813e898/public_url" },
    { title: "Data Literacy", issuer: "IBM SkillsBuild", type: "badge", category: "Data", date: "2026-07-09", file: "assets/badges/ibm-data-literacy.png", description: "This credential earner demonstrates foundational knowledge in how data is used to…", credentialId: "0b9b1abc-f136-404b-8250-f7bcfbfb42f6", verify: "https://www.credly.com/badges/0b9b1abc-f136-404b-8250-f7bcfbfb42f6/public_url" },
    { title: "Data Preparation for Analysis", issuer: "IBM SkillsBuild", type: "badge", category: "Data", date: "2026-07-01", file: "assets/badges/ibm-data-preparation-analysis.png", description: "This credential earner has the advanced competencies to prepare multiple data sets…", credentialId: "a2898de6-704a-47f4-8408-66fa89452810", verify: "https://www.credly.com/badges/a2898de6-704a-47f4-8408-66fa89452810/public_url" },
    { title: "Data Visualization and Presentation", issuer: "IBM SkillsBuild", type: "badge", category: "Data", date: "2026-07-02", file: "assets/badges/ibm-data-visualization-presentation.png", description: "This credential earner has the advanced competencies to use visuals to…", credentialId: "081e9ee2-095b-48fc-8bf7-b9a787e484fd", verify: "https://www.credly.com/badges/081e9ee2-095b-48fc-8bf7-b9a787e484fd/public_url" },
    { title: "Fundamentals of Sustainability and Technology", issuer: "IBM SkillsBuild", type: "badge", category: "Sustainability", date: "2026-08-27", file: "assets/badges/ibm-sustainability-technology.png", description: "This credential earner demonstrates knowledge of how data analytics, artificial…", credentialId: "eeaf4191-dd75-4613-9b0e-59a5e72bf4fa", verify: "https://www.credly.com/badges/eeaf4191-dd75-4613-9b0e-59a5e72bf4fa/public_url" }
  ]
};
