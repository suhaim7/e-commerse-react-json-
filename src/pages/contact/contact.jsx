import React from "react";
import "./contact.css";

const Contact = () => {
  return (
    <div className="contact-wrapper">
      <div className="contact-container">
        <h1>Contact Us</h1>
        <p className="contact-subtitle">
          Have questions? We'd love to hear from you.
        </p>

        <div className="contact-content">
          {/* Left info */}
          <div className="contact-info">
            <h3>Get in Touch</h3>
            <p><strong>Email:</strong> support@shopcart.com</p>
            <p><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Address:</strong> Kochi, Kerala, India</p>

            <p className="contact-note">
              Our support team is available Mon–Fri, 9AM–6PM.
            </p>
          </div>

          {/* Right form */}
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5"></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
