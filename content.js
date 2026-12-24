// EDIT ONLY THIS FILE to change what the website says.
window.RESUME = {
  sample: false, // true shows a "sample content" note at the top of the page

  name: "Yeoh Jia Lok",
  nameLines: ["Yeoh", "Jia Lok"], // how the big name is split into lines
  role: "Software Engineer",
  intro: "Full stack engineer with 2+ years of experience taking products from the first client meeting to release. I build web and mobile systems with React and Node.js, and add AI where it saves people time.",

  // Newest first. Each job is a branch of the tree; education is its roots.
  experience: [
    { period: "May 2026 to present", title: "Software Engineer", company: "AlpZTech",
      points: ["Client-facing delivery: lead requirement-gathering meetings and on-site visits with clients, prepare proposals and solution decks, and run product demos and presentations.",
               "Concurrent ownership: solely responsible for multiple concurrent projects across the full stack, covering architecture, database design, backend, frontend and release."],
      // Shown one card at a time. Any job can have projects. art picks the drawing: pipeline, golf, ticket, laptop, chip or robot. team says who built it.
      projects: [
        { name: "AlpZCRM", kind: "Customer relationship management", art: "pipeline", team: "Sole developer",
          about: "One platform for the whole sales cycle, from first lead to signed contract. It is multi-tenant: many companies share it, each with its own private data.",
          points: ["Prepares an enterprise quotation in about 5 minutes",
                   "Leads, deals, contracts and billing schedules",
                   "Sales forecasts, targets, approval rules and custom dashboards",
                   "AI assistant, Outlook sync and four interface languages"],
          stack: ["React", "Node.js", "Express", "MySQL", "Claude API", "Microsoft Graph"] },
        { name: "AlpzClub", kind: "Golf and country club system", art: "golf", team: "Sole developer",
          about: "Runs a whole club: a mobile app for members and an admin portal for staff, on one shared API.",
          points: ["Tee time, facility, hotel and restaurant bookings with QR check-in",
                   "Club credit, split payments, member statements and AutoCount accounting",
                   "Live scoring, competitions and an AI assistant for staff"],
          stack: ["Flutter", "React", "Node.js", "Express", "MySQL", "Claude API"] },
        { name: "ITSM Platform", kind: "IT service management", art: "ticket", team: "Sole developer",
          about: "An ITIL 4-aligned service desk with a self-service portal for staff and a workspace for IT agents.",
          points: ["Incidents, service requests, problems, changes and IT assets",
                   "SLA timers on business calendars, approvals and automation rules",
                   "Connects to the CRM through a secure API with single sign-on"],
          stack: ["Java", "Spring Boot", "React", "TypeScript", "Ant Design", "MySQL"] }
      ] },
    { period: "February 2025 to April 2026", title: "Associate Software Engineer", company: "CLL Systems Sdn Bhd, Greater Kuala Lumpur",
      points: ["Full-stack development: built systems from scratch using React and Node.js, including database schema design and backend logic, delivering working solutions where none existed before.",
               "Low-code development: built internal tools and workflows using PowerApps and Power Automate to streamline day-to-day operations."],
      projects: [
        { name: "Asset Tracking", kind: "Asset tracking management system", art: "laptop", team: "Built in a team",
          about: "Shows a company where its laptops are and keeps their software up to date.",
          points: ["Tracks the laptops of 100+ employees, with an agent on each one reporting its location",
                   "Pushes software and batch updates to many laptops at once",
                   "One dashboard to manage assets, with less manual record-keeping"],
          stack: ["React", "Go", "SQL"] },
        { name: "AI Vision Detection", kind: "Chipset inspection", art: "chip", team: "Built in a team",
          about: "A vision system that inspects chipsets and spots problems, so less has to be checked by hand.",
          points: ["Detection algorithms that identify components",
                   "Finds defects automatically",
                   "Reduces manual inspection effort"],
          stack: ["Python", "YOLO", "Computer vision"] },
        { name: "RPA", kind: "Robotic process automation", art: "robot", team: "Built in a team",
          about: "Software robots that take over repetitive manual office work.",
          points: ["Automates repetitive, routine processes",
                   "Reduces human effort and human error",
                   "Saves time on everyday tasks"],
          stack: ["OrangeFin", "RPA"] }
      ] },
    { period: "February 2023 to July 2023", title: "System Developer (internship)", company: "Alpro Pharmacy Sdn Bhd, Seremban",
      points: ["Assisted in designing a study platform that familiarises new employees with the company’s culture when they join.",
               "HR can also use the platform to create assessments, which help in better screening and selecting talent."] }
  ],

  skills: [
    { group: "Languages", items: ["JavaScript", "TypeScript", "Java", "Python", "Go", "PHP", "SQL"] },
    { group: "Frameworks and tools", items: ["React", "Node.js", "Spring Boot", "Flutter", "MySQL", "CI/CD"] },
    { group: "AI and automation", items: ["LLM", "AI integration", "Agentic workflows", "Computer vision", "RPA", "PowerApps", "Power Automate"] },
    { group: "Design and clients", items: ["Software design", "Database design", "Requirement gathering", "Proposals", "Product demos"] }
  ],

  // The part of the name before the colon is shown large. art picks the seal: python, test, web, script or network.
  // note: exam code or year. link is optional: paste the verification URL to show a "Verify" button.
  certificates: [
    { name: "PCEP: Certified Entry-Level Python Programmer", issuer: "OpenEDG", note: "PCEP-30-02", art: "python", link: "" },
    { name: "PCET: Certified Entry-Level Tester with Python", issuer: "OpenEDG", note: "PCET-30-01", art: "test", link: "" },
    { name: "WDE: Certified Entry-Level Web Developer", issuer: "OpenEDG", note: "WDE-40-01", art: "web", link: "" },
    { name: "JSE: Certified Entry-Level JavaScript Programmer", issuer: "OpenEDG", note: "JSE-40-01", art: "script", link: "" },
    { name: "CCNA: Enterprise Networking, Security, and Automation", issuer: "Cisco", note: "Networking Academy course", art: "network", link: "" }
  ],

  education: [
    { name: "Bachelor’s degree, Software System Development", school: "Tunku Abdul Rahman University of Management and Technology", year: "June 2022 to June 2024" },
    { name: "Diploma, Information Technology", school: "Tunku Abdul Rahman University of Management and Technology", year: "March 2020 to May 2022" }
  ],

  phone: "+60 12-690 1145",
  email: "carlosyeoh@gmail.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/yeoh-jia-lok-820069266/" }
  ]
};
