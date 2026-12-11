/* ============================================================================
   content.js: ALL of the site's text, links and lists live in this file.
   ----------------------------------------------------------------------------
   Edit this file to update your portfolio. You never need to touch the layout
   (index.html), styles (assets/css) or behaviour (assets/js).

   Tips
   - Text in [square brackets] is a PLACEHOLDER. On the page it shows up with
     a yellow highlight so you can spot it. Replace it with a real number or
     word (and delete the brackets).
   - Leave a link as "" (empty) to hide its button.
   - Keep the commas and quotes as they are. If the page goes blank after an
     edit, you most likely deleted a comma or a quote: open the browser
     console (F12) to see the line number.
   - The <title>, description and social-preview tags in the <head> of
     index.html are separate (search engines read them before this file runs).
     Update them there if you change your name, role or pitch.
   ========================================================================== */

window.SITE = {
  /* ---------------------------------------------------------------- About you */
  person: {
    name: "Jad Eletry",
    initials: "JE",
    role: "Data Engineer",
    pitch: "I turn messy data and complex systems into reliable, useful products.",
    location: "Pickering, Ontario, Canada",
    email: "jeletry@gmail.com",
    linkedin: "https://www.linkedin.com/in/jad-eletry",
    github: "https://github.com/JadEletry",
    // Path to your résumé PDF (relative to index.html). Replace the file with
    // your latest version, or point this at a new file.
    resume: "Downloads/Jad Eletry Resume.pdf",
    // Your photo, e.g. "assets/img/profile.webp" (square, ~400×400, WebP or JPG).
    // Leave "" to show your initials instead.
    photo: "",
    // Short status shown at the top of the hero. Set to "" to hide it.
    availability: "Open to data engineering roles",
  },

  /* ---------------------------------------------- Short intro under headings */
  intros: {
    experience: "From securing software, to keeping a wealth platform running, to shipping production APIs.",
    projects: "A few things I've built. Open a card for the problem, the approach and the result.",
    skills: "The tools I reach for, grouped by what they're for.",
    contact: "I'm open to data engineering roles. The quickest way to reach me is email, or use the form.",
  },

  /* ------------------------------------------------------------------ About */
  about: {
    paragraphs: [
      "I started in information security, moved into IT operations and technology support, and built production software along the way. Each step taught me something about what makes a system trustworthy.",
      "Security taught me to assume things will break and to automate the checks that catch it. Support taught me what bad data costs real people: as a Technology Support Analyst at CI Financial, most of my day is spent in SQL, tracing issues on a wealth platform back to their source. Building APIs at deepidv taught me to ship code that other services depend on.",
      "Now I'm focused on data engineering: designing pipelines and data models that are correct, observable and easy to trust.",
    ],
    // Quick facts shown in the card beside the text.
    facts: [
      { label: "Based in", value: "Pickering, Ontario" },
      { label: "Currently", value: "Technology Support Analyst, CI Financial" },
      { label: "Education", value: "B.Eng. Software Engineering (IoT), Ontario Tech University" },
      { label: "Focus", value: "SQL, Python, cloud data pipelines" },
    ],
  },

  /* ------------------------------------------------------------- Experience */
  // Most recent first. Write bullets as impact: "Reduced X by Y by doing Z".
  experience: [
    {
      role: "Technology Support Analyst",
      company: "CI Financial",
      note: "",
      period: "[Month Year] – Present",
      location: "[City], Ontario",
      current: true,
      summary: "First responder for production issues on CI's Wealth Platform.",
      highlights: [
        "Resolve [N]+ Jira and ServiceNow tickets a month as first responder for the Wealth Platform, with [X]% closed within SLA.",
        "Trace account and data issues to their source with SQL, cutting average time-to-resolution by [X]%.",
        "QA-test development pushes before release and automate repetitive checks in Python, catching [N] defects before production and saving about [X] hours a week.",
      ],
      tags: ["SQL", "Python", "Jira", "ServiceNow", "QA testing"],
    },
    {
      role: "Software Developer",
      company: "Subprime Platforms",
      note: "later renamed deepidv",
      period: "[Month Year] – [Month Year]",
      location: "[City], Ontario",
      current: false,
      summary: "Backend and integration work on the 2YOU chat app, then the deepidv app.",
      highlights: [
        "Built and maintained production APIs handling [N] requests a day at [X]% uptime.",
        "Built API integrations for the 2YOU chat app, including the server-side handling of private messages, for [N] active users.",
        "Moved to the deepidv app and helped build the initial phase of its blockchain, delivering [milestone] in [N] weeks.",
      ],
      tags: ["Production APIs", "API integrations", "Messaging", "Blockchain"],
    },
    {
      role: "Software Engineer, Information Security",
      company: "Sun Life Financial",
      note: "",
      period: "Sep 2022 – Apr 2023",
      location: "Waterloo, Ontario",
      current: false,
      summary: "Security engineering inside the software delivery lifecycle.",
      highlights: [
        "Reduced manual threat-detection time by 18% by building an automated detection system for threat-modelling files with the DevOps team.",
        "Cut manual security oversight by 30% by scripting routine security checks, freeing the team for strategic work.",
        "Brought Checkmarx static analysis into the SDLC and built a tool that pulls AppSec metrics from SonarQube for continuous oversight.",
      ],
      tags: ["Java", "Python", "Checkmarx", "SonarQube", "Threat modelling"],
    },
  ],

  /* --------------------------------------------------------------- Projects */
  // featured: true  -> shown straight away (keep it to about 6).
  // featured: false -> revealed by the "Show more projects" button.
  // links: leave any of live / demo / github as "" to hide that button.
  // video + poster: optional; plays inside the case-study window.
  // caseStudy: optional; without it the card does not open a window.
  projects: [
    {
      id: "cloud-risk",
      title: "Cloud-Based Risk Analysis System",
      category: "Data pipeline",
      featured: true,
      summary: "A GCP pipeline that scores collision risk for autonomous vehicles across 1 TB+ of highD driving data.",
      tags: ["Apache Beam", "Dataflow", "BigQuery", "Pub/Sub", "Cloud Storage"],
      links: { live: "", demo: "", github: "" }, // add your GitHub link here
      caseStudy: {
        problem: "Assessing collision risk for autonomous vehicles means analysing the highD dataset, over a terabyte of real highway trajectories, faster and more reliably than one machine can.",
        approach: "Built an Apache Beam pipeline on Google Dataflow that reads raw trajectories from Cloud Storage, computes risk metrics and loads the results into BigQuery. Added a Pub/Sub messaging layer so services can react to risk events in near real time.",
        result: "Processed more than 1 TB of data with 99.9% uptime. The Pub/Sub design improved processing efficiency by 16%.",
      },
    },
    {
      id: "p2p-social",
      title: "P2P Distributed Social Network",
      category: "Distributed systems",
      featured: true,
      summary: "A decentralised social network that shares posts peer-to-peer and records them on a blockchain.",
      tags: ["Java", "Java NIO", "Blockchain", "RSA", "SQLite"],
      links: { live: "", demo: "demos/p2pMerged.html", github: "https://github.com/Abbas-Rizvi/p2p-social" },
      video: "videos/p2pMerged.mp4",
      poster: "assets/img/posters/p2pMerged.webp",
      caseStudy: {
        problem: "Centralised social platforms control, and can quietly change, what their users post. The goal was a network with no central server where content can't be altered after the fact.",
        approach: "Peers talk asynchronously over Java NIO. Posts are chained into a cryptographic blockchain so any tampering is detectable, private messages are encrypted with RSA, and each node keeps its own state in SQLite.",
        result: "A working peer-to-peer network with immutable, decentralised content and encrypted private messaging. [Add a metric, e.g. peers tested or message latency.]",
      },
    },
    {
      id: "job-tracker",
      title: "Smart Job Tracker",
      category: "Full-stack + AI",
      featured: true,
      summary: "A full-stack job-application tracker with AI-assisted résumé tailoring and PDF parsing.",
      tags: ["React", "Node.js", "Express", "MongoDB", "OpenAI / Groq"],
      links: { live: "https://smart-job-tracker.vercel.app/", demo: "", github: "https://github.com/JadEletry/smart-job-tracker" },
      caseStudy: {
        problem: "A job search sprawls across spreadsheets, inboxes and résumé versions, which makes it hard to see where each application stands.",
        approach: "Built a React and Node/Express app on MongoDB that tracks applications by status (Applied, Interviewing, Offer, Rejected), with résumé-version tags, notes and filters by title or company. Tested Groq and OpenAI models for résumé tailoring and for parsing job PDFs to fill in fields automatically.",
        result: "The whole search in one place. [Add a result, e.g. users or minutes saved per application.]",
      },
    },
    {
      id: "aws-email",
      title: "AWS Email Application",
      category: "Serverless",
      featured: true,
      summary: "A serverless newsletter pipeline: sign-ups land in DynamoDB, export to CSV and trigger personalised emails.",
      tags: ["AWS Lambda", "DynamoDB", "S3", "SES"],
      links: { live: "", demo: "demos/EmailApp.html", github: "https://github.com/JadEletry/aws-email-app" },
      video: "videos/EmailApp.mp4",
      poster: "assets/img/posters/EmailApp.webp",
      caseStudy: {
        problem: "Collect newsletter subscribers and send each one a personalised email, without running or paying for an always-on server.",
        approach: "A web form writes each subscription to DynamoDB. A Lambda function exports subscribers to a CSV file in S3 and sends personalised emails through SES.",
        result: "A pay-per-use pipeline from sign-up to inbox with no servers to manage. [Add a metric, e.g. emails sent or cost per month.]",
      },
    },
    {
      id: "aws-tts",
      title: "AWS Text-to-Speech Converter",
      category: "Infrastructure as code",
      featured: true,
      summary: "A Lambda function that turns text into speech with Amazon Polly, provisioned end to end with Terraform.",
      tags: ["AWS Lambda", "Amazon Polly", "Terraform"],
      links: { live: "", demo: "demos/tts.html", github: "https://github.com/JadEletry/aws-text-to-speech" },
      video: "videos/tts.mp4",
      poster: "assets/img/posters/tts.webp",
      caseStudy: {
        problem: "Convert text to audio on demand, on infrastructure that can be rebuilt exactly, every time.",
        approach: "Wrote a Lambda function that calls Amazon Polly to synthesise speech, and defined every resource in Terraform rather than clicking through the console.",
        result: "Infrastructure that can be torn down and redeployed from code. [Add a metric, e.g. deploy time.]",
      },
    },
    {
      id: "acc",
      title: "Adaptive Cruise Control",
      category: "Autonomous driving",
      featured: true,
      summary: "Final-year capstone: adaptive cruise control and platooning for the Autoware stack, using LiDAR and YOLO.",
      tags: ["Autoware", "LiDAR", "YOLO"],
      links: { live: "", demo: "demos/ACC.html", github: "https://github.com/Mohammad0336/Adaptive_Cruise_Control" },
      video: "videos/ACC.mp4",
      poster: "assets/img/posters/ACC.webp",
      caseStudy: {
        problem: "Human drivers accelerate and brake abruptly, which wastes fuel and lane space.",
        approach: "Contributed adaptive cruise control and platooning features to the Autoware autonomous-driving stack, using LiDAR and YOLO-based detection to hold a set following distance.",
        result: "In evaluation, platooning vehicles held their target gaps to within about one metre.",
      },
    },

    /* ---- More projects (hidden until "Show more projects" is clicked) ---- */
    {
      id: "astar",
      title: "A* Algorithm Visualizer",
      category: "Algorithms",
      featured: false,
      summary: "An interactive visualisation of the shortest path between two nodes using the A* search algorithm.",
      tags: ["Algorithms", "Pathfinding"],
      links: { live: "https://a-star-web.onrender.com/", demo: "", github: "https://github.com/JadEletry/A-Star-Algoirthm-Visualizer" },
    },
    {
      id: "multiclass",
      title: "Multiclass Classification",
      category: "Machine learning",
      featured: false,
      summary: "A deep neural network that classifies Fashion-MNIST images, built with TensorFlow and Keras.",
      tags: ["TensorFlow", "Keras", "Streamlit"],
      links: { live: "https://multiclass-classification-ekx8bwykdmtpg2appi8qrxz.streamlit.app/", demo: "", github: "https://github.com/JadEletry/multiclass-classification" },
    },
    {
      id: "ridge",
      title: "Ridge Regression",
      category: "Machine learning",
      featured: false,
      summary: "Ridge regression with polynomial features, tunable to explore underfitting and overfitting.",
      tags: ["Python", "Streamlit"],
      links: { live: "https://ml-ridge-regression-h693wvp5kevsetdrhpzmmi.streamlit.app/", demo: "", github: "https://github.com/JadEletry/ml-ridge-regression" },
    },
    {
      id: "polynomial",
      title: "Polynomial Regression",
      category: "Machine learning",
      featured: false,
      summary: "Fits non-linear trends with an adjustable polynomial degree to compare curve fit and accuracy.",
      tags: ["Python", "Streamlit"],
      links: { live: "https://ml-polynomial-regression-y4tntxhhduakefimktasj2.streamlit.app/", demo: "", github: "https://github.com/JadEletry/ml-polynomial-regression" },
    },
    {
      id: "smartplay",
      title: "SmartPlay Sports App",
      category: "Mobile",
      featured: false,
      summary: "An Android app with live sports highlights, podcasts and venue search, using Google Maps, YouTube and Spotify.",
      tags: ["Android", "Google Maps API", "YouTube API", "Spotify API"],
      links: { live: "", demo: "demos/SmartPlay.html", github: "https://github.com/Mohammad0336/Mobile_Final_Project" },
    },
    {
      id: "vapor-runner",
      title: "Vapor Runner",
      category: "Game",
      featured: false,
      summary: "An endless-runner game that procedurally generates tiles across a plane.",
      tags: ["Game dev", "Procedural generation"],
      links: { live: "", demo: "demos/VaporRunner.html", github: "https://github.com/JadEletry/Vapor-Runner" },
    },
    {
      id: "alt-portfolio",
      title: "Alternative Portfolio",
      category: "Web",
      featured: false,
      summary: "An earlier portfolio site built with Next.js, Tailwind CSS and Aceternity UI components.",
      tags: ["Next.js", "Tailwind CSS"],
      links: { live: "", demo: "demos/AltPortfolio.html", github: "https://github.com/JadEletry/Jad-Eletry-2025" },
    },
  ],

  /* ----------------------------------------------------------------- Skills */
  // core     = what you use day to day (shown as solid tags)
  // familiar = working knowledge (shown as outlined tags)
  skills: [
    {
      name: "Data",
      core: ["SQL", "PostgreSQL", "BigQuery", "Apache Beam"],
      familiar: ["Google Dataflow", "Pub/Sub", "MySQL", "MongoDB", "DynamoDB", "SQLite", "Pandas", "NumPy"],
    },
    {
      name: "Languages",
      core: ["Python", "Java"],
      familiar: ["JavaScript / TypeScript", "Go", "Bash"],
    },
    {
      name: "Cloud & DevOps",
      core: ["AWS", "Google Cloud", "Git"],
      familiar: ["Azure", "Docker", "Terraform", "Kubernetes", "GitHub Actions"],
    },
    {
      name: "Tools",
      core: ["Jira", "ServiceNow", "QA testing"],
      familiar: ["Postman", "Agile / Scrum"],
    },
    {
      name: "Security & APIs",
      core: ["REST APIs", "API integrations"],
      familiar: ["Checkmarx (SAST)", "SonarQube", "Threat modelling", "RSA encryption", "Blockchain fundamentals"],
    },
  ],

  certifications: [
    { name: "AWS Certified Cloud Practitioner", year: "2024" },
    { name: "Microsoft Azure Fundamentals (AZ-900)", year: "2025" },
  ],

  /* ---------------------------------------------------------------- Contact */
  contact: {
    // The form works out of the box by opening the visitor's email app.
    // To receive messages without that step, create a free form at
    // https://formspree.io and paste its endpoint here, for example:
    // formEndpoint: "https://formspree.io/f/abcdwxyz",
    formEndpoint: "",
  },
};
