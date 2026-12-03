/**
 * Central profile configuration.
 * Update your personal details, experience, education, training, and logos here
 * without modifying any UI components.
 *
 * Logo tip: Place logo files in `public/img/` and set e.g. `logo: "/img/polytron.png"`.
 * Leave `logo: ""` to display a clean typographic monogram automatically.
 */
export const profile = {
  name: "Baimm",
  subtitle: "IT Graduate",
  photo: "/img/IMG_20100101_084256.jpg",
  revealPhoto: "/img/EOS 1300D6256 B 34.jpg.jpeg",

  about:
    "Bachelor’s degree in Computer Science with experience in technology fields such as software development, data, and machine learning. Has experience as a lab assistant, software engineer, and participant in a competency development program in machine learning. Interested in applying technology and analysis to support the needs of businesses and organizations.",

  contact: {
    email: "asgarindo9@gmail.com",
    phone: "+6285712449394",
    location: "Kudus, Indonesia",
  },

  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/asgarindoo/" },
    { label: "GitHub", url: "https://github.com/asgarindoo" },
    { label: "Instagram", url: "https://www.instagram.com/asgrdw/" },
  ],

  // Experience entries (add as many as needed)
  experience: [
    {
      company: "Polytron Indonesia",
      logo: "/img/polytron.png",
      url: "https://www.polytron.co.id",
      role: "Manufacturing Automation Engineer Intern",
      period: "Nov 2026 — Present",
      location: "Kudus, Indonesia",
      summary:
        "An Indonesian electronics manufacturer that produces a variety of home electronics and technology products.",
      highlights: [
        "Develop an ICT (In-Circuit Test) data processing and validation system that integrates the BOM (Bill of Materials) and DAT files (.dat) to automate the matching process and identify manufacturing component discrepancies using React and Python (FastAPI).",
      ],
    },
    {
      company: "PT. Stechoq Robotika Indonesia",
      logo: "/img/stechoq.png",
      url: "https://stechoq.com",
      role: "Software Engineer Intern",
      period: "Jun 2024 — Dec 2024",
      location: "Yogyakarta, Indonesia",
      summary:
        "A technology company specializing in robotics, technology development, and skills training programs in the field of technology.",
      highlights: [
        "Involved in the development of a Learning Management System (LMS) to support the implementation of Peladi Makarti’s Junior Web Developer and Full-Stack Web Development training programs.",
        "Developed learning tools and materials based on the SKKNI-based curriculum and the needs of the web industry.",
        "Collaborated with the Education Engineering team to design and develop learning requirements and training support systems.",
        "Developed syllabi, worksheets, assessment sheets, modules, and learning materials for the Junior Web Developer and Full-Stack Web Development training programs.",
      ],
    },
    {
      company: "SINC Laboratory",
      logo: "/img/SINC.png",
      url: "",
      role: "Laboratory Assistant",
      period: "Oct 2023 — Jul 2026",
      location: "Surabaya, Indonesia",
      summary:
        "A laboratory focused on the learning, development, and application of information technology in an academic setting.",
      highlights: [
        "Support the conduct of laboratory experiments and learning activities.",
        "Coordinate with the laboratory team in preparing and conducting laboratory experiments.",
        "Assist instructors in the assessment and evaluation of students’ laboratory work.",
        "Maintain and inspect laboratory inventory and equipment to ensure readiness for laboratory experiments.",
      ],
    },
  ],

  // Education entries (1 real + 2 dummy for stress testing)
  education: [
    {
      institution: "Universitas Negeri Surabaya",
      logo: "/img/UNESA.jpg",
      url: "https://www.unesa.ac.id",
      degree: "Bachelor of Computer Science, 3.86/4.00",
      period: "Jul 2022 — Jul 2026",
      location: "Surabaya, Indonesia",
      highlights: [
        "Participated in various system development projects, both individually and in groups, including projects for the Software Analysis and Design and Software Project Management courses, serving as a developer.",
        "Developed projects based on Machine Learning and the Internet of Things (IoT) as part of learning and applying technology.",
        "Experienced in applying analysis, programming, database management, and problem-solving in various academic projects.",
      ],
    },
  ],

  // Training & Certification entries (1 real + 2 dummy for stress testing)
  training: [
    {
      provider: "Coding Camp powered by DBS Foundation",
      logo: "/img/CC_dbs.jpg",
      url: "https://www.dicoding.com",
      program: "Certificate in Dicoding Indonesia",
      period: "Feb 2025 — Jul 2025",
      location: "Remote",
      highlights: [
        "Completed the Machine Learning Cohort program, which covered Python, SQL, data analysis and visualization, and machine learning model development.",
        "Worked on practical projects to apply data processing techniques and develop machine learning models.",
        "Collaborated with participants from diverse backgrounds throughout the learning process and on project completion.",
      ],
    },
  ],

  // Organization experience (1 real + 1 dummy for stress testing)
  organizations: [
    {
      organization: "Google Developer Student Club ITS",
      logo: "/img/gdsc.jpg",
      url: "https://developers.google.com/community/gdg/",
      role: "Member",
      period: "Oct 2024",
      location: "Surabaya, Indonesia",
      summary:
        "A student community focused on developing technology and programming skills and exploring Google technologies through learning activities and collaboration.",
      highlights: [
        "Learn the basics of UI/UX design, including the principles of interface and user experience design.",
        "Develop skills in using Figma to create app interface designs and prototypes.",
        "Understand the UI/UX design process through learning activities and design exploration.",
      ],
    },
  ],

  // Projects (10 dummy Lorem Ipsum stress-test entries with images, long text & links)
  projects: [
    {
      title: "Lorem Ipsum Enterprise Analytics & Telemetry Dashboard Platform",
      context: "Data & Analytics",
      period: "2026",
      image: "https://picsum.photos/seed/asgrdw-01/800/500",
      summary:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Tailwind CSS"],
      url: "https://github.com/asgrdw",
    },
    {
      title: "Dolor Sit Amet Automated Document Extraction Pipeline",
      context: "Machine Learning",
      period: "2026",
      image: "https://picsum.photos/seed/asgrdw-02/800/500",
      summary:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo nemo enim ipsam voluptatem.",
      stack: ["Python", "PyTorch", "OCR", "Docker", "Redis"],
      url: "https://github.com/asgrdw",
    },
    {
      title: "Consectetur Adipiscing Real-Time Collaborative Workspace",
      context: "Web Application",
      period: "2025",
      image: "https://picsum.photos/seed/asgrdw-03/800/500",
      summary:
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident similique sunt in culpa.",
      stack: ["Next.js", "WebSockets", "Node.js", "Prisma", "Tailwind CSS"],
      url: "https://github.com/asgrdw",
    },
    {
      title: "Tempor Incididunt Predictive Maintenance & Anomaly Engine",
      context: "Machine Learning",
      period: "2025",
      image: "https://picsum.photos/seed/asgrdw-04/800/500",
      summary:
        "Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus temporibus autem quibusdam et aut officiis debitis.",
      stack: ["Python", "Scikit-Learn", "XGBoost", "Pandas", "Grafana"],
      url: "https://github.com/asgrdw",
    },
    {
      title: "Magna Aliqua Minimalist Design System & Component Kit",
      context: "UI/UX Design",
      period: "2025",
      image: "https://picsum.photos/seed/asgrdw-05/800/500",
      summary:
        "Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus omnis voluptas assumenda est.",
      stack: ["Figma", "React", "Framer Motion", "Storybook", "CSS Variables"],
      url: "https://github.com/asgrdw",
    },
    {
      title: "Minim Veniam Distributed Web Scraper & Knowledge Indexer",
      context: "Automation",
      period: "2024",
      image: "https://picsum.photos/seed/asgrdw-06/800/500",
      summary:
        "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis.",
      stack: ["Python", "Playwright", "Celery", "PostgreSQL", "ElasticSearch"],
      url: "https://github.com/asgrdw",
    },
    {
      title: "Quis Nostrud Interactive Geospatial Supply Chain Visualizer",
      context: "Data & Analytics",
      period: "2024",
      image: "https://picsum.photos/seed/asgrdw-07/800/500",
      summary:
        "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem ut enim ad minima veniam.",
      stack: ["React", "D3.js", "Mapbox", "Python", "FastAPI"],
      url: "https://github.com/asgrdw",
    },
    {
      title: "Ullamco Laboris Multi-Tenant SaaS Billing & Webhook Gateway",
      context: "Web Application",
      period: "2024",
      image: "https://picsum.photos/seed/asgrdw-08/800/500",
      summary:
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      stack: ["Go", "PostgreSQL", "React", "Docker", "Stripe API"],
      url: "https://github.com/asgrdw",
    },
    {
      title: "Commodo Consequat Mobile Banking Onboarding Prototype",
      context: "UI/UX Design",
      period: "2023",
      image: "https://picsum.photos/seed/asgrdw-09/800/500",
      summary:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      stack: ["Figma", "Prototyping", "User Research", "Design Tokens"],
      url: "https://github.com/asgrdw",
    },
    {
      title: "Aute Irure Automated CI/CD Release & Changelog Bot",
      context: "Automation",
      period: "2023",
      image: "https://picsum.photos/seed/asgrdw-10/800/500",
      summary:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.",
      stack: ["Node.js", "GitHub Actions", "TypeScript", "REST API"],
      url: "https://github.com/asgrdw",
    },
  ],

  // Skills
  skills: {
    hard: [
      "Data Analysis",
      "Machine Learning",
      "Software Development",
      "UI/UX Design",
      "Javascript",
      "Python",
      "PostgreSQL",
      "MySQL",
      "Tailwind CSS",
      "Git & GitHub",
      "Microsoft Office",
      "Figma",
    ],
    soft: [
      "Teamwork",
      "Adaptability",
      "Project Management",
      "Time Management",
    ],
  },

  // CV PDF configuration
  cv: {
    pdfUrl: "/pdf/ADIA-Resume-EN.pdf",
    fileName: "ADIA-Resume-EN.pdf",
  },

  lastUpdated: "Dec 3, 2026",
};
