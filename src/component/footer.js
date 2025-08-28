import React from "react";
import "../footer.css"; // For styling

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <img
            src="/asset/loho.jpg"
            alt="Urban Company"
            className="footer-logo"
          />
          <p style={{fontStyle:"italic", fontSize:"20px"}}>SERVHUB</p>
        </div>

        <div className="footer-section">
          <h4>Company</h4>
          <ul>
            <li>About us</li>
            <li>Terms & conditions</li>
            <li>Privacy policy</li>
            <li>Anti-discrimination policy</li>
            <li>UC impact</li>
            <li>Careers</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>For customers</h4>
          <ul>
            <li>UC reviews</li>
            <li>Categories near you</li>
            <li>Blog</li>
            <li>Contact us</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>For partners</h4>
          <ul>
            <li>Register as a professional</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Social links</h4>
          <div className="social-icons">
            <i className="fa fa-twitter" />
            <i className="fa fa-facebook" />
            <i className="fa fa-instagram" />
            <i className="fa fa-linkedin" />
          </div>
      
        </div>
      </div>

      <div className="footer-bottom">
        <hr/>
        <p>
          © Copyright 2024 Urban Company. All rights reserved. |
          CIN: U74140DL2014PTC274413
        </p>
      </div>
    </footer>
  );
};

export default Footer;
