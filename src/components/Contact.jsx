function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="section-title">
        <span>04 / CONTACT</span>
        <div></div>
      </div>

      <div className="contact-layout">
        <div>
          <h2>
            Let's <span>Talk</span>
          </h2>

          <p>Have a project or an idea? Let's create something together.</p>

          <a href="mailto:harchaoui959@gmail.com" className="black-button">
            GET IN TOUCH <span>→</span>
          </a>
        </div>

        <div className="contact-info">
          <div>
            <small>EMAIL</small>
            <p>harchaoui959@gmail.com</p>
          </div>

          <div>
            <small>LOCATION</small>
            <p>Morocco</p>
          </div>

          <div>
            <small>SOCIAL</small>
            <p>GitHub / LinkedIn / Instagram</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;