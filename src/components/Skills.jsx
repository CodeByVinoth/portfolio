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
      color: "#FFD43B",
      shadowColor: "rgba(255, 212, 59, 0.3)",
    },
    {
      name: "Java",
      icon: FaJava,
      color: "#ED8B16",
      shadowColor: "rgba(237, 139, 22, 0.3)",
    },
    {
      name: "JavaScript",
      icon: SiJavascript,
      color: "#F7DF1E",
      shadowColor: "rgba(247, 223, 30, 0.3)",
    },
    {
      name: "HTML",
      icon: FaHtml5,
      color: "#E34F26",
      shadowColor: "rgba(227, 79, 38, 0.3)",
    },
    {
      name: "CSS",
      icon: FaCss3Alt,
      color: "#264DE4",
      shadowColor: "rgba(38, 77, 228, 0.3)",
    },
    {
      name: "Tailwind CSS",
      icon: SiTailwindcss,
      color: "#06B6D4",
      shadowColor: "rgba(6, 182, 212, 0.3)",
    },
    {
      name: "React",
      icon: FaReact,
      color: "#61DAFB",
      shadowColor: "rgba(97, 218, 251, 0.3)",
    },
    {
      name: "Spring Boot",
      icon: SiSpringboot,
      color: "#6DB33F",
      shadowColor: "rgba(109, 179, 63, 0.3)",
    },
    {
      name: "Django",
      icon: SiDjango,
      color: "#092E20",
      shadowColor: "rgba(9, 46, 32, 0.3)",
    },
    {
      name: "MySQL",
      icon: FaDatabase,
      color: "#00758F",
      shadowColor: "rgba(0, 117, 143, 0.3)",
    },
  ];

  const softSkills = [
    {
      name: "Problem Solving",
      icon: FaLightbulb,
      color: "from-yellow-300 to-yellow-500",
      bgGlow: "rgba(253, 224, 71, 0.2)",
    },
    {
      name: "Presentation",
      icon: FaComments,
      color: "from-purple-400 to-purple-600",
      bgGlow: "rgba(167, 139, 250, 0.2)",
    },
    {
      name: "Team Collaboration",
      icon: FaUsers,
      color: "from-blue-400 to-blue-600",
      bgGlow: "rgba(96, 165, 250, 0.2)",
    },
    {
      name: "Leadership",
      icon: FaBullseye,
      color: "from-red-400 to-red-600",
      bgGlow: "rgba(248, 113, 113, 0.2)",
    },
  ];

  const languages = [
    {
      name: "English",
      level: "Proficient",
      icon: FaGlobe,
      color: "from-cyan-400 to-blue-500",
    },
    {
      name: "Tamil",
      level: "Native",
      icon: FaHeart,
      color: "from-pink-400 to-red-500",
    },
  ];

  return (
    <section id="skills">
      <div className="frame">
        <h2>Skills &amp; Expertise</h2>
        <p>
          Crafting digital experiences with modern technologies and
          collaborative spirit
        </p>
        {[
          ["Technical Arsenal", technicalSkills],
          ["Soft Skills", softSkills],
          ["Languages", languages],
        ].map(([label, list]) => (
          <div className="skillrow" key={label}>
            <h3>{label}</h3>
            <div className="tags">
              {list.map(({ name, icon: Icon, level }) => (
                <span key={name}>
                  <Icon />
                  {name} {level && "· " + level}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Skills;
