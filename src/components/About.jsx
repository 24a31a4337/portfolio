import React from 'react';

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="section-heading">
        <h3>About <span className="highlight">Me</span></h3>
        <p>My Background & Skills</p>
      </div>
      <div className="about-container">
        {/* Left Column: Journey and Education */}
        <div className="about-text">
          <h4>My Journey as a Software Engineer</h4>
          <p>
            I am an entry-level software engineer deeply passionate about applying my academic skills and
            knowledge to active, innovative projects. I am currently pursuing my B.Tech in Artificial
            Intelligence at Pragati Engineering College, where I have cultivated a strong foundation in
            modern computing and algorithmic problem-solving.
          </p>
          <p>
            My objective is to learn from experienced professionals and contribute effectively to innovative
            solutions. I pride myself on having good communication and leadership qualities, paired with
            excellent analytical skills. Building software isn't just a career path for me—it's a creative
            outlet where logic meets design to create impactful digital experiences.
          </p>

          <div className="education">
            <h5>Education</h5>
            <ul class="edu-list">
              <li>
                <span className="edu-year">2024 - 2028</span>
                <strong>B.Tech in Artificial Intelligence</strong>
                <span>Pragati Engineering College, Surampalem (CGPA: 8.9)</span>
              </li>
              <li>
                <span className="edu-year">2022 - 2024</span>
                <strong>Intermediate (MPC)</strong>
                <span>Pragati Junior College, Prathipadu (95%)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: Skills Arsenal and Certifications */}
        <div className="skills-container">
          <h4>Technical Arsenal</h4>
          <div className="skills-grid">
            <div className="skill-category">
              <h5>Core Languages</h5>
              <div className="skill-tags">
                <span className="skill-tag">Java</span>
                <span className="skill-tag">Python</span>
                <span className="skill-tag">C</span>
              </div>
            </div>
            
            <div className="skill-category">
              <h5>Web Development</h5>
              <div className="skill-tags">
                <span className="skill-tag">HTML</span>
                <span className="skill-tag">CSS</span>
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">React JS</span>
                <span className="skill-tag">Basic PHP</span>
              </div>
            </div>

            <div className="skill-category">
              <h5>Databases</h5>
              <div className="skill-tags">
                <span className="skill-tag">Oracle</span>
                <span className="skill-tag">SQL</span>
              </div>
            </div>

            <div className="skill-category">
              <h5>Tools & Other</h5>
              <div className="skill-tags">
                <span className="skill-tag">MS Office</span>
                <span className="skill-tag">Communication Skills</span>
                <span className="skill-tag">Leadership Qualities</span>
                <span className="skill-tag">Problem Solving</span>
              </div>
            </div>
          </div>

          <div className="certifications">
            <h5>Certifications</h5>
            <ul>
              <li>
                <i className="fas fa-certificate"></i>
                <span>AI Skills Passport – EY & Microsoft</span>
              </li>
              <li>
                <i className="fas fa-certificate"></i>
                <span>Enterprise Design Thinking Practitioner – IBM</span>
              </li>
              <li>
                <i className="fas fa-certificate"></i>
                <span>NPTEL Programming in Java</span>
              </li>
              <li>
                <i className="fas fa-certificate"></i>
                <span>Simplilearn GenAI</span>
              </li>
              <li>
                <i className="fas fa-certificate"></i>
                <span>Android Developer Internship – AICTE Eduskills</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
