import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const profile = {
  name: "Lakshmi Sathvika",
  role: "Computer Science Undergraduate",
  email: "2300031688ceh1@gmail.com",
  phone: "6302929006",
  github: "https://github.com/2300031688",
  linkedin: "https://www.linkedin.com/in/boggarapu-lakshmi-sathvika-3774b82ba",
  summary:
    "I build reliable full-stack web applications using Java, Spring Boot, React, REST APIs and databases, with a strong focus on problem solving and practical software development."
};

const skills = [
  ["Java","Programming"],["Spring Boot","Backend"],["React.js","Frontend"],
  ["MySQL","Database"],["REST APIs","Backend"],
  ["Docker","DevOps"],["Jenkins","CI/CD"],["GitHub Actions","CI/CD"],
  ["Git","Version Control"],["C","Programming"]
];

const projects = [
  {
    number:"01", featured:true, title:"Music Streaming App", role:"Team Lead",
    description:"Developed a full-stack music streaming application with user authentication, playlist management, music playback and personalized preferences.",
    details:[
      "Integrated a third-party Music API to fetch and manage music-related data within the application.",
      "Designed SQL queries for data retrieval and management, and tested application workflows using Postman.",
      "Containerized the application using Docker and configured CI/CD pipelines with Jenkins and GitHub Actions to automate build, testing and deployment workflows."
    ],
    tech:["Java","Spring Boot","React.js","MySQL","REST API","Docker","Jenkins","GitHub Actions"],
    contribution:"As Team Lead, worked across backend APIs, database integration, authentication, testing and deployment automation.",
    github:"https://github.com/2300031688"
  },
  {
    number:"02", title:"Event Management System", role:"Team Lead",
    description:"Developed a platform for event creation, participant registration, scheduling and event management.",
    details:[
      "Implemented CRUD operations and role-based access to manage event and participant information securely.",
      "Used JDBC for database connectivity and efficient data operations.",
      "Designed SQL queries for data retrieval and management, and tested application workflows using Postman."
    ],
    tech:["Spring Boot","React.js","MySQL","REST APIs","JDBC"],
    contribution:"As Team Lead, worked on REST API development, database operations, access control and end-to-end API testing.",
    github:"https://github.com/2300031688/eventfullstack-project"
  }
];

function App(){
  const [menuOpen,setMenuOpen]=React.useState(false);
  const close=()=>setMenuOpen(false);

  return <div className="app">
    <header className="nav-wrap">
      <nav className="nav container">
        <a className="brand" href="#home" onClick={close}>
          <span className="brand-mark">LS</span><span>Lakshmi<span className="dot">.</span></span>
        </a>
        <button className="menu-button" onClick={()=>setMenuOpen(v=>!v)} aria-label="Open menu">☰</button>
        <div className={`nav-links ${menuOpen?"open":""}`}>
          {["home","about","skills","projects","education","contact"].map(x=>
            <a key={x} href={`#${x}`} onClick={close}>{x[0].toUpperCase()+x.slice(1)}</a>
          )}
          <a className="resume-btn" href="/resume.pdf" target="_blank" rel="noreferrer">Resume ↗</a>
        </div>
      </nav>
    </header>

    <main>
      <section id="home" className="hero container">
        <div className="hero-copy">
          <div className="availability"><span></span> Open to placement opportunities</div>
          <h1>Hi, I'm <span>Lakshmi Sathvika.</span></h1>
          <h2>{profile.role}</h2>
          <p>{profile.summary}</p>
          <div className="hero-actions">
            <a className="primary-btn" href="#projects">Explore My Work <b>↗</b></a>
            <a className="secondary-btn" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
          <div className="social-row">
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="glow glow-a"></div><div className="glow glow-b"></div>
          <div className="code-card">
            <div className="code-head"><i></i><i></i><i></i><small>developer.java</small></div>
            <pre>{`public class Developer {

  String stack =
      "Java + Spring Boot";

  String frontend =
      "React.js";

  String tools =
      "Docker + CI/CD";

  void build() {
      learn();
      solve();
      ship();
  }
}`}</pre>
          </div>
          <div className="float-pill pill-a">Java · Spring Boot</div>
          <div className="float-pill pill-b">React · REST APIs</div>
          <div className="float-pill pill-c">Docker · Jenkins</div>
        </div>
      </section>

      <section id="about" className="section container">
        <div className="section-title">
          <span>01</span><div><small>About me</small><h2>Code with purpose. Learn by building.</h2></div>
        </div>
        <div className="about-grid">
          <div className="photo-wrap">
            <div className="photo-ring"></div>
            <img src="/profile.jpg" alt="Lakshmi Sathvika" />
            <div className="photo-label">CS UNDERGRADUATE</div>
          </div>
          <div className="about-copy">
            <p>I'm a Computer Science undergraduate at Koneru Lakshmaiah University with hands-on experience building full-stack applications.</p>
            <p>My strongest areas are Java, Spring Boot, REST APIs, React and databases. I enjoy turning requirements into practical features, debugging issues and improving applications through testing and automation.</p>
            <p>For placement roles, I'm interested in software development, backend development and full-stack engineering opportunities.</p>
          </div>
          <div className="stats">
            <div><strong>9.47</strong><span>CGPA</span></div>
            <div><strong>2027</strong><span>Graduating</span></div>
            <div><strong>2+</strong><span>Full-stack projects</span></div>
            <div><strong>10+</strong><span>Core technologies</span></div>
          </div>
        </div>
      </section>

      <section id="skills" className="section section-alt">
        <div className="container">
          <div className="section-title"><span>02</span><div><small>Tech stack</small><h2>Tools I use to turn ideas into software.</h2></div></div>
          <div className="skills-grid">
            {skills.map(([name,group],i)=><div className="skill" key={name} style={{"--i":i}}>
              <div className="skill-mark">◆</div><div><strong>{name}</strong><small>{group}</small></div>
            </div>)}
          </div>
        </div>
      </section>

      <section id="projects" className="section container">
        <div className="section-title"><span>03</span><div><small>Selected work</small><h2>Projects that show what I can build.</h2></div></div>
        <div className="projects">
          {projects.map(p=><article className={`project ${p.featured?"featured":""}`} key={p.title}>
            <div className="project-info">
              <div className="project-top"><span>{p.number}</span><a href={p.github} target="_blank" rel="noreferrer">↗</a></div>
              <div className="role">{p.role}</div>
              <h3>{p.title}</h3>
              <p className="project-desc">{p.description}</p>
              <div className="details">
                {p.details.map((d,i)=><div className="detail" key={i}><b>✓</b><span>{d}</span></div>)}
              </div>
              <div className="tags">{p.tech.map(t=><span key={t}>{t}</span>)}</div>
              <div className="contribution"><small>MY CONTRIBUTION</small><p>{p.contribution}</p></div>
              <a className="repo-link" href={p.github} target="_blank" rel="noreferrer">View repository <b>↗</b></a>
            </div>
            <div className="project-visual">
              <div className="mock-browser">
                <div className="mock-head"><i></i><i></i><i></i><span>{p.featured?"music-app":"event-manager"}</span></div>
                <div className="mock-body">
                  <div className="mock-nav"></div>
                  <div className="mock-hero"></div>
                  <div className="mock-row"><i></i><i></i><i></i></div>
                  <div className="mock-row lower"><i></i><i></i></div>
                </div>
              </div>
              <div className="visual-badge">{p.featured?"FULL STACK + CI/CD":"FULL STACK APPLICATION"}</div>
            </div>
          </article>)}
        </div>
      </section>

      <section id="education" className="section section-alt">
        <div className="container">
          <div className="section-title"><span>04</span><div><small>Education</small><h2>The foundation behind the projects.</h2></div></div>
          <div className="education-grid">
            <div className="edu-card"><small>07/2023 — 05/2027</small><h3>B.Tech in Computer Science & Engineering</h3><p>Koneru Lakshmaiah University · Guntur, India</p><strong>CGPA: 9.47 / 10</strong></div>
            <div className="edu-card"><small>06/2021 — 04/2023</small><h3>Board of Intermediate Education A.P.</h3><p>Narayana Junior College · Vijayawada</p><strong>Grade: 95.1%</strong></div>
          </div>
          <div className="certs">
            <div><b>✓</b><span><strong>Java Full Stack Developer</strong><small>EduSkills</small></span></div>
            <div><b>✓</b><span><strong>Lingua Skills Certification</strong><small>Certification</small></span></div>
          </div>
        </div>
      </section>

      <section id="contact" className="section container contact">
        <div className="contact-card">
          <div className="availability"><span></span> Let's connect</div>
          <h2>Ready to build something useful.</h2>
          <p>Looking for placement opportunities where I can contribute, learn fast and grow as a software developer.</p>
          <div className="hero-actions center">
            <a className="primary-btn" href={`mailto:${profile.email}`}>Email me ↗</a>
            <a className="secondary-btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
          <div className="contact-meta"><span>{profile.email}</span><span>{profile.phone}</span></div>
        </div>
      </section>
    </main>

    <footer><div className="container"><span>© 2026 Lakshmi Sathvika</span><span>Built with React · Placement Portfolio</span></div></footer>
  </div>
}

createRoot(document.getElementById("root")).render(<App />);
