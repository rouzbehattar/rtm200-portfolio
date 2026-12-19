export const profile = {
  name: "Rouzbeh Attar Madraki",
  username: "Software Engineer",
  avatar: "https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=Adrian",
  bio: "Software Engineer | Full-Stack Web Development Specialist.",
  location: "Istanbul, Turkey",
  links: {
    linkedin: "https://www.linkedin.com/in/rouzbeh-attar-madraki/",
    github: "https://github.com/rouzbehattar",
    medium: "https://medium.com/@rouzbehattar",
    cv: "/cv.pdf",
  },
};

export const skills = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "React Native", category: "Frontend" },
 
  { name: "Laravel", category: "Backend" },
  { name: "Django", category: "Backend" },
 
  { name: "Docker", category: "DevOps" },
 
  { name: "Redis", category: "Database" },
  { name: "SQL", category: "Database" },
  { name: "MySQL", category: "Database" },
 
  { name: "JavaScript", category: "Language" },
  { name: "TypeScript", category: "Language" },
  { name: "Python", category: "Language" },
  { name: "PHP", category: "Language" },
  { name: "HTML & CSS", category: "Language" },
 
  { name: "API Development", category: "System Design" },
  { name: "Database Design", category: "System Design" },

  { name: "Web Security", category: "Security" },
  { name: "Penetration Testing", category: "Security" },
  { name: "API Security", category: "Security" },
];

export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  thumbnail: string;
  tags: string[];
  github: string;
  demo: string;
  pinned: boolean;
  likes: number;
  views: number;
  color: string;
}

export const projects: Project[] = [
  
  {
    id: "0",
    title: "NetWire",
    description: "Online multiplayer word scramble game built with Next.js and supabase.",
    fullDescription:
      "NetWire is an online multiplayer word scramble game built using Next.js and Supabase. Players can create or join game rooms, compete to unscramble words, and track their scores in real-time.",
    thumbnail: "projects/netwire.png",
    tags: ["Nextjs", "TypeScript", "Tailwind", "Supabase", "Game"],
    github: "#",
    demo: "https://netwire.vercel.app/",
    pinned: true,
    likes: 1142,
    views: 6100,
    color: "#C73232",
  },
  {
    id: "1",
    title: "LinkedIn UI",
    description: "The clone of LinkedIn's Homepage theme built with Nextjs and Tailwind CSS.",
    fullDescription:
      "This project is a clone of LinkedIn's homepage theme, built using Next.js and Tailwind CSS. It has a responsive design that is closely similar to the original LinkedIn Theme. The project represents the ability to recreate complex interfaces using modern web technologies.",
    thumbnail: "projects/linkedin.png",
    tags: ["Nextjs", "TypeScript", "Tailwind", "Clone"],
    github: "https://github.com/rouzbehattar/linkedin",
    demo: "https://linkedin-eta-six.vercel.app/",
    pinned: true,
    likes: 342,
    views: 5800,
    color: "#C7C7C7",
  },
  {
    id: "2",
    title: "Task Manager",
    description: "A modern and minimal task manager web/mobile application built with Next.js and React Native.",
    fullDescription:
      "This task manager has a web app and a mobile app that uses sqlite database and you can sync your data via internal network from web to phone app",
    thumbnail: "projects/taskmanager.png",
    tags: ["Nextjs", "React Native", "Tailwind", "sqlite", "Mobile App"],
    github: "https://github.com/rouzbehattar/task_manager",
    demo: "#",
    pinned: true,
    likes: 512,
    views: 2100,
    color: "#C7C7C7",
  },
  {
    id: "3",
    title: "MoviFy",
    description: "Movie discovery app with TMDB Api.",
    fullDescription:
      "You can browse and search movies, the details are getting fetched from realtime TMDB api.",
    thumbnail: "projects/Movify.png",
    tags: ["HTML/CSS", "JavaScript", "Api"],
    github: "https://github.com/rouzbehattar/movify",
    demo: "https://rouzbehattar.github.io/movify/",
    pinned: true,
    likes: 218,
    views: 4200,
    color: "#C73232",
  },
  {
    id: "4",
    title: "Pokemon Restful API",
    description: "its a small Restful Api system with php and mysql",
    fullDescription:
      "This is a backend project designed for storing pokemon data in our database and providing them for users.",
    thumbnail: "",
    tags: ["PHP", "Mysql", "Javascript", "Restful Api"],
    github: "https://github.com/rouzbehattar/api_design",
    demo: "#",
    pinned: true,
    likes: 189,
    views: 3100,
    color: "#10b981",
  },
  {
    id: "5",
    title: "Valorant Clone",
    description: "A Clone of Valorant's homepage theme.",
    fullDescription:
      "This project is a clone of Valorant's homepage theme, built using HTML/CSS and Javascript. It has a responsive design that is closely similar to the original Valorant Theme.",
    thumbnail: "projects/valorant.png",
    tags: ["HTML/CSS", "Javascript", "Clone"],
    github: "https://github.com/rouzbehattar/valorant-website-clone",
    demo: "https://rouzbehattar.github.io/valorant-website-clone/",
    pinned: false,
    likes: 156,
    views: 2700,
    color: "#f59e0b",
  },
  {
    id: "6",
    title: "Uber Clone",
    description: "A Clone of Uber's homepage theme.",
    fullDescription:
      "This project is a clone of Uber's homepage theme, built using HTML/CSS and Javascript. It has a responsive design that is closely similar to the original Uber Theme.",
    thumbnail: "projects/uber.png",
    tags: ["HTML/CSS", "Javascript", "Clone"],
    github: "https://github.com/rouzbehattar/uber-clone",
    demo: "https://rouzbehattar.github.io/uber-clone/",
    pinned: false,
    likes: 134,
    views: 2200,
    color: "#C7C7C7",
  },
  {
    id: "7",
    title: "Spotify Clone",
    description: "A Clone of Spotify's homepage theme.",
    fullDescription:
      "This project is a clone of Spotify's homepage theme, built using HTML/CSS and Javascript. It has a responsive design that is closely similar to the original Spotify Theme.",
    thumbnail: "projects/spotify.png",
    tags: ["HTML/CSS", "Javascript", "Clone"],
    github: "https://github.com/rouzbehattar/spotify-clone",
    demo: "https://rouzbehattar.github.io/spotify-clone/",
    pinned: false,
    likes: 201,
    views: 3900,
    color: "#10b981",
  },
];

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  color: string;
  logo: string;
}

export const certificates: Certificate[] = [
  {
    id: "1",
    title: "Responsive Web Design",
    issuer: "FreeCodeCamp",
    date: "May 2023",
    credentialUrl: "https://www.freecodecamp.org/certification/rtm200/responsive-web-design",
    color: "#FF9900",
    logo: "FCC",
  },
  {
    id: "2",
    title: "Python",
    issuer: "kaggle",
    date: "May 2023",
    credentialUrl: "https://www.kaggle.com/learn/certification/rouzbehattar/python",
    color: "#0866FF",
    logo: "kaggle",
  },
  {
    id: "3",
    title: "Javascript Algorithms And Data Structures v8",
    issuer: "FreeCodeCamp",
    date: "Jan 2025",
    credentialUrl: "https://www.freecodecamp.org/certification/rtm200/javascript-algorithms-and-data-structures-v8",
    color: "#4285F4",
    logo: "FCC",
  },
  {
    id: "4",
    title: "Intro to Sql",
    issuer: "kaggle",
    date: "Jan 2025",
    credentialUrl: "https://www.kaggle.com/learn/certification/rouzbehattar2/intro-to-sql",
    color: "#FB08FF",
    logo: "kaggle",
  },
  {
    id: "5",
    title: "Advanced Sql",
    issuer: "kaggle",
    date: "Jan 2025",
    credentialUrl: "https://www.kaggle.com/learn/certification/rouzbehattar2/advanced-sql",
    color: "#326CE5",
    logo: "kaggle",
  },
  {
    id: "6",
    title: "Web Apps with Firebase",
    issuer: "Google Developer Program",
    date: "Jan 2025",
    credentialUrl: "https://developers.google.com/profile/badges/playlists/firebase/web-apps-with-firebase",
    color: "#FF6F00",
    logo: "GDP",
  },
];
export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  skills: string[];
  color: string;
}

export const experiences: Experience[] = [
  {
    id: "1",
    role: "Frontend Development Journey",
    company: "Education",
    location: "",
    period: "2020 - 2021",
    description: [
      "Began my journey in web development.",
      "Started learning HTML and CSS, building small projects such as personal websites and landing pages."
    ],
    skills: ["HTML", "CSS"],
    color: "#10b981",
  },
  {
    id: "2",
    role: "Junior Developer",
    company: "Education",
    location: "",
    period: "2021 - 2022",
    description: [
      "Dove deeper into web technologies.",
      "Learned JavaScript, PHP, while developing small websites and applications.",
      "Created dynamic functions, including form validation, responsive menu and contents and simple CRUD systems."
    ],
    skills: ["JavaScript", "PHP", "React", "CRUD"],
    color: "#3b82f6",
  },
  {
    id: "3",
    role: "High School Intern",
    company: "Internship",
    location: "Turkey",
    period: "Sep 2021 - Jun 2022",
    description: [
      "Completed a 9-month internship during high school focused on WordPress websites.",
      "Customized WordPress websites using themes and plugins.",
      "Learned content management, e-commerce management and website deployment."
    ],
    skills: ["WordPress", "HTML", "CSS", "Web Design"],
    color: "#14b8a6",
  },
  {
    id: "4",
    role: "Freelance Web Developer",
    company: "Freelance",
    location: "Istanbul, Turkey · Hybrid",
    period: "2022 - PRESENT",
    description: [
      "Built real-world and cloned websites.",
      "Developed freelance projects and cloned popular websites to gain real-world experience in UI/UX mostly for frontend skills."
    ],
    skills: ["PHP", "MySQL", "Web Development", "UI/UX", "Responsive Design"],
    color: "#f59e0b",
  },
  {
    id: "5",
    role: "Web Security Journey",
    company: "Eucation",
    location: "Remote",
    period: "2022 - 2023",
    description: [
      "Explored web security and ethical hacking.",
      "Gained knowledge in web security and penetration testing through PortSwigger Academy and CTF games such as Picoctf and HacktheBox.",
      "Learned OWASP Top 10 vulnerabilities, including XSS, SQL Injection, and CSRF.",
      "Tested my skills in real-world scenarios."
    ],
    skills: ["Web Security", "Penetration Testing", "OWASP Top 10", "XSS", "SQL Injection", "CSRF"],
    color: "#0ea5e9",
  },
  {
    id: "6",
    role: "Backend Developer / Database Designer",
    company: "Poofo",
    location: "Canada · Remote",
    period: "2023 - 2024",
    description: [
      "Designed and implemented database schemas for efficient data management using MySQL and pure PHP.",
      "Developed backend logic and server-side functions to support web applications.",
      "Maintained clean, modular, and maintainable code following MVC and OOP principles."
    ],
    skills: ["PHP", "MySQL", "Backend Development", "OOP", "MVC", "Database Design"],
    color: "#ef4444",
  },
  {
    id: "7",
    role: "Backend Intern (API & Integration Developer)",
    company: "Internship",
    location: "Remote",
    period: "Jun 2024 - Aug 2024",
    description: [
      "Completed a 3-month summer internship focused on backend development.",
      "Worked on third-party integrations including Instagram and Facebook APIs.",
    ],
    skills: ["PHP", "API Integration", "Instagram API", "Facebook API"],
    color: "#6366f1",
  },
  {
    id: "8",
    role: "Full-Stack Web & Mobile Developer",
    company: "Webookcare",
    location: "Vancouver, British Columbia, Canada · Remote",
    period: "Sep 2025 - Present",
    description: [
      "Developed RESTful APIs using Laravel to support web and mobile applications.",
      "Designed MySQL database schemas, indexes, and user workflows for optimal performance and usability.",
      "Built React Native mobile app interfaces, integrating with backend APIs for seamless user experience.",
      "Implemented full-stack solutions covering backend, frontend, and database, following OOP principles and best practices.",
      "Collaborated with team members to improve feature workflows and optimize database queries."
    ],
    skills: ["Laravel", "React Native", "Next.js", "MySQL", "RESTful API", "Full-Stack Development", "Google Cloud"],
    color: "#8b5cf6",
  },
  {
    id: "9",
    role: "Web Development Intern",
    company: "Ceviz Bilişim Anonim Şirketi",
    location: "Istanbul, Türkiye · Remote",
    period: "Feb 2026 - Present",
    description: [
      "Gained hands-on experience in web development projects during internship.",
    ],
    skills: ["Internship Experience"],
    color: "#22c55e",
  }
];

export interface Article {
  id: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  tags: string[];
  mediumUrl: string;
  color: string;
  language: string;
}

export const articles: Article[] = [
  {
    id: "1",
    title: "Modern Authentication Tasarımı | Multi-Method Login",
    description: "Modern bir kullanıcı giriş sistemi.",
    date: "Mar 2026",
    readTime: "3 min read",
    tags: ["Software Architecture", "System Design", "Database Design"],
    mediumUrl: "https://medium.com/@rouzbehattar/modern-authentication-tasar%C4%B1m%C4%B1-multi-method-login-32ee81b9da5c",
    color: "#3b82f6",
    language: "tr",
  },
  {
    id: "2",
    title: "How I Built an End-to-End Encrypted Live Chat System in PHP",
    description: "I developed a secure, mini chat system, designed to ensure complete privacy for users. The system implements end-to-end encryption (E2EE), meaning that all messages are encrypted on the sender’s device and can only be decrypted by the intended receiver.",
    date: "Apr 2026",
    readTime: "3 min read",
    tags: ["System Design", "Database Security", "Security"],
    mediumUrl: "https://medium.com/@rouzbehattar/how-i-built-an-end-to-end-encrypted-live-chat-system-in-php-3df6c86d899e",
    color: "#E63BF6",
    language: "eng",
  },
  {
    id: "3",
    title: "Preventing Overselling: Simple Database Concurrency in Laravel",
    description: "simple way to handle database concurrency",
    date: "Nov 2026",
    readTime: "2 min read",
    tags: ["System Security", "Database", "Laravel", "Backend"],
    mediumUrl: "https://medium.com/@rouzbehattar/preventing-overselling-simple-database-concurrency-in-laravel-32fc4983dfbb?postPublishedType=initial",
    color: "#48D941",
    language: "eng",
  },
  {
    id: "4",
    title: "Building a Next.js Application With an External REST API",
    description: "We know that Next.js can handle both frontend and backend, but you might prefer using a separate backend for your application and Next.js for your frontend.",
    date: "Dec 2026",
    readTime: "5 min read",
    tags: ["Frontend", "NextJs", "Structure"],
    mediumUrl: "https://medium.com/@rouzbehattar/building-a-next-js-application-with-an-external-rest-api-63ed4e9c29fb",
    color: "#3b82f6",
    language: "eng",
  },
];


export interface Learning {
  id: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  tags: string[];
  url: string;
  color: string;
  language: string;
  category: string;
}

// categories:
// fundamentals	DNS, HTTP, TCP/IP, OSI
// networking	Routing, proxies, load balancing
// backend	APIs, authentication, server-side development
// databases	PostgreSQL, Redis, indexing, transactions
// architecture	Design patterns, microservices, distributed systems
// infrastructure	Linux, Docker, CI/CD, deployment
// security	Encryption, TLS, OWASP, authorization
// programming	Algorithms, data structures, language concepts


// difficulty:
// begginer:#22C55E, Intermediate:#3B82F6, Advanced:#F59E0B, Expert: #EF4444
export const learning: Learning[] = [
  {
    id: "1",
    title: "API Design Basics: REST, GraphQL, gRPC, and the Hard Parts",
    description: "Resource modeling, GraphQL's N+1 problem, gRPC streaming, versioning strategies, idempotency keys, and cursor pagination done right.",
    date: "Nov 2026",
    readTime: "25 min read",
    tags: ["System Desing", "Api", "Rest", "gRPC", "Graphql"],
    url: "https://hld.handbook.academy/curriculum/prerequisites/api-design-basics/",
    color: "#22C55E",
    language: "eng",
    category: "Backend"
  },
  {
    id: "2",
    title: "SQL injection",
    description: "introduces SQL injection, detect and exploit SQLi to uncover hidden data and manipulate application behavior, as well as essential techniques to secure applications against SQLi attacks.",
    date: "Nov 2026",
    readTime: "180 min read",
    tags: ["Web Security", "Database", "SQL", "Pentesting", "Portswigger", "Labs"],
    url: "https://portswigger.net/web-security/learning-paths/sql-injection",
    color: "#3B82F6",
    language: "eng",
    category: "Security"
  },
  {
    id: "3",
    title: "DNS",
    description: "Understanding basics of DNS, record types, caching, and how domain names map to IP addresses.",
    date: "Dec 2026",
    readTime: "5 min read",
    tags: ["Networking", "Backend", "Foundations"],
    url: "https://be-handbook.vercel.app/docs/foundations/dns",
    color: "#22C55E",
    language: "eng",
    category: "Fundamentals"
  },
  {
    id: "4",
    title: "Cross-origin resource sharing (CORS)",
    description: "This learning path provides an in-depth understanding of CORS, including common examples of CORS-based attacks and how to protect against these attacks.",
    date: "Dec 2026",
    readTime: "35 min read",
    tags: ["Web Security", "Browser Security", "HTTP", "Cross-Origin", "Pentesting", "PortSwigger", "Labs"],
    url: "https://portswigger.net/web-security/learning-paths/cors/cors-what-is-cors-cross-origin-resource-sharing/cors/what-is-cors-cross-origin-resource-sharing",
    color: "#3B82F6",
    language: "eng",
    category: "Security"
  },
  {
    id: "5",
    title: "Introduction to the design and analysis of algorithms",
    description: "A book i studied during my university semester, covering algorithm design, analysis, and the fundamentals of computational complexity.",
    date: "Dec 2026",
    readTime: "1680 min read",
    tags: ["Computer Science", "Algorithms", "Optimization"],
    url: "https://github.com/hoangAnh19/Books/blob/master/[1]%20A.%20Levitin.%20Introduction%20to%20the%20Design%20and%20Analysis%20of%20Algorithms,%20Addison%20Wesley,%203rd%20edition,%202011.pdf",
    color: "#F59E0B",
    language: "eng",
    category: "Fundamentals"
  },
  {
    id: "6",
    title: "Path traversal",
    description: "Learned how path traversal vulnerabilities work, how they can expose files on a server, and how to identify them through PortSwigger labs.",
    date: "Dec 2026",
    readTime: "20 min read",
    tags: ["Web Security", "Browser Security", "Path-Traversal", "Pentesting", "PortSwigger", "Labs"],
    url: "https://portswigger.net/web-security/learning-paths/path-traversal/what-is-path-traversal/file-path-traversal/what-is-path-traversal",
    color: "#22C55E",
    language: "eng",
    category: "Security"
  },
  {
    id: "7",
    title: "JWT vulnerabilities",
    description: "Solved all the labs for JWT in Portswigger and learned basic security of JWT.",
    date: "Dec 2026",
    readTime: "180 min read",
    tags: ["Web Security", "JWT", "Pentesting", "PortSwigger", "Labs"],
    url: "https://portswigger.net/web-security/jwt",
    color: "#3B82F6",
    language: "eng",
    category: "Security"
  },
  {
    id: "7",
    title: "XSS vulnerabilities",
    description: "Learned about XSS and Solved many Lab related to XSS attacks.",
    date: "Dec 2026",
    readTime: "xx min read",
    tags: ["Web Security", "XSS", "Pentesting", "PortSwigger", "Labs"],
    url: "https://portswigger.net/web-security/cross-site-scripting",
    color: "#3B82F6",
    language: "eng",
    category: "Security"
  },
  {
    id: "8",
    title: "Race Condition",
    description: "Learned the basics of race conditions, unexpected behavior on concurrent requests and how to identify these vulnerabilities by PortSwigger labs.",
    date: "Dec 2026",
    readTime: "120 min read",
    tags: ["Web Security", "Race condition", "Pentesting", "PortSwigger", "Labs"],
    url: "https://portswigger.net/web-security/learning-paths/race-conditions/race-conditions-limit-overrun/race-conditions/limit-overrun-race-conditions",
    color: "#3B82F6",
    language: "eng",
    category: "Security"
  },
  {
    id: "9",
    title: "Asynchronous JavaScript",
    description: "Understanding asynchronous JavaScript, promises, async/await and how JavaScript handles it",
    date: "Dec 2026",
    readTime: "30 min read",
    tags: ["JavaScript", "Async Programming", "Async/Await","Concurrency"],
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS",
    color: "#3B82F6",
    language: "eng",
    category: "Programming"
  },
  {
    id: "10",
    title: "API testing",
    description: "Testing API endpoints understanding their vulnerabilities and preventing them using portswigger",
    date: "Dec 2026",
    readTime: "120 min read",
    tags: ["Web Security", "API Security", "Pentesting", "PortSwigger", "Labs"],
    url: "https://portswigger.net/web-security/learning-paths/api-testing/api-testing-api-recon/api-testing/api-recon",
    color: "#3B82F6",
    language: "eng",
    category: "Security"
  },
  {
    id: "11",
    title: "Design a Chat System (WhatsApp / Messenger / Signal)",
    description: "Staff-level design for 1:1 and small-group chat at WhatsApp scale: 500M concurrent connections, message ordering, E2E encryption, and storage model trade-offs.",
    date: "Dec 2026",
    readTime: "100 min read",
    tags: ["System Design", "High-Level Design", "Distributed Systems", "Microservices", "WebSockets", "Scalability", "Database Architecture", "E2EE"],
    url: "https://hld.handbook.academy/curriculum/case-studies/chat-system/",
    color: "#EF4444",
    language: "eng",
    category: "Architecture"
  },
];



export const stats = {
  projects: projects.length,
  skills: skills.length,
  certificates: certificates.length,
  articles: articles.length,
  learning: learning.length
};
