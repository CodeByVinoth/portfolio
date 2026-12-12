import { useState, useRef, useEffect } from "react";
import { Check, Copy, ArrowUpRight, Download } from "lucide-react";
import Heading from "./Heading";
const email = "vinothkanna122004@gmail.com";
const phone = "+91-7010986536";
export default function Contact() {
  const [notice, setNotice] = useState("");
  const timeout = useRef(null);
  useEffect(() => () => clearTimeout(timeout.current), []);
  async function copy(value) {
    try {
      await navigator.clipboard.writeText(value);
      setNotice(value);
    } catch {
      setNotice("Select the text to copy manually.");
    }
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setNotice(""), 2400);
  }
  return (
    <section className="chapter" id="contact">
      <div className="frame">
        <Heading
          number="05"
          caption="Ready to bring your ideas to life? Let's build something amazing together!"
        >
          Let's Connect
        </Heading>
        <div className="contact-grid" data-reveal>
          <div>
            {[email, phone].map((value) => (
              <div className="address" key={value}>
                <a href={(value === email ? "mailto:" : "tel:") + value}>
                  {value}
                </a>
                <button
                  aria-label={"Copy " + value}
                  onClick={() => copy(value)}
                >
                  {notice === value ? <Check /> : <Copy />}
                </button>
              </div>
            ))}
            <div role="status">
              {notice &&
                ([email, phone].includes(notice)
                  ? "Copied to clipboard"
                  : notice)}
            </div>
            <p>Namakkal, Tamil Nadu · GMT +5:30</p>
            <p>Available for work · Remote/Hybrid OK</p>
          </div>
          <div>
            <p>Ready to collaborate on your next project!</p>
            <a className="button primary" href={"mailto:" + email}>
              Send Message <ArrowUpRight size={20} />
            </a>
          </div>
        </div>
        <div className="contact-links">
          <a
            className="inline-link"
            href="https://www.linkedin.com/in/vinothkanna-jr"
          >
            LinkedIn Profile <ArrowUpRight />
          </a>
          <a className="inline-link" href="https://github.com/CodeByVinoth">
            GitHub Repos <ArrowUpRight />
          </a>
          <a className="inline-link" href="/Vinothkanna_J_R_CV.pdf" download>
            Resume <Download />
          </a>
          <a className="inline-link" href="#home">
            Portfolio Site <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
