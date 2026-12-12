import { useState } from "react";
import { Check, Copy } from "lucide-react";
export default function Contact() {
  const [copied, setCopied] = useState("");
  const contactInfo = {
    email: "vinothkanna122004@gmail.com",
    phone: "+91-7010986536",
    location: "Namakkal, Tamil Nadu",
    timezone: "GMT +5:30",
    linkedin: "https://www.linkedin.com/in/vinothkanna-jr",
    github: "https://github.com/CodeByVinoth",
    status: "Available for work",
    workType: "Remote/Hybrid OK",
  };
  const c = contactInfo;
  async function copy(value) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
    } catch {
      setCopied("Select the text to copy manually.");
    }
    setTimeout(() => setCopied(""), 2200);
  }
  return (
    <section id="contact">
      <div className="frame">
        <h2>Let's Connect</h2>
        <p>
          Ready to bring your ideas to life? Let's build something amazing
          together!
        </p>
        <div className="contact-grid">
          <div>
            {[c.email, c.phone].map((value, index) => (
              <div className="address" key={value}>
                <a href={(index ? "tel:" : "mailto:") + value}>{value}</a>
                <button
                  aria-label={"Copy " + value}
                  onClick={() => copy(value)}
                >
                  {copied === value ? <Check /> : <Copy />}
                </button>
              </div>
            ))}
            <div role="status">{copied.startsWith("Select") && copied}</div>
            <p>
              {c.location} · {c.timezone}
            </p>
            <p>
              {c.status} · {c.workType}
            </p>
          </div>
          <div>
            <p>Ready to collaborate on your next project!</p>
            <a className="pill black" href={"mailto:" + c.email}>
              Send Message ↗
            </a>
          </div>
        </div>
        <div className="actions underline">
          <a href={c.linkedin}>LinkedIn Profile</a>
          <a href={c.github}>GitHub Repos</a>
          <a href="/Vinothkanna_J_R_CV.pdf" download>
            Resume
          </a>
          <a href="#home">Portfolio Site</a>
        </div>
      </div>
    </section>
  );
}
