import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const sections = ["Home", "About", "Skills", "Projects", "Experience"];
export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const elements = [...document.querySelectorAll("main > section")];
    function update() {
      setActive(
        elements.filter((el) => el.getBoundingClientRect().top <= 145).at(-1)
          ?.id,
      );
      setScrolled(window.scrollY > 20);
    }
    const close = () => setOpen(false);
    const outside = (e) => {
      if (!e.target.closest("header")) close();
    };
    update();
    document.addEventListener("pointerdown", outside);
    window.addEventListener("scroll", update);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", close);
    };
  }, []);
  return (
    <header
      className={scrolled || open ? "solid" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="frame bar">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <img
            width="58"
            height="33"
            alt="Vinothkanna JR home"
            src="/mark.svg"
          />
        </a>
        <button
          aria-label="Navigation menu"
          aria-controls="navigation"
          aria-expanded={open}
          className="toggle"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          className={open ? "expanded" : ""}
          aria-label="Main"
        >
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
          className="button quiet"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Let's Talk <ArrowUpRight size={17} />
        </a>
      </div>
    </header>
  );
}
