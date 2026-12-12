import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const footer = document.querySelector("footer");
    const update = () =>
      setVisible(
        window.scrollY > window.innerHeight &&
          footer.getBoundingClientRect().top > window.innerHeight,
      );
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    visible && (
      <a className="round back" href="#home" aria-label="Back to top">
        <ArrowUp />
      </a>
    )
  );
}
