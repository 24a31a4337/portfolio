import React from 'react';

export default function Projects() {
  return (
    <section id="projects" className="projects section dark-bg">
      <div className="section-heading">
        <h2>Featured <span className="highlight">Projects</span></h2>
        <p>What I've Built</p>
      </div>
      <div className="projects-grid">
        {/* Project 1: Flight Ticket Booking System */}
        <div className="project-card">
          <div className="project-img-wrapper">
            <img
              src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              alt="Flight Booking System"
            />
          </div>
          <div className="project-info">
            <h3>Flight Ticket Booking System</h3>
            <p>
              Developed a secure and responsive web-based application designed to facilitate seamless
              flight searches, tickets booking reservation, and passenger detail management.
            </p>
            <div className="project-tech">
              <span>Java</span>
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>
            <a
              href="https://github.com/MohanSurendra/Flight-Ticket-Booking"
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View on GitHub <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>

        {/* Project 2: Smart Traffic Management System */}
        <div className="project-card">
          <div className="project-img-wrapper">
            <img
              src="https://images.unsplash.com/photo-1506521781263-d8422e82f27a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              alt="Smart Traffic Management System"
            />
          </div>
          <div className="project-info">
            <h3>Smart Traffic Management System</h3>
            <p>
              Designed an intelligent traffic management system that optimizes vehicle flow, reduces
              congestion dynamically, and coordinates signals using Java and AI concepts.
            </p>
            <div className="project-tech">
              <span>Java</span>
              <span>AI Concepts</span>
              <span>Web Technologies</span>
            </div>
            <a href="#" className="project-link">
              View Details <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
