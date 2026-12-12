import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const sections = ["Home", "About", "Skills", "Projects", "Experience"];
export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll("main section"));
    const update = () =>
      setActive(
        elements.filter((el) => el.getBoundingClientRect().top <= 145).at(-1)
          ?.id,
      );
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="frame bar">
        <a
          href="#home"
          className="brand"
          aria-label="Vinothkanna JR home"
          onClick={() => setOpen(false)}
        >
          VK<span>.</span>
        </a>
        <nav className={open ? "expanded" : ""}>
          {sections.map((name) => (
            <a
              key={name}
              href={"#" + name.toLowerCase()}
              aria-current={
                active === name.toLowerCase() ? "location" : undefined
              }
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <a
          className="pill black"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Contact <ArrowUpRight size={18} />
        </a>
        <button
          className="toggle"
          aria-label="Navigation menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
