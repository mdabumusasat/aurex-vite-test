import { Link } from "react-router-dom";
import React from "react";
import icon1 from "../../assets/images/icons/shape14.png";
import icon2 from "../../assets/images/icons/style-text2.png";
import MainLogo from "../../assets/images/logo.png";

export default function Footer() {
  return (
    <footer className="main-footer footer-style-one">
      <div className="shape1 tm-gsap-img-parallax">
        <img
          src={icon1}
          alt="shape"
        />
      </div>
      <div className="widgets-section">
        <div className="container">
          <div className="footer-widget widget-logo">
            <div className="logo">
              <Link to="#">
                <img
                  src={MainLogo}
                  alt="logo"
                />
              </Link>
            </div>
            <div className="text">
              We craft digital presence that last
            </div>
          </div>
          <div className="row">
            <div className="footer-column col-xl-4 col-lg-6">
              <div className="subscribe-widget">
                <div className="subscribe-form">
                  <h4 className="title">Our NewsLetter</h4>
                  <div className="text">
                    We’ll send you our latest thinking, only when it’s worth your time
                  </div>
                  <form>
                    <div className="form-group">
                      <input
                        type="email"
                        name="email"
                        className="email"
                        placeholder="aurex@gmail.com"
                      />
                      <button type="submit" className="btn-style-two">
                        Submitted
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <div className="footer-column col-xxl-3 col-xl-4">
              <div className="links-column">
                <div className="footer-widget links-widget">
                  <h4 className="widget-title">Navigation</h4>
                  <ul className="widget-links">
                    <li><Link to="#">Projects</Link></li>
                    <li><Link to="#">Articles</Link></li>
                    <li><Link to="#">About Us</Link></li>
                    <li><Link to="#">Contact</Link></li>
                  </ul>
                </div>
                <div className="footer-widget links-widget">
                  <h4 className="widget-title">Social Media</h4>
                  <ul className="widget-links">
                    <li><Link to="#">X (Twitter)</Link></li>
                    <li><Link to="#">Instagram</Link></li>
                    <li><Link to="#">LinkedIn</Link></li>
                    <li><Link to="#">Youtube</Link></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="footer-column col-xxl-5 col-xl-4">
              <div className="widget-text">
                <div className="text-box">
                  Give us <Link to="#">Call: 1-88-2222</Link> and we can set you up or check out Contact Us
                </div>
                <div className="style-text">
                  <img
                    src={icon2}
                    alt="style text"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <div className="row">
            <div className="col-xl-8 offset-xl-4">
              <div className="inner-container">
                <p className="copyright-text">
                  Copyright @2026, Aurex All Rights Reserved
                </p>
                <ul>
                  <li><Link to="#">LinkedIn</Link></li>
                  <li><Link to="#">Instagram</Link></li>
                  <li><Link to="#">Facebook</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}