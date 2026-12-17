export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationEntry {
  schoolName: string;
  subHeader: string;
  duration: string;
}

export interface ExperienceEntry {
  role: string;
  company: string;
  duration: string;
  summary?: string;
  bannerColor: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badge: string;
  credentialId?: string;
  summary?: string;
  imageUrl: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  badge?: string;
  category: "Full-Stack" | "Web App" | "Platform & Mobile" | "Python & C++";
  description: string;
  techStack: string[];
  liveUrl?: string;
  liveLabel?: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const portfolioData = {
  greeting: {
    username: "Zain ul Abideen",
    roleTitle: "Full Stack Web Developer",
    title: "Hi all, I'm Zain ul Abideen",
    subTitle:
      "Final year Software Engineering student at Superior University with strong problem-solving skills and hands-on experience building responsive web applications with React.js, Next.js, and Tailwind CSS, backed by Python data analysis and a goal to build AI-integrated full stack systems.",
    avatarUrl: `${basePath}/zain-profile.jpg`,
  },

  contactInfo: {
    phone: "+92 322 9138384",
    phoneHref: "tel:+923229138384",
    email: "zainulabideen.offcl@gmail.com",
    emailHref: "mailto:zainulabideen.offcl@gmail.com",
    github: "https://github.com/zain-ul-abideen04",
    githubLabel: "github.com/zain-ul-abideen04",
  },

  heroKpis: [
    { label: "Role", value: "Full Stack Dev" },
    { label: "Degree", value: "BSSE (Final Year)" },
    { label: "Current", value: "KICS, UET" },
    { label: "Award", value: "Tech Fest Winner" },
  ],

  skillsSection: {
    title: "What I do",
    subTitle: "Skills & Competencies",
    groups: [
      {
        category: "Web & Frontend",
        items: ["React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
      },
      {
        category: "Languages",
        items: ["Python", "JavaScript (ES6+)", "C++"],
      },
      {
        category: "Backend & Databases",
        items: ["Express", "MongoDB", "SQL", "Database Management"],
      },
      {
        category: "Python & Foundations",
        items: ["pandas", "NumPy", "Matplotlib", "Data Structures & Algorithms"],
      },
      {
        category: "Tools",
        items: ["Git & GitHub", "Jira", "Postman"],
      },
    ] as SkillGroup[],
    bulletPoints: [
      "Build responsive, user-friendly web applications using React.js, Next.js, and Tailwind CSS.",
      "Develop full-stack features with Express, MongoDB, SQL, authentication, and admin dashboards.",
      "Apply Python data analysis (NumPy, pandas, Matplotlib) and work toward AI-integrated systems.",
    ],
  },

  education: [
    {
      schoolName: "Superior University, Lahore",
      subHeader: "BS Software Engineering (Final Year · In Progress)",
      duration: "Expected Graduation: 2027",
    },
    {
      schoolName: "GCMS, Mansehra",
      subHeader: "Intermediate (Computer Science) with Diploma in Information Technology (DIT)",
      duration: "Completed",
    },
    {
      schoolName: "Pakistan Public School, Mansehra",
      subHeader: "Matriculation (Science)",
      duration: "Completed",
    },
  ] as EducationEntry[],

  experience: [
    {
      role: "Full Stack Intern",
      company: "KICS, UET",
      duration: "Current",
      bannerColor: "linear-gradient(135deg, #175c78, #257ea1)",
    },
    {
      role: "Web & Full Stack Intern",
      company: "Invisica Tech",
      duration: "Sep 2026 – Oct 2026 (2 months)",
      summary: "Tested an OCW project and created modern UI designs using Lovable.",
      bannerColor: "linear-gradient(135deg, #d96b00, #ff9500)",
    },
  ] as ExperienceEntry[],

  certifications: [
    {
      id: "ai-ml-bootcamp",
      title: "Artificial Intelligence & Machine Learning BootCamp",
      issuer: "Superior University Gold Campus, Lahore",
      date: "1 Feb – 5 Mar 2025",
      badge: "BootCamp",
      summary:
        "Certificate of Participation awarded for successfully completing the Artificial Intelligence & Machine Learning BootCamp held at Superior University Gold Campus, Lahore.",
      imageUrl: `${basePath}/certificates/cert-ai-ml-bootcamp.jpg`,
    },
    {
      id: "programming-guru-3",
      title: "Superior Programming Guru 3.0",
      issuer: "Faculty of CSIT & Superior IEEE Society-CS Chapter",
      date: "Superior University",
      badge: "Competition",
      summary:
        "Certificate of Achievement for participating in the Intra-University Programming Competition Superior Programming Guru 3.0, organized by the Faculty of CSIT and Superior IEEE Society-CS Chapter.",
      imageUrl: `${basePath}/certificates/cert-programming-guru.jpg`,
    },
    {
      id: "sql-sololearn",
      title: "Introduction to SQL",
      issuer: "Sololearn",
      date: "07 April 2025",
      badge: "Course Certificate",
      credentialId: "CC-V81PGIP7",
      summary:
        "Course Certificate issued by Sololearn for demonstrating theoretical and practical understanding of SQL queries and relational database fundamentals.",
      imageUrl: `${basePath}/certificates/cert-sql-sololearn.jpg`,
    },
    {
      id: "sql-appreciation",
      title: "Introduction to SQL — Certificate of Appreciation",
      issuer: "Superior University × Sololearn",
      date: "May 2025",
      badge: "Appreciation",
      summary:
        "Certificate of Appreciation awarded at Superior University in May 2025 for demonstrating theoretical and practical understanding of Introduction to SQL.",
      imageUrl: `${basePath}/certificates/cert-sql-appreciation.jpg`,
    },
    {
      id: "maker-festival-2023",
      title: "Tech Fest Competition — Superior Maker Festival",
      issuer: "Superior University, Lahore",
      date: "15 February 2023",
      badge: "Judge · Appreciation",
      summary:
        "Certificate of Appreciation awarded at Superior University, Lahore for serving as Judge of the Tech Fest Competition during the Superior Maker Festival (Sustainable Solutions).",
      imageUrl: `${basePath}/certificates/cert-maker-festival.jpg`,
    },
  ] as CertificationEntry[],

  projects: [
    {
      id: "routemate",
      title: "RouteMate",
      badge: "Final Year Project",
      category: "Platform & Mobile",
      description:
        "A platform connecting freight brokers, truck drivers, and traders in Pakistan, designed with an offline-friendly Urdu Android app, driver ranking, and breakdown alerts.",
      techStack: ["Android App", "Offline-Friendly", "Urdu UX"],
    },
    {
      id: "pixmate",
      title: "Pixmate",
      badge: "Full-Stack App",
      category: "Full-Stack",
      description:
        "A photo collage maker website built with Next.js and Tailwind CSS, backed by Express and MongoDB with Google login, reCAPTCHA, and a template-based admin dashboard.",
      techStack: ["Next.js", "Tailwind CSS", "Express", "MongoDB", "Google Login", "reCAPTCHA"],
    },
    {
      id: "billing-inventory-pos",
      title: "Billing & Inventory System (Bakery & General Store)",
      badge: "Client Project",
      category: "Full-Stack",
      description:
        "Developed a digital stock, billing, expense, and reporting system for a bakery and general store client, replacing manual register records with a Next.js web workflow.",
      techStack: ["Next.js", "Stock & Billing", "Expense Reporting"],
    },
    {
      id: "smm-services-platform",
      title: "SMM Services Platform",
      badge: "Live Deployment",
      category: "Web App",
      description:
        "Built and deployed a full web platform featuring user accounts, order management, and an admin panel.",
      techStack: ["Web Platform", "User Accounts", "Order Management", "Admin Panel"],
      liveUrl: "https://boostpk.site",
      liveLabel: "boostpk.site",
    },
    {
      id: "uk-earning-guide",
      title: "UK Earning Guide Website",
      badge: "Live Deployment",
      category: "Web App",
      description:
        "Designed, developed, and deployed a clean, responsive content website for readers.",
      techStack: ["Responsive Web", "UI Design", "Deployment"],
      liveUrl: "https://ukfriendshipguide.uk.co",
      liveLabel: "ukfriendshipguide.uk.co",
    },
    {
      id: "lead-finder-tool",
      title: "Lead Finder Tool",
      badge: "In Progress",
      category: "Python & C++",
      description:
        "A Python and Streamlit tool that uses Google Places to discover and organize businesses for outreach.",
      techStack: ["Python", "Streamlit", "Google Places"],
    },
    {
      id: "online-book-shop",
      title: "Online Book Shop Website",
      badge: "Semester Project",
      category: "Web App",
      description:
        "Developed an online book shop website featuring structured product listings and a responsive layout.",
      techStack: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    },
    {
      id: "face-detection-cpp",
      title: "Face Detection System (C++)",
      badge: "Computer Vision",
      category: "Python & C++",
      description:
        "Developed a face detection system in C++ using OpenCV to detect faces in images.",
      techStack: ["C++", "OpenCV", "Image Processing"],
    },
  ] as ProjectEntry[],

  contact: {
    title: "Get In Touch",
    subtitle:
      "Full Stack Web Developer & Final Year BS Software Engineering student at Superior University. Open to full-stack web development and AI integration opportunities.",
  },
};
