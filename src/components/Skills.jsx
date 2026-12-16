const skillsData = [
  { number: "01", name: "HTML5" },
  { number: "02", name: "CSS3" },
  { number: "03", name: "JavaScript" },
  { number: "04", name: "PHP" },
  { number: "05", name: "MySQL" },
  { number: "06", name: "React" },
];

function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="section-title">
        <span>03 / SKILLS</span>
        <div></div>
      </div>

      <div className="skills-layout">
        <div>
          <h2>
            My <span>Skills</span>
          </h2>
          <p>
            Technologies and tools I use to create modern digital projects.
          </p>
        </div>

        <div className="skills-list">
          {skillsData.map((skill) => (
            <div key={skill.number}>
              <span>{skill.number}</span>
              {skill.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;