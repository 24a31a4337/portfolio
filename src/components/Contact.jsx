import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="section-heading">
        <h2>Get In <span class="highlight">Touch</span></h2>
        <p>Let's work together</p>
      </div>
      <div className="contact-container">
        {/* Left Column: Contact Channels Info */}
        <div className="contact-info">
          <h3>Contact Information</h3>
          <p>Feel free to reach out for collaborations, entry-level roles, or just a friendly chat!</p>
          
          <div className="info-item">
            <div className="icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <div>
              <h4>Location</h4>
              <p>Andhra Pradesh, India</p>
            </div>
          </div>

          <div className="info-item">
            <div className="icon">
              <i className="fas fa-phone"></i>
            </div>
            <div>
              <h4>Phone</h4>
              <p>
                <a href="tel:+919618488217" style={{ color: 'inherit' }}>
                  +91 9618488217
                </a>
              </p>
            </div>
          </div>

          <div className="info-item">
            <div className="icon">
              <i className="fas fa-envelope"></i>
            </div>
            <div>
              <h4>Email</h4>
              <p>
                <a href="mailto:matireddymogan@gmail.com" style={{ color: 'inherit' }}>
                  matireddymogan@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Formspree Contact Form */}
        {/* Swapping the action with your specific Formspree ID is as simple as replacing 'xbjnprvz' in the action URL */}
        <form
          action="https://formspree.io/f/xbjnprvz"
          method="POST"
          className="contact-form"
        >
          <div className="form-group">
            <input type="text" name="name" placeholder="Your Name" required />
          </div>
          <div className="form-group">
            <input type="email" name="email" placeholder="Your Email" required />
          </div>
          <div className="form-group">
            <input type="text" name="subject" placeholder="Subject" required />
          </div>
          <div className="form-group">
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              required
            ></textarea>
          </div>
          <button type="submit" className="btn-primary submit-btn">
            Send Message <i className="fas fa-paper-plane"></i>
          </button>
        </form>
      </div>
    </section>
  );
}
