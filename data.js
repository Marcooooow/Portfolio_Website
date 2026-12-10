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
      { label: "Languages", items: ["Python", "Dart", "JavaScript", "Java"] },
      { label: "Frameworks", items: ["Flutter", "React", "Spring Boot", "FastAPI"] },
      { label: "Data and cloud", items: ["Firebase", "Kafka", "TensorFlow.js", "Railway", "Vercel"] },
      { label: "Office", items: ["Excel", "Word"] }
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
    { title: "Quantitative Research Job Simulation", issuer: "Forage · JPMorgan Chase", type: "simulation", category: "Finance", date: "2026-07-31", file: "assets/certs/jpmorgan-quantitative-research-simulation.pdf", thumbnail: "assets/certs/jpmorgan-quantitative-research-simulation.jpg", verify: "" }
    // Example badge:
    // { title: "Data Engineering Foundations", issuer: "IBM SkillsBuild", type: "badge", category: "Data", date: "2026-10", file: "assets/certs/ibm-de.png", verify: "https://www.credly.com/..." },
  ]
};
