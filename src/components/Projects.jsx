const projectsData = [
  {
    id: "01",
    placeholder: "GYM",
    title: "Gym Website",
    description:
      "A complete gym website using HTML, CSS, JavaScript, PHP and MySQL.",
    link: "#",
  },
  {
    id: "02",
    placeholder: "FOOTBALL",
    title: "Fantasy League",
    description:
      "A football fantasy application concept focused on the Moroccan league.",
    link: "#",
  },
  {
    id: "03",
    placeholder: "PORTFOLIO",
    title: "Personal Portfolio",
    description:
      "A modern portfolio designed to showcase my skills, projects and experience.",
    link: "#",
  },
];

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="section-title">
        <span>02 / PROJECTS</span>
        <div></div>
      </div>

      <h2>
        Featured <span>Projects</span>
      </h2>

      <div className="project-grid">
        {projectsData.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-image">
              <div className="project-number">{project.id}</div>
              <div className="project-placeholder">{project.placeholder}</div>
            </div>

            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link}>VIEW PROJECT →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;