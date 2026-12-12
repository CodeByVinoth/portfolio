const projectsData = [
  {
    id: 1,
    title: "MediMate Application",
    category: "Mobile App Development",
    period: "2023",
    status: "Completed",
    type: "Academic",
    description:
      "Developed an Android app to help users manage medications by setting schedules, receiving alerts, and tracking doses.",
    longDescription:
      "Developed an Android app to help users manage medications by setting schedules, receiving alerts, and tracking doses. It also includes appointment notifications for doctor visits. This project enhanced skills in mobile app development and UI design.",
    technologies: ["Flutter", "SQLite", "Firebase"],
    skills: ["Mobile App Development", "UI Design"],
    achievements: [
      "Helped users manage medications by setting schedules, receiving alerts, and tracking doses",
      "Includes appointment notifications for doctor visits",
      "Enhanced skills in mobile app development and UI design",
    ],
    links: {
      github: null,
      demo: null,
      documentation: null,
    },
    color: "#10b981",
  },
  {
    id: 2,
    title: "Student Housing Management System",
    category: "Full Stack Development",
    period: "2024",
    status: "Completed",
    type: "Academic",
    description:
      "Built a web-based system to automate room allocation, maintenance tracking, and secure authentication.",
    longDescription:
      "Built a web-based system to automate room allocation, maintenance tracking, and secure authentication. This project provided hands-on experience in full-stack development and database management.",
    technologies: ["Django", "MySQL"],
    skills: [
      "Django",
      "MySQL",
      "Full-Stack Development",
      "Database Management",
    ],
    achievements: [
      "Automated room allocation, maintenance tracking, and secure authentication",
      "Gained hands-on experience in full-stack development and database management",
    ],
    links: {
      github: null,
      demo: null,
      documentation: null,
    },
    color: "#f59e0b",
  },
  {
    id: 3,
    title: "Smart Leukemia Detection System",
    category: "AI/Machine Learning",
    period: "2025",
    status: "Completed",
    type: "Academic",
    description:
      "Created a deep-learning system to classify blood cell images and predict leukemia stages.",
    longDescription:
      "Created a deep-learning system to classify blood cell images and predict leukemia stages. A Streamlit interface enables real-time predictions. This project strengthened skills in ML model deployment and AI applications.",
    technologies: ["MobileNetV2 CNN", "Streamlit"],
    skills: [
      "MobileNetV2 CNN",
      "Streamlit",
      "ML Model Deployment",
      "AI Applications",
    ],
    achievements: [
      "Classified blood cell images and predicted leukemia stages",
      "Enabled real-time predictions with a Streamlit interface",
      "Strengthened skills in ML model deployment and AI applications",
    ],
    links: {
      github: "https://github.com/CodeByVinoth",
      demo: null,
      documentation: null,
    },
    color: "#8b5cf6",
  },
  {
    id: 4,
    title: "Portfolio Website",
    category: "Frontend Development",
    period: "2025",
    status: "Completed",
    type: "Personal",
    description:
      "Interactive and animated portfolio website built with Django and React-style UI.",
    longDescription:
      "Built a visually appealing and interactive portfolio website showcasing my skills, projects, and resume. Integrated animated text greetings, project showcase with smooth transitions, and a downloadable resume feature.",
    technologies: ["Django", "HTML", "CSS", "JavaScript"],
    skills: ["UI/UX Design", "Django", "Frontend Animation"],
    achievements: [
      "Showcased projects, skills, and resume in a single platform",
      "Implemented animated greetings and interactive sections",
      "Created a professional-looking personal brand presence online",
    ],
    links: {
      github: null,
      demo: null,
      documentation: null,
    },
    color: "#ec4899",
  },
  {
    id: 5,
    title: "Terndra Project",
    category: "Full Stack Development",
    period: "2025",
    status: "In Progress",
    type: "Personal",
    description:
      "A full-stack web application focusing on smooth data flow and secure user authentication.",
    longDescription:
      "Terndra is a full-stack web application built to experiment with advanced authentication, secure APIs, and scalable backend architecture. This project improves experience with MERN stack and Git workflow.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    skills: ["MERN Stack Development", "API Design", "Git & Version Control"],
    achievements: [
      "Implemented secure user authentication using JWT",
      "Practiced Git branching and conflict resolution",
      "Improved knowledge in scalable backend design",
    ],
    links: {
      github: "https://github.com/CodeByVinoth/terndra",
      demo: "https://terndra.vercel.app/",
      documentation: null,
    },
    color: "#14b8a6",
  },
  {
    id: 6,
    title: "Travel Bridge",
    category: "Web Application",
    period: "2026",
    status: "Completed",
    type: "Internship",
    description:
      "A modern travel booking and trip management platform designed for seamless travel experiences.",
    longDescription:
      "Designed and developed Travel Bridge, a responsive travel platform focused on trip planning, booking assistance, and user-friendly navigation. Built using React, Vite, and Tailwind CSS with smooth animations.",
    technologies: ["React", "Vite", "Tailwind CSS"],
    skills: ["React", "Frontend Design", "Responsive UI"],
    achievements: [
      "Developed a responsive travel booking platform",
      "Implemented smooth animations and modern UI design",
      "Optimized website performance and mobile responsiveness",
    ],
    links: {
      github: "https://github.com/CodeByVinoth",
      demo: null,
      documentation: null,
    },
    color: "#06b6d4",
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="frame">
        <h2>Featured Projects</h2>
        <p className="mb-8 text-lg">
          Crafting digital experiences with modern technologies and scalable
          architecture
        </p>
        {projectsData.map((p) => (
          <details key={p.id}>
            <summary>
              <small>0{p.id}</small>
              <strong>{p.title}</strong>
              <span>{p.period}</span>
            </summary>
            <article>
              <b>
                {p.category} · {p.type} · {p.status}
              </b>
              <p>{p.description}</p>
              <div className="tags">
                {p.technologies.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <p>{p.longDescription}</p>
              <ul className="list-disc pl-5">
                {p.achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <p>{p.skills.join(" · ")}</p>
              {Object.entries(p.links).map(
                ([name, url]) =>
                  url && (
                    <a
                      className="pill black mr-2 capitalize"
                      key={name}
                      href={url}
                    >
                      {name} ↗
                    </a>
                  ),
              )}
            </article>
          </details>
        ))}
      </div>
    </section>
  );
}
