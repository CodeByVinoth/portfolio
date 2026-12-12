import { Briefcase, GraduationCap } from "lucide-react";
import Heading from "./Heading";

export default function About() {
  return (
    <section id="about" className="chapter">
      <div className="frame bio">
        <figure data-reveal>
          <div className="portrait">
            <img
              src="/profile.png"
              alt="Vinothkanna JR"
              width="1254"
              height="1254"
              loading="lazy"
            />
          </div>
          <figcaption>
            <strong>Vinothkanna JR</strong>
            <span className="mono">
              Open to Onsite · Open to Hybrid · Open to Remote
            </span>
          </figcaption>
        </figure>
        <div>
          <Heading number="01">About Me</Heading>
          <div className="story" data-reveal>
            <p>
              Passionate Computer Science and Engineering graduate with
              expertise in modern web technologies. Currently working as a
              Software Developer Intern at Wattstrons, gaining real-time
              experience in web development, UI design, and backend integration.
            </p>
            <p>
              Skilled in building functional, user-friendly applications and
              solving real-world problems through clean code and teamwork. I
              believe in continuous learning and staying updated with the latest
              technology trends.
            </p>
            <div className="tags">
              {["Python", "Java", "Django", "React", "Figma"].map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
          <div className="facts" data-reveal>
            <div>
              <h3 className="mono">
                <Briefcase />
                Current Role
              </h3>
              <strong>Software Developer Intern</strong>
              <p>Wattstrons</p>
              <p>Aug 2025 - Present</p>
            </div>
            <div>
              <h3 className="mono">
                <GraduationCap />
                Education
              </h3>
              <strong>Bachelor of Computer Science and Engineering</strong>
              <p>Kongunadu College of Engineering and Technology</p>
              <p>2021 – 2025 · CGPA: 7.9</p>
            </div>
          </div>
          <div className="figures" data-reveal>
            <p>
              <b>5+</b>Projects
            </p>
            <p>
              <b>3+</b>Technologies
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
