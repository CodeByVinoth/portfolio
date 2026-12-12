import { Heart, ArrowUp } from "lucide-react";
export default function Footer() {
  return (
    <footer>
      <div className="frame">
        <div className="footer-grid">
          <div>
            <h3>Vinothkanna J R</h3>
            <p>Full Stack Developer | Python &amp; Java Enthusiast</p>
            <p>Ready to contribute with clean code and innovative solutions.</p>
          </div>
          <div>
            <h4 className="mono">Quick Navigation</h4>
            <a href="#home">Home</a>
            <a href="#about">About Me</a>
            <a href="#skills">Technical Expertise</a>
            <a href="#projects">Featured Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <h4 className="mono">Contact Info</h4>
            <a href="mailto:vinothkanna122004@gmail.com">
              vinothkanna122004@gmail.com
            </a>
            <a href="tel:+917010986536">+91 7010986536</a>
            <p>Namakkal, Tamil Nadu</p>
          </div>
        </div>
        <div className="copyright">
          <p>
            © {new Date().getFullYear()} Vinothkanna J R. All rights reserved.
            Made with <Heart size={14} fill="currentColor" aria-label="love" />{" "}
            and lots of coffee.
          </p>
          <a className="round" href="#home" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
