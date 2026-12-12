import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Pause,
  Play,
} from "lucide-react";
import Sculpture from "./sculpture/Sculpture";

function Sparks() {
  return (
    <svg
      className="sparks"
      viewBox="0 0 800 800"
      fill="#ff7228"
      aria-hidden="true"
    >
      {Array.from({ length: 175 }, (_, i) => {
        const a = i * 2.4,
          r = 220 + 168 * Math.sin(i * 571.32);
        return (
          <circle
            key={i}
            cx={400 + r * Math.sin(a)}
            cy={400 + r * Math.cos(a)}
            r={i % 9 === 0 ? 1.8 : 0.85}
            opacity={0.5 + 0.45 * Math.sin(4 * i)}
          />
        );
      })}
    </svg>
  );
}

export default function Hero({ paused, toggle }) {
  const [form, setForm] = useState(0);
  return (
    <section id="home">
      <div className="frame hero">
        <div className="intro">
          <div className="copy">
            <div className="availability mono">
              <i />
              Available for work
            </div>
            <h1 aria-label="Vinothkanna">
              {Array.from("Vinothkanna.").map((char, i) => (
                <span aria-hidden="true" key={i} style={{ "--i": i }}>
                  {char}
                </span>
              ))}
            </h1>
            <div className="role">
              Full Stack Developer
              <span aria-hidden="true" />
            </div>
            <p className="pitch">
              Python &amp; Java Enthusiast. Ready to contribute to your next
              project with clean code and innovative solutions.
            </p>
            <div className="actions">
              <a className="button primary" href="#projects">
                View My Work <ArrowUpRight size={19} />
              </a>
              <a
                className="button quiet"
                href="/Vinothkanna_J_R_CV.pdf"
                download
              >
                <Download size={17} /> Download Resume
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
                <MapPin size={15} /> Namakkal, Tamil Nadu
              </span>
            </div>
          </div>
          <div className="stage">
            <Sparks />
            <Sculpture index={form} paused={paused} />
          </div>
        </div>
        <div className="deck">
          <a href="#about" className="explore mono">
            <ArrowDown size={16} />
            Scroll to explore
          </a>
          <div
            className="art-controls"
            role="group"
            aria-label="Sculpture controls"
          >
            <button
              className="playback"
              aria-label={paused ? "Play animations" : "Pause animations"}
              onClick={toggle}
            >
              {paused ? (
                <Play size={14} fill="currentColor" />
              ) : (
                <Pause size={14} fill="currentColor" />
              )}
            </button>
            <div className="counter mono" aria-live="polite" aria-atomic="true">
              <span>0{form + 1}</span>
              <i style={{ "--form": form }} />
              03
            </div>
            <button
              className="round"
              aria-label="Previous sculpture"
              onClick={() => setForm((form + 2) % 3)}
            >
              <ArrowLeft />
            </button>
            <button
              className="round"
              aria-label="Next sculpture"
              onClick={() => setForm((form + 1) % 3)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
