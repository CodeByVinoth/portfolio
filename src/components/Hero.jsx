import {
  ArrowUpRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import { FaReact, FaPython, FaJava } from "react-icons/fa";
import { SiDjango, SiSpringboot, SiJavascript, SiMysql } from "react-icons/si";

function Portrait() {
  return (
    <div className="portrait">
      <div className="disc">
        <img src="/profile.png" alt="Vinothkanna JR" />
      </div>
      <svg
        className="orbit"
        viewBox="0 0 500 500"
        fill="none"
        aria-hidden="true"
      >
        <ellipse
          cx="250"
          cy="250"
          rx="235"
          ry="235"
          stroke="currentColor"
          strokeDasharray="3 7"
        />
        <path
          d="M40 243 C-104 440 325 426 473 243 Q526 169 447 152"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="117" cy="384" r="8" fill="currentColor" />
        <path
          d="M135 6 Q135 47 175 49 Q135 51 135 92 Q133 51 94 49 Q133 47 135 6"
          fill="currentColor"
        />
      </svg>
      <Code2 className="sticker code" aria-hidden="true" />
      <Terminal className="sticker terminal" aria-hidden="true" />
      <svg className="burst" viewBox="-50 -50 100 100" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <rect
            key={i}
            x="-6"
            y="-50"
            width="12"
            height="100"
            transform={"rotate(" + i * 30 + ")"}
          />
        ))}
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home">
      <div className="frame intro">
        <div className="copy">
          <div className="availability">
            <i /> Open to Onsite <b>·</b> Open to Hybrid <b>·</b> Open to Remote
          </div>
          <h1>
            VINOTHKANNA<span>.</span>
          </h1>
          <p className="role">
            Full Stack Developer <span>|</span> Python &amp; Java Enthusiast
          </p>
          <p className="pitch">
            Ready to contribute to your next project with clean code and
            innovative solutions.
          </p>
          <div className="actions">
            <a className="pill purple" href="#projects">
              View My Work <ArrowUpRight size={20} />
            </a>
            <a className="pill" href="/Vinothkanna_J_R_CV.pdf" download>
              Download Resume <Download size={17} />
            </a>
          </div>
          <div className="socials">
            <a
              aria-label="GitHub Profile"
              href="https://github.com/CodeByVinoth"
            >
              <Github />
            </a>
            <a
              aria-label="LinkedIn Profile"
              href="https://linkedin.com/in/vinothkanna-jr"
            >
              <Linkedin />
            </a>
            <a aria-label="Email" href="mailto:vinothkanna122004@gmail.com">
              <Mail />
            </a>
            <span>
              <MapPin size={16} /> Namakkal, Tamil Nadu
            </span>
          </div>
        </div>
        <Portrait />
      </div>
      <div className="ribbon">
        <div className="frame tools">
          {Object.entries({
            Python: FaPython,
            Java: FaJava,
            React: FaReact,
            JavaScript: SiJavascript,
            Django: SiDjango,
            "Spring Boot": SiSpringboot,
            MySQL: SiMysql,
          }).map(([name, Icon]) => (
            <span key={name}>
              <Icon />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
