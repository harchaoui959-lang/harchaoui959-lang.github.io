function About() {
  return (
    <section className="about section" id="about">
      <div className="section-title">
        <span>01 / ABOUT</span>
        <div></div>
      </div>

      <div className="about-grid">
        <div className="about-text">
          <h2>
            About <span>Me</span>
          </h2>

          <p>
            I'm Mohammed Harchaoui, a web developer and designer interested in
            modern websites, digital experiences and new technologies.
          </p>

          <p>
            I enjoy learning new technologies and turning ideas into real
            projects.
          </p>

          <a href="#" className="black-button">
            DOWNLOAD CV <span>→</span>
          </a>
        </div>

        <div className="stats">
          <div className="stat">
            <strong>03+</strong>
            <small>PROJECTS</small>
          </div>

          <div className="stat">
            <strong>01+</strong>
            <small>YEARS LEARNING</small>
          </div>

          <div className="stat">
            <strong>100%</strong>
            <small>PASSION</small>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;