import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-line"></div>

      <div className="footer-top">

        {/* Resources */}
        <div className="footer-column">
          <h3>Resources</h3>

          <a href="#">Gift Cards</a>
          <a href="#">Corporate Sales</a>
          <a href="#">Find a Store</a>
          <a href="#">Membership</a>
          <a href="#">Nike Journal</a>
          <a href="#">Site Feedback</a>
        </div>

        {/* Help */}
        <div className="footer-column">
          <h3>Help</h3>

          <a href="#">Get Help</a>
          <a href="#">Order Status</a>
          <a href="#">Shipping and Delivery</a>
          <a href="#">Returns</a>
          <a href="#">Order Cancellation</a>
          <a href="#">Payment Options</a>
          <a href="#">Gift Card Balance</a>
          <a href="#">Contact Us</a>
        </div>

        {/* Company */}
        <div className="footer-column">
          <h3>Company</h3>

          <a href="#">About Nike</a>
          <a href="#">News</a>
          <a href="#">Careers</a>
          <a href="#">Investors</a>
          <a href="#">Purpose</a>
          <a href="#">Sustainability</a>
          <a href="#">Accessibility</a>
        </div>

        {/* Promotions */}
        <div className="footer-column">
          <h3>Promotions &amp; Discounts</h3>

          <a href="#">Student</a>
          <a href="#">Military</a>
          <a href="#">Teacher</a>
          <a href="#">First Responders &amp; Medical Professionals</a>
          <a href="#">Birthday</a>
        </div>

        {/* Country */}
        <div className="country">
          <span className="globe">🌐</span>
          <span>United States</span>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">

        <p>© 2026 Nike, Inc. All Rights Reserved</p>

        <a href="#" className="guides">
          Guides
          <span className="arrow">^</span>
        </a>

        <a href="#">Terms of Sale</a>
        <a href="#">Terms of Use</a>
        <a href="#">Nike Privacy Policy</a>

        <a href="#" className="privacy-choice">
          <span className="privacy-icon">✓</span>
          Your Privacy Choices
        </a>

        <a href="#">CA Supply Chains Act</a>

      </div>

    </footer>
  );
};

export default Footer;