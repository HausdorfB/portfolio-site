export const personalInfo = {
  name: "Brett Hausdorf",
  title: "Software Developer",
  tagline: "Building reliable software solutions with a focus on quality, compliance, and continuous improvement",
  email: "bretthausdorf@gmail.com", // Update with actual email
  linkedin: "https://www.linkedin.com/in/brett-hausdorf-86a41b173/",
  github: "", // Add GitHub URL if available
  location: "Oshawa, Ontario, Canada"
};

export const aboutContent = {
  bio: `Software Developer with a strong foundation in software engineering and systems architecture.
  I specialize in developing robust internal systems, automated deployment solutions, and real-time monitoring platforms.

  My work at Aptum Technologies has given me extensive experience in high-availability, critical infrastructure environments where reliability and compliance are paramount.

  I hold a Bachelor of Engineering in Software from Ontario Tech University, where my capstone project on COVID-19 risk detection was recognized by IEEE and received the Most Influential Project Award.`,
  highlights: [
    "Published IEEE research on real-time data analysis",
    "Experience in critical infrastructure data centers",
    "Focus on automation and monitoring systems",
    "Strong background in regulatory compliance"
  ]
};

export const skills = {
  languages: [
    { name: "Java", level: 90 },
    { name: "Python", level: 85 },
    { name: "JavaScript", level: 85 },
    { name: "C++", level: 80 },
    { name: "C", level: 75 },
    { name: "HTML/CSS", level: 85 },
    { name: "VBA", level: 70 },
    { name: "MATLAB", level: 75 }
  ],
  frameworks: [
    { name: "React", level: 80 },
    { name: "Node.js", level: 80 },
    { name: "Git", level: 90 },
    { name: "Linux", level: 85 }
  ],
  cloud: [
    { name: "AWS (EC2, S3)", level: 80 },
    { name: "Microsoft Azure", level: 75 },
    { name: "MySQL", level: 80 }
  ],
  methodologies: [
    "Agile Development",
    "UML Design",
    "SDLC",
    "Quality Assurance",
    "Regulatory Compliance"
  ]
};

export const projects = [
  {
    id: 1,
    title: "COVID-19 Risk Detection System",
    subtitle: "Capstone Project - IEEE Published",
    description: "Developed a mobile application using Google location services/APIs to analyze human interactions, processing data in real-time with a dynamic algorithm for user-friendly results. The project was published as an academic journal and presented to IEEE.",
    tags: ["Mobile Development", "Google APIs", "Real-time Processing", "Data Analysis"],
    achievement: "Most Influential Project Award",
    link: null
  },
  {
    id: 2,
    title: "Cloud Development & Serverless Computing",
    subtitle: "AWS Cloud Application",
    description: "Created a Linux cloud-based application on AWS, integrating a SQL database and deploying a PaaS application using the MERN stack for enhanced user data management.",
    tags: ["AWS", "Linux", "MERN Stack", "SQL", "PaaS"],
    achievement: null,
    link: null
  },
  {
    id: 3,
    title: "Machine Learning Compatibility Program",
    subtitle: "MATLAB Application",
    description: "Designed a MATLAB program to evaluate human relationship compatibility, delivering meaningful coefficients and 3D models for variable relationships.",
    tags: ["MATLAB", "Machine Learning", "3D Modeling", "Data Visualization"],
    achievement: null,
    link: null
  },
  {
    id: 4,
    title: "Software Asset Management Evaluation",
    subtitle: "Enterprise Compliance Project",
    description: "Assessed SAM solutions post-Microsoft SPLA audit to enhance compliance and security across diverse systems, collaborating with stakeholders to align capabilities with requirements.",
    tags: ["Compliance", "Security", "Stakeholder Management", "Enterprise Software"],
    achievement: null,
    link: null
  }
];

export const experience = [
  {
    id: 1,
    role: "Software Developer",
    company: "Aptum Technologies",
    period: "February 2023 - Present",
    location: "Ontario, Canada",
    description: "Enhance internal systems to meet operational needs and industry standards while delivering high-quality software solutions.",
    responsibilities: [
      "Lead projects improving monitoring systems, including automated deployment scripts and real-time alerting systems for compliance",
      "Deliver high-quality software solutions and maintain development environments",
      "Collaborate with cross-functional teams to streamline workflows and assess performance metrics",
      "Document processes and ensure compliance with industry standards"
    ]
  },
  {
    id: 2,
    role: "Systems Engineer",
    company: "Aptum Technologies",
    period: "June 2021 - February 2023",
    location: "Ontario, Canada",
    description: "Supported high-level technology planning and managed server migrations while ensuring compliance with operational requirements.",
    responsibilities: [
      "Managed server migrations and ensured compliance with operational requirements",
      "Configured network devices and developed training documentation",
      "Assisted in deploying NAS and SAN systems",
      "Engaged in troubleshooting and quality assurance for server deployment processes"
    ]
  }
];

export const education = {
  degree: "Bachelor of Engineering, Software",
  school: "Ontario Tech University",
  location: "Oshawa, ON",
  graduated: "April 2021"
};

export const navLinks = [
  { name: "About", to: "about" },
  { name: "Skills", to: "skills" },
  { name: "Projects", to: "projects" },
  { name: "Experience", to: "experience" },
  { name: "Contact", to: "contact" }
];
