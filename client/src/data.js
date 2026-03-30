import signieImg from "./assets/images/signie.webp";
import linklyImg from "./assets/images/linkly.png";
import postmanCert from "./assets/images/postman_cert.jpg";
import rcsCert from "./assets/images/rcs_final.jpg";

export const siteConfig = {
  name: "Kumari Vaishnavi",
  title: "Kumari Vaishnavi - Full Stack Developer",
  description: "Full-stack developer specializing in the MERN stack and building scalable web applications.",
  url: "https://vaishnavijha12.github.io", 
  email: "vaishnavjha0506@gmail.com", 
  phone: "7739954361",
  location: "Phagwara, Punjab",
  profileImage: "/mypic.png",
  resume: "/Vaishnavi_Resume.pdf",
  social: {
    github: "https://github.com/vaishnavijha12",
    linkedin: "https://www.linkedin.com/in/kumarivaishnavi56/", 
    twitter: "https://x.com/vaishnavijha", // No update provided, keeping
  },
};

export const projects = [
  {
    slug: "linkly",
    name: "Linkly – Advanced Link Management & URL Shortener",
    shortName: "Linkly",
    tagline: "A full-stack MERN platform to shorten URLs, generate QR codes, and track analytics.",
    description: "Linkly is a full-featured MERN stack application designed to simplify link management and sharing. It allows users to shorten long URLs, generate QR codes for instant access, and track link performance through usage analytics.",
    type: "SaaS • Full Stack MERN Development",
    year: "2026",
    tools: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT Authenthenticator", "QR Code Generation", "REST API", "Analytics Tracking"],
    image: linklyImg, 
    link: "https://linkly-rouge.vercel.app/",
    liveUrl: "https://linkly-rouge.vercel.app/",
    sourceUrl: "https://github.com/vaishnavijha12/LINKLY",
    featured: true,
    status: "Production Ready",
    role: "Full Stack Developer",
    team: "Solo",
    platform: "Web (MERN Stack)",
    techStack: [
      { label: "Frontend", value: "React.js + Dashboard UI" },
      { label: "Backend", value: "Node.js + Express.js API" },
      { label: "Database", value: "MongoDB (Cloud Atlas)" },
      { label: "Auth", value: "JWT (JSON Web Tokens)" },
      { label: "Features", value: "QR Code Gen + Analytics Tracking" }
    ],
  },
  {
    slug: "placement-tracker",
    name: "Placement Tracker – Smart Career Organizer",
    shortName: "Placement Tracker",
    tagline: "👉 Track. Organize. Get Placed.",
    description: "A smart placement management system to track job/internship applications, organize opportunities, and streamline preparation.",
    type: "Full Stack Web Application • Productivity Tool",
    year: "2025",
    tools: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS", "REST APIs"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop", 
    link: "https://github.com/vaishnavijha12/PlacementTracker",
    liveUrl: "", 
    sourceUrl: "https://github.com/vaishnavijha12/PlacementTracker",
    featured: true,
    status: "Production Ready",
    role: "Full Stack Developer",
    team: "Solo",
    platform: "Web",
    techStack: [
      { label: "Frontend", value: "React.js + Tailwind CSS" },
      { label: "Backend", value: "Node.js + Express.js API" },
      { label: "Database", value: "MongoDB" }
    ],
  },
  {
    slug: "cowork-space",
    name: "Cowork Space – Smart Workspace Finder",
    shortName: "Cowork Space",
    tagline: "👉 Work Anywhere. Connect Everywhere.",
    description: "A modern platform to explore and discover coworking spaces with detailed amenities, pricing, and availability.",
    type: "Web Application • UI/UX",
    year: "2025",
    tools: ["HTML", "CSS", "React.js", "Node.js", "Express.js", "MongoDB"],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop", 
    link: "https://github.com/vaishnavijha12/Cowork-Space",
    liveUrl: "", 
    sourceUrl: "https://github.com/vaishnavijha12/Cowork-Space",
    featured: true,
    status: "Production Ready",
    role: "Full Stack Developer",
    team: "Solo",
    platform: "Web",
    techStack: [
      { label: "Frontend", value: "React.js + HTML/CSS" },
      { label: "Backend", value: "Node.js + Express.js API" },
      { label: "Database", value: "MongoDB" }
    ],
  }
];

export const skills = {
  skillsList: [
    "Java", "C++", "JavaScript", "C", "SQL", "React", "Node.js", "Express", "PHP", 
    "Tailwind CSS", "MongoDB", "MySQL", "Git", "GitHub", "VS Code", "Postman", 
    "API Development", "Data Structures & Algorithms", "Object-Oriented Programming"
  ],
};

export const achievements = [
  {
    title: "Campus Lead & Mentor",
    organization: "Open-Source Connect Global",
    date: "January 2026 - Present",
    details: [
      "Led campus-level outreach and community building, engaging students in global open-source initiatives.",
      "Mentored participants and reviewed 25+ projects, organized learning sessions and contributed to fostering innovation."
    ]
  },
  {
    title: "Super Contributor",
    organization: "Hacktoberfest 2025",
    date: "October 2025",
    details: [
      "Successfully merged 20+ pull requests which were accepted by Hacktoberfest.",
      "Contributed to creating a more vibrant and collaborative open-source ecosystem."
    ]
  }
];

export const certificates = [
  {
    title: "API Testing Path",
    organization: "Postman Academy",
    year: "Feb 2026",
    description: "Certificate of Completion for API Testing Path.",
    image: postmanCert,
    link: "https://verify.skilljar.com/c/pdydjimhosxc"
  },
  {
    title: "Graph Theory Programming Camp",
    organization: "AlgoUniversity",
    year: "2024",
    description: "Successfully conquered 17 advanced graph problems and mastered Graph Theory fundamentals.",
    image: "https://d3uam8jk4sa4y4.cloudfront.net/static/certificates/graph_camp/kumari-vaishnavi.png", 
    link: "https://d3uam8jk4sa4y4.cloudfront.net/static/certificates/graph_camp/kumari-vaishnavi.png"
  },
  {
    title: "Republic of Cyber Sentinels Capture The Flag (RCSCTF24)",
    organization: "Republic of Cyber Sentinels / Encrypt Edge",
    year: "March 2024",
    description: "Certificate of Participation for completing a 24-hour CTF and cybersecurity conference.",
    image: rcsCert,
    link: "#"
  }
];
