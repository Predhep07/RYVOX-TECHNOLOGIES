import { useState } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    closeMenu();
  };

  const services = [
    {
      number: "01",
      title: "Web Development",
      description:
        "Modern, responsive and professional websites designed for businesses, startups and personal brands.",
      icon: "⌘",
    },
    {
      number: "02",
      title: "Business Solutions",
      description:
        "Digital solutions that simplify everyday business operations and improve productivity.",
      icon: "◈",
    },
    {
      number: "03",
      title: "Student Portfolios",
      description:
        "Professional portfolio websites that help students showcase their skills, projects and achievements.",
      icon: "✦",
    },
    {
      number: "04",
      title: "Custom Applications",
      description:
        "Custom-built applications and software solutions based on your specific requirements.",
      icon: "▣",
    },
  ];

  const projects = [
    {
      category: "WEB DEVELOPMENT",
      title: "Business Websites",
      description:
        "Professional websites built to create a strong digital presence for modern businesses.",
      number: "01",
    },
    {
      category: "STUDENT SOLUTIONS",
      title: "Portfolio Platforms",
      description:
        "Personal portfolio experiences designed for students and aspiring professionals.",
      number: "02",
    },
    {
      category: "DIGITAL SOLUTIONS",
      title: "Custom Systems",
      description:
        "Simple and effective digital systems created to solve real-world problems.",
      number: "03",
    },
  ];

  return (
    <div className="app">
      {/* ================= NAVBAR ================= */}
      <header className="navbar">
        <div
          className="nav-logo"
          onClick={() => scrollToSection("home")}
          role="button"
          tabIndex={0}
        >
          <img
            src="/ryvox-logo.png.png"
            alt="RYVOX Technologies"
            className="logo-image"
          />
        </div>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <button onClick={() => scrollToSection("home")}>Home</button>
          <button onClick={() => scrollToSection("services")}>
            Services
          </button>
          <button onClick={() => scrollToSection("work")}>Our Work</button>
          <button onClick={() => scrollToSection("about")}>About</button>
          <button onClick={() => scrollToSection("contact")}>Contact</button>
        </nav>

        <button
          className={`menu-button ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      {/* ================= HERO ================= */}
      <main>
        <section id="home" className="hero section">
          <div className="hero-background">
            <div className="glow glow-one"></div>
            <div className="glow glow-two"></div>
            <div className="grid-overlay"></div>
          </div>

          <div className="hero-content">
            <div className="hero-badge">
              <span className="status-dot"></span>
              Digital Solutions for the Next Generation
            </div>

            <h1>
              Build.
              <span> Digitize.</span>
              <strong> Grow.</strong>
            </h1>

            <p className="hero-description">
              We create modern digital experiences and technology solutions
              that help ideas turn into something real.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-button"
                onClick={() => scrollToSection("work")}
              >
                Explore Our Work
                <span>↗</span>
              </button>

              <button
                className="secondary-button"
                onClick={() => scrollToSection("contact")}
              >
                Start a Project
              </button>
            </div>

            <div className="hero-stats">
              <div>
                <strong>01</strong>
                <span>Innovation</span>
              </div>

              <div>
                <strong>02</strong>
                <span>Technology</span>
              </div>

              <div>
                <strong>03</strong>
                <span>Growth</span>
              </div>
            </div>
          </div>

          <div className="scroll-indicator">
            <span></span>
            Scroll to explore
          </div>
        </section>

        {/* ================= SERVICES ================= */}
        <section id="services" className="services section">
          <div className="section-container">
            <div className="section-heading">
              <div>
                <p className="section-label">WHAT WE DO</p>
                <h2>
                  Digital solutions
                  <br />
                  <span>built for impact.</span>
                </h2>
              </div>

              <p className="section-intro">
                From websites to custom digital solutions, we focus on
                creating technology that is useful, scalable and easy to use.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <div className="service-top">
                    <span className="service-number">{service.number}</span>
                    <span className="service-icon">{service.icon}</span>
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="card-arrow">↗</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= WORK ================= */}
        <section id="work" className="work section">
          <div className="section-container">
            <div className="section-heading work-heading">
              <div>
                <p className="section-label">OUR WORK</p>
                <h2>
                  Turning ideas
                  <br />
                  <span>into digital reality.</span>
                </h2>
              </div>

              <p className="section-intro">
                Every project starts with an idea. We transform that idea
                into a clean, functional and professional digital experience.
              </p>
            </div>

            <div className="projects-list">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-number">{project.number}</div>

                  <div className="project-content">
                    <span>{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>

                  <div className="project-action">
                    <span>View Project</span>
                    <div>↗</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= ABOUT ================= */}
        <section id="about" className="about section">
          <div className="section-container">
            <div className="about-grid">
              <div className="about-heading">
                <p className="section-label">ABOUT RYVOX</p>

                <h2>
                  Technology with
                  <br />
                  <span>purpose.</span>
                </h2>
              </div>

              <div className="about-content">
                <p className="about-large">
                  RYVOX TECHNOLOGIES is a technology-focused initiative
                  dedicated to building modern digital solutions for
                  businesses, students and emerging ideas.
                </p>

                <p>
                  Our goal is simple — understand a real problem, design a
                  practical solution and build technology that creates
                  meaningful value.
                </p>

                <p>
                  We believe great technology doesn't need to be complicated.
                  It needs to be useful, reliable and designed around people.
                </p>

                <div className="about-points">
                  <div>
                    <span>01</span>
                    <strong>Think Different</strong>
                  </div>

                  <div>
                    <span>02</span>
                    <strong>Build Better</strong>
                  </div>

                  <div>
                    <span>03</span>
                    <strong>Grow Together</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FOUNDER ================= */}
        <section className="founder section">
          <div className="section-container">
            <div className="founder-card">
              <div className="founder-glow"></div>

              <div className="founder-label">
                <span></span>
                THE PERSON BEHIND RYVOX
              </div>

              <div className="founder-content">
                <div className="founder-avatar">
                  <div className="avatar-ring">
                    <span>R</span>
                  </div>
                </div>

                <div className="founder-info">
                  <p className="section-label">FOUNDER & CEO</p>

                  <h2>
                    Predhep Raj V
                    <span>.</span>
                  </h2>

                  <h3>Founder & CEO of RYVOX Technologies</h3>

                  <p>
                    Building RYVOX with a vision to create practical,
                    innovative and accessible digital solutions for the next
                    generation.
                  </p>

                  <div className="founder-tags">
                    <span>Technology</span>
                    <span>Innovation</span>
                    <span>Digital Solutions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section id="contact" className="contact section">
          <div className="contact-background">
            <div className="contact-glow"></div>
          </div>

          <div className="section-container contact-container">
            <p className="section-label">GET IN TOUCH</p>

            <h2>
              Have an idea?
              <br />
              <span>Let's build it.</span>
            </h2>

            <p className="contact-description">
              Have a project, business idea or digital solution in mind?
              Let's discuss how RYVOX can help turn it into reality.
            </p>

            <a
              href="mailto:ryvoxtechnologies@gmail.com?subject=Project%20Enquiry%20-%20RYVOX%20Technologies"
              className="email-button"
            >
              <span>ryvoxtechnologies@gmail.com</span>
              <strong>↗</strong>
            </a>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <img
              src="/ryvox-logo.png.png"
              alt="RYVOX Technologies"
              className="footer-logo"
            />

            <p>Build. Digitize. Grow.</p>
          </div>

          <div className="footer-links">
            <button onClick={() => scrollToSection("home")}>Home</button>
            <button onClick={() => scrollToSection("services")}>
              Services
            </button>
            <button onClick={() => scrollToSection("work")}>Work</button>
            <button onClick={() => scrollToSection("about")}>About</button>
            <button onClick={() => scrollToSection("contact")}>
              Contact
            </button>
          </div>

          <div className="footer-bottom">
            <span>© 2026 RYVOX TECHNOLOGIES</span>
            <span>Built with purpose.</span>
          </div>
        </div>
      </footer>
      <SpeedInsights />
    </div>
  );
}

export default App;