import {
  Award,
  Trophy,
  Users,
  FileText,
  ExternalLink,
  GraduationCap,
  Shield,
} from "lucide-react";
import Heading from "./Heading";

const workExperience = [
  {
    title: "Process Automation Engineer",
    company: "BCS",
    period: "Aug 2025 - Present",
    location: "Chennai",
    responsibilities: [
      "Automating business and operational processes to improve efficiency, accuracy, and turnaround time.",
      "Designing and implementing workflow-based solutions to reduce manual effort across repetitive tasks.",
      "Collaborating with teams to analyze process bottlenecks and identify opportunities for optimization.",
      "Supporting process improvement initiatives through documentation, monitoring, and continuous refinement.",
    ],
  },
  {
    title: "Software Developer Intern",
    company: "Wattstrons",
    period: "Aug 2025 - Mar 2026",
    location: "Remote",
    responsibilities: [
      "Developed interactive UI components and animations using React and Tailwind CSS",
      "Created custom designs to improve user experience and brand appeal",
      "Assisted in backend API integrations for smooth server-client communication",
    ],
  },
];

const achievements = [
  {
    title: "Logical Programming Participant",
    organization: "TECHNOPHILE'24 at PGP College of Engineering",
    icon: Trophy,
  },
  {
    title: "Paper Presentation",
    organization:
      "IoT-Based Smart Agriculture at Gnanamani College of Engineering",
    icon: FileText,
  },
  {
    title: "Hackathon Participant",
    organization: "Department of Computer Science & Engineering",
    icon: Users,
  },
];

const academicPerformance = [
  { level: "Bachelor's CGPA", score: "7.9" },
  { level: "HSLC", score: "81.8%" },
  { level: "SSLC", score: "78.2%" },
];

const certifications = [
  {
    title: "Full Stack Java Development",
    organization: "EXcelR",
    credentialId: "11099/EXCELR/05012026",
    skills: ["Java", "Spring Boot", "React", "MySQL", "REST APIs"],
    link: "#",
    icon: Shield,
  },
  {
    title: "Java Programming",
    organization: "Wipro",
    credentialId: "9z7MzHvmmF",
    skills: ["Core Java", "OOP", "Collections", "Multithreading"],
    link: "https://cert.diceid.com/cid/9z7MzHvmmF",
    icon: FileText,
  },
  {
    title: "Python Programming",
    organization: "Certiport",
    credentialId: "ApQqnS634DUgcKNAgabfEA==",
    skills: ["Python", "Data Structures", "Problem Solving"],
    link: "https://www.certiport.com/portal/Pages/PrintTranscriptInfo.aspx?action=Cert&id=471&cvid=ApQqnS634DUgcKNAgabfEA==",
    icon: Award,
  },
  {
    title: "Django Development",
    organization: "Udemy",
    credentialId: "UC-b2c0ab44-4ff5-4b78-8477-ba9a0227d57a",
    skills: ["Django", "Python Web", "Database Management"],
    link: "https://ude.my/UC-b2c0ab44-4ff5-4b78-8477-ba9a0227d57a",
    icon: GraduationCap,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="chapter">
      <div className="frame">
        <Heading
          number="04"
          caption="My professional journey and notable accomplishments"
        >
          Experience &amp; Achievements
        </Heading>
        <div className="history">
          <div>
            <h3>Professional Experience</h3>
            <div className="timeline">
              {workExperience.map((job) => (
                <article key={job.company} data-reveal>
                  <span className="mono">{job.period}</span>
                  <h4>{job.title}</h4>
                  <p>
                    {job.company} · {job.location}
                  </p>
                  <ul>
                    {job.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
          <div>
            <h3>Achievements</h3>
            {achievements.map(({ title, organization, icon: Icon }) => (
              <div className="honor" key={title} data-reveal>
                <Icon />
                <div>
                  <h4>{title}</h4>
                  <p>{organization}</p>
                </div>
              </div>
            ))}
            <div className="scores" data-reveal>
              <h3>Academic Performance</h3>
              <div className="figures">
                {academicPerformance.map(({ level, score }) => (
                  <p key={level}>
                    <b>{score}</b>
                    {level}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="certs">
          <h3>Professional Certifications</h3>
          <p>
            Verified credentials showcasing my technical expertise and
            professional development
          </p>
          {certifications.map((cert) => (
            <div key={cert.credentialId} className="certificate" data-reveal>
              <cert.icon />
              <div>
                <h4>{cert.title}</h4>
                <p>
                  {cert.organization} ·{" "}
                  <span className="credential">{cert.credentialId}</span>
                </p>
              </div>
              <div className="tags">
                {cert.skills.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
              {cert.link !== "#" && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link"
                >
                  Verify <ExternalLink size={15} />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
