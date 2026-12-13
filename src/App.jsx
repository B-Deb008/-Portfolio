import { useState } from 'react'
import './App.css'

function App() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">
          BINTEE<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Work</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main id="home" className="hero">
        <div className="hero-pattern pattern-one"></div>
        <div className="hero-pattern pattern-two"></div>

        <div className="hero-content">
          <h1>
            Hi, I'm
            <br />
            <span>Bintee Deb.</span>
          </h1>

          <p className="hero-description">
            A CSE student exploring different areas of technology through
            academic projects, practical learning, and hands-on experience.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              View My Work ↗
            </a>

            <a href="#contact" className="outline-button">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-art">
          <div className="student-circle"></div>
          <div className="student-ring student-ring-one"></div>
          <div className="student-ring student-ring-two"></div>

          <div className="student-illustration">
            <img
              src="/profile.jpeg"
              alt="Bintee Deb"
              className="profile-photo"
            />
          </div>

          <div className="student-spark spark-one">✦</div>
          <div className="student-spark spark-two">·</div>
          <div className="student-spark spark-three">✦</div>
        </div>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <span>↓</span>
        </div>
      </main>

      <section id="about" className="section about">
        <div className="section-number">01</div>

        <div className="section-title about-title">
          <h2>
            A little
            <br />
            <em>about me.</em>
          </h2>

          <div className="about-curve"></div>
        </div>

        <div className="about-content">
          <p className="lead">
            I’m a Computer Science & Engineering student building my foundation
            through coursework, projects, and practical experience.
          </p>

          <p>
            I’ve worked across programming, databases, web, and desktop
            applications, giving me the opportunity to explore different areas
            of CSE and discover where I want to take my skills next.
          </p>

          <div className="about-note">
            <span>01</span>
            <p>CSE · Coursework · Exploration</p>
          </div>
        </div>
      </section>

      <section id="skills" className="section skills">
        <div className="section-number">02</div>

        <div className="section-title">
          <p>TECHNOLOGIES</p>

          <h2>
            What I’ve
            <br />
            <em>worked with.</em>
          </h2>
        </div>

        <div className="skills-content">
          <div className="skill-category">
            <span>01</span>

            <div>
              <h3>Programming</h3>
              <p>C · C++ · Java · PHP</p>
            </div>
          </div>

          <div className="skill-category">
            <span>02</span>

            <div>
              <h3>Web Technologies</h3>
              <p>
                HTML · CSS · React
                <small>Currently Learning</small>
              </p>
            </div>
          </div>

          <div className="skill-category">
            <span>03</span>

            <div>
              <h3>Database</h3>
              <p>MySQL</p>
            </div>
          </div>

          <div className="skill-category">
            <span>04</span>

            <div>
              <h3>Tools & Platforms</h3>
              <p>
                VS Code · XAMPP · phpMyAdmin · GitHub · VirtualBox · Ubuntu/Linux
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects">
        <div className="section-number">03</div>

        <div className="projects-heading">
          <div>
            <p className="section-label">SELECTED WORK</p>

            <h2>
              Things I’ve
              <br />
              <em>built.</em>
            </h2>
          </div>

          <p className="project-intro">
            A selection of academic projects through which I’ve applied
            programming, database, and application development concepts.
          </p>
        </div>

        <div className="project-list">
          <article className="project-item">
            <div className="project-index">
              <span>01</span>
            </div>

            <div className="project-info">
              <p className="project-type">WEB APPLICATION</p>

              <h3>
                Personal Health
                <br />
                Tracking System
              </h3>

              <p className="project-description">
                A web-based system developed to manage personal health records
                through a simple and organized interface.
              </p>

              <div className="project-meta">
                <span>PHP</span>
                <span>MYSQL</span>
                <span>HTML</span>
                <span>CSS</span>
              </div>

              <button
                type="button"
                className="project-details-button"
                onClick={() => setActiveProject('health')}
              >
                View Details ↗
              </button>
            </div>

            <div className="project-art health-art">
              <div className="art-circle-small"></div>

              <div className="project-paper">
                <small>HEALTH TRACKER</small>

                <strong>
                  Health
                  <br />
                  Records
                </strong>

                <div className="paper-lines">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
              </div>
            </div>
          </article>

          <article className="project-item">
            <div className="project-index">
              <span>02</span>
            </div>

            <div className="project-info">
              <p className="project-type">DESKTOP APPLICATION</p>

              <h3>QuizBuzz</h3>

              <p className="project-description">
                A desktop quiz application developed using Java Swing and
                object-oriented programming concepts.
              </p>

              <div className="project-meta">
                <span>JAVA</span>
                <span>SWING</span>
                <span>OOP</span>
              </div>

              <button
                type="button"
                className="project-details-button"
                onClick={() => setActiveProject('quizbuzz')}
              >
                View Details ↗
              </button>
            </div>

            <div className="project-art quiz-art">
              <div className="quiz-decoration"></div>

              <div className="quiz-paper">
                <small>QUIZBUZZ</small>

                <strong>
                  QUESTION
                  <br />
                  01
                </strong>

                <div className="quiz-line">A. Option one</div>
                <div className="quiz-line">B. Option two</div>
                <div className="quiz-line">C. Option three</div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="education" className="section education">
        <div className="section-number">04</div>

        <div className="section-title">
          <p>EDUCATION</p>

          <h2>
            My academic
            <br />
            <em>background.</em>
          </h2>
        </div>

        <div className="education-content">

          <div className="education-card">
            <span>2024 — PRESENT</span>

            <div>
              <h3>BSc in Computer Science & Engineering</h3>
              <p>Metropolitan University</p>
            </div>
          </div>

          <div className="education-card">
            <span>2020 — 2022</span>

            <div>
              <h3>Higher Secondary Certificate (HSC)</h3>
              <p>Sreemangal Government College</p>
            </div>
          </div>

        </div>
      </section>

      <section id="contact" className="contact">
        <div className="contact-shape"></div>

        <div className="contact-number">05</div>

        <p className="section-label">GET IN TOUCH</p>

        <h2>
          Let’s
          <br />
          <em>connect.</em>
        </h2>

        <p className="contact-text">
          Feel free to reach out for collaboration, opportunities, or simply
          to connect.
        </p>

        <div className="contact-links">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=binteedeb2003@gmail.com"
            target="_blank"
            rel="noreferrer"
          >
            Email ↗
          </a>

          <a
            href="https://github.com/B-Deb008"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </div>
      </section>

      {activeProject && (
        <div className="project-modal-overlay">
          <div className="project-modal">

            <button
              type="button"
              className="project-modal-close"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
            >
              ×
            </button>

            {activeProject === 'health' && (
              <>
                <p className="project-modal-label">WEB APPLICATION · 01</p>

                <h2>
                  Personal Health
                  <br />
                  <em>Tracking System</em>
                </h2>

                <p className="project-modal-text">
                  A database-driven web application developed to help users
                  organize and manage their personal health records. The system
                  provides a simple interface for users to create an account,
                  access their dashboard, and add, view, edit, delete, and
                  search health records.
                </p>

                <div className="project-modal-section">
                  <h3>Technologies</h3>

                  <div className="project-modal-tags">
                    <span>PHP</span>
                    <span>MySQL</span>
                    <span>HTML</span>
                    <span>CSS</span>
                    <span>XAMPP</span>
                  </div>
                </div>
              </>
            )}

            {activeProject === 'quizbuzz' && (
              <>
                <p className="project-modal-label">
                  DESKTOP APPLICATION · 02
                </p>

                <h2>
                  <em>QuizBuzz</em>
                </h2>

                <p className="project-modal-text">
                  A desktop-based quiz application developed using Java Swing
                  and Object-Oriented Programming concepts. Users can log in,
                  choose a programming language, and answer questions related
                  to their selection within a one-minute time limit. After the
                  quiz ends, the application displays the final score along
                  with the correct answers.
                </p>

                <div className="project-modal-section">
                  <h3>Technologies</h3>

                  <div className="project-modal-tags">
                    <span>Java</span>
                    <span>Java Swing</span>
                    <span>OOP</span>
                  </div>
                </div>
              </>
            )}

            <button
              type="button"
              className="project-modal-bottom-button"
              onClick={() => setActiveProject(null)}
            >
              Close Details
            </button>

          </div>
        </div>
      )}

      <footer className="footer">
        <p>© 2026 Bintee Deb.</p>
        <p>Built with React.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App