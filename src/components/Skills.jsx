import Heading from "./Heading";
import {
  FaPython,
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaDatabase,
  FaUsers,
  FaLightbulb,
  FaComments,
  FaBullseye,
  FaHeart,
  FaGlobe,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiSpringboot,
  SiJavascript,
  SiDjango,
} from "react-icons/si";

const Skills = () => {
  const technicalSkills = [
    {
      name: "Python",
      icon: FaPython,
    },
    {
      name: "Java",
      icon: FaJava,
    },
    {
      name: "JavaScript",
      icon: SiJavascript,
    },
    {
      name: "HTML",
      icon: FaHtml5,
    },
    {
      name: "CSS",
      icon: FaCss3Alt,
    },
    {
      name: "Tailwind CSS",
      icon: SiTailwindcss,
    },
    {
      name: "React",
      icon: FaReact,
    },
    {
      name: "Spring Boot",
      icon: SiSpringboot,
    },
    {
      name: "Django",
      icon: SiDjango,
    },
    {
      name: "MySQL",
      icon: FaDatabase,
    },
  ];

  const softSkills = [
    {
      name: "Problem Solving",
      icon: FaLightbulb,
    },
    {
      name: "Presentation",
      icon: FaComments,
    },
    {
      name: "Team Collaboration",
      icon: FaUsers,
    },
    {
      name: "Leadership",
      icon: FaBullseye,
    },
  ];

  const languages = [
    {
      name: "English",
      level: "Proficient",
      icon: FaGlobe,
    },
    {
      name: "Tamil",
      level: "Native",
      icon: FaHeart,
    },
  ];

  return (
    <section id="skills" className="chapter">
      <div className="frame">
        <Heading
          number="02"
          caption="Crafting digital experiences with modern technologies and collaborative spirit"
        >
          Skills &amp; Expertise
        </Heading>
        <h3 className="mono">Technical Arsenal</h3>
        <div className="tool-grid" data-reveal>
          {technicalSkills.map(({ name, icon: Icon }, i) => (
            <div className="tech" key={name} style={{ "--i": i }}>
              <Icon />
              {name}
            </div>
          ))}
        </div>
        <div className="people" data-reveal>
          {[
            ["Soft Skills", softSkills],
            ["Languages", languages],
          ].map(([title, group]) => (
            <div key={title}>
              <h3 className="mono">{title}</h3>
              <div className="tags">
                {group.map(({ name, icon: Icon, level }) => (
                  <span key={name}>
                    <Icon />
                    {name}
                    {level && " · " + level}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Skills;
