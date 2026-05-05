
import React from "react";
import { Link } from "react-router-dom";
import BannerImage1 from "../../assets/images/icons/shape19.png";
import BannerImage2 from "../../assets/images/icons/sub-title1.png";
import BannerImage3 from "../../assets/images/icons/shape16.png";
import BannerImage4 from "../../assets/images/icons/shape18.png";
import BannerImage5 from "../../assets/images/icons/shape17.png";
import BannerImage6 from "../../assets/images/resource/info1.jpg";
import BannerImage7 from "../../assets/images/resource/info2.jpg";
import BannerImage8 from "../../assets/images/resource/info3.jpg";
import BannerImage9 from "../../assets/images/banner/banner2-1.jpg";
import BannerImage10 from "../../assets/images/banner/banner2-2.jpg";

export default function BannerSectionTwo() {
  return (
    <section className="banner-section-two">
      <div className="shape-3">
        <img src={BannerImage1} alt="shape" />
      </div>
      <div className="container">
        <div className="row">
          <div className="content-column col-xxl-8">
            <div className="inner-column">
              <div className="sec-title">
                <div className="sub-title">
                  <div className="icon-img">
                    <img
                      src={BannerImage2}
                      alt="icon"
                    />
                  </div>
                  Digital Agency
                </div>
                <h1 className="title">
                  We Think & <br />
                  S
                  <img
                    src={BannerImage3}
                    alt="shape"
                  />
                  lve
                </h1>
              </div>
              <div className="bottom-box">
                <div className="text">
                  There are many variations of passages available the majority
                  have suffered alteration in some form, by injected of text.
                </div>
                <Link href="/page-contact" className="btn-style-one">
                  <span className="btn-title">Let’s Contact</span>
                  <span className="dot-box">
                    <span className="dot-item"></span>
                  </span>
                </Link>
              </div>
              <div className="shape-1 animation__rotateY">
                <img src={BannerImage4} alt="shape" />
              </div>
              <div className="shape-2 bounce-x">
                <img src={BannerImage5} alt="shape" />
              </div>
            </div>
          </div>
          <div className="info-column col-xxl-3 offset-xl-1">
            <div className="banner-info-box">
              <div className="counter-box">
                <h3 className="count-box">
                  <span className="count-text">18k</span>+
                </h3>
                <div className="text2">Customers Word.</div>
              </div>
              <div className="image-box">
                <img src={BannerImage6} alt="info" />
                <img src={BannerImage7} alt="info" />
                <img src={BannerImage8} alt="info" />
                <i className="icon fa-solid fa-plus"></i>
              </div>
            </div>
            <div className="image tm-gsap-img-parallax overflow-hidden">
              <img
                src={BannerImage9}
                alt="banner"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="banner-image tm-gsap-img-parallax">
        <img
          src={BannerImage10}
          alt="banner"
        />
      </div>
    </section>
  );
}