import React from 'react';
import '../ContactUs.css';

const ContactUs = () => {
  return (
    <div className="contact-container">
      <div className="contact-form">
        <h2>Get in Touch</h2>
        <p>Have an inquiry or some feedback for us?<br />Fill out the form below to contact our team.</p>
        <form>
          <label>Name</label>
          <input type="text" placeholder="Enter your Name" />

          <label>Email</label>
          <input type="email" placeholder="Enter a valid email address" />

          <label>How can we help?</label>
          <textarea rows="4" placeholder=""></textarea>

          <button type="submit">SUBMIT</button>
        </form>
        <p className="image-credit">Image from <a href="https://freepik.com" target="_blank" rel="noopener noreferrer">Freepik</a></p>
      </div>

      <div className="contact-info">
        <h2>Contact Us</h2>
        <p>Any questions or remarks? Just write us a message!</p>

        <img
          src="./asset/contact.jpg" 
          alt="Handshake"
          className="contact-image"
        />

        <div className="locations">
          <div>
            <strong>Sydney</strong><br />
            45 Pirrama Rd, Pyrmont<br />
            NSW 2022
          </div>
          <div>
            <strong>Melbourne</strong><br />
            163 Collins St,<br />
            Melbourne VIC 3000
          </div>
          <div>
            <strong>Los Angeles</strong><br />
            340 Main St, Venice CA<br />
            902291, USA
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
