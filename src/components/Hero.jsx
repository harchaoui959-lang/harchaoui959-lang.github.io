import profileImg from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-photo">
        <div className="photo-frame">
          <img src={profileImg} alt="Mohammed Harchaoui" />
        </div>
        <div className="photo-line"></div>
      </div>

      <div className="hero-content">
        <div className="hero-label">
          WEB DEVELOPER / DESIGNER
          <span></span>
        </div>

        <h1>
          MOHAMMED <strong>HARCHAOUI</strong>
        </h1>

        <p className="hero-text">
          I create modern websites and digital experiences with a focus on
          design, functionality and technology. Passionate about turning ideas
          into real projects.
        </p>

        <div className="signature">MH</div>

        <div className="socials">
          <a href="#" aria-label="GitHub">GH</a>
          <a href="#" aria-label="LinkedIn">IN</a>
          <a href="#" aria-label="Instagram">IG</a>
        </div>
      </div>

      <div className="hero-number">
        <span>01</span>
        <i></i>
      </div>

      <a href="#about" className="next-button">
        →
      </a>
    </section>
  );
}

export default Hero;