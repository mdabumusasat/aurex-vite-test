import React from "react";
import bannerBg from "../../assets/images/banner/banner1-bg1.png";
import shape2 from "../../assets/images/icons/shape2.png";
import bannerShape2 from "../../assets/images/banner/banner1-2.jpg";
import bannerShape3 from "../../assets/images/banner/banner1-3.jpg";
import shape4 from "../../assets/images/icons/shape4.png";
import shape5 from "../../assets/images/icons/shape5.png";
import subTitleIcon from "../../assets/images/icons/sub-title1.png";
import titleShape from "../../assets/images/icons/shape3.png";
import info1 from "../../assets/images/resource/info1.jpg";
import info2 from "../../assets/images/resource/info2.jpg";
import info3 from "../../assets/images/resource/info3.jpg";
import styleText from "../../assets/images/icons/style-text1.png";
import bannerMain from "../../assets/images/banner/banner1-1.jpg";
import CounterUp from "../../lib/CounterUp";


const counters = [{ value: 18 }];

export default function BannerSection() {
  return (
    <section className="banner-section relative overflow-hidden">
      <div className="bg-shape bg">
        <img src={bannerBg} alt="bg" />
      </div>
      <div className="shape-1 bounce-x">
        <img src={shape2} alt="shape" />
      </div>
      <div className="shape-2">
        <img src={bannerShape2} alt="shape" />
      </div>
      <div className="shape-3">
        <img src={bannerShape3} alt="shape" />
      </div>
      <div className="shape-4 bounce-y">
        <img src={shape4} alt="shape" />
      </div>
      <div className="shape-5 tm-gsap-img-parallax">
        <img src={shape5} alt="shape" />
      </div>
      <div className="container">
        <div className="sec-title">
          <div className="sub-title">
            <span className="icon-img animation__rotateX">
              <img src={subTitleIcon} alt="icon" />
            </span>
            Creative Agency
          </div>
          <h1 className="title">
            We Help to grow your startup
            <img
              src={titleShape}
              alt="shape"
              className="pl-25"
            />
          </h1>
        </div>
        <div className="banner-info-box">
          <div className="info">
            <div className="image-box">
              <img
                src={info1}
                alt="img"
              />
              <img
                src={info2}
                alt="img"
              />
              <img
                src={info3}
                alt="img"
              />
              <i className="icon fa-solid fa-plus ml-2"></i>
            </div>
            <div className="counter-box">
              <h4 className="count-box">
                <span className="count-text"><CounterUp end={counters[0].value} /></span>k+
              </h4>
              <div className="text2">Customers Word.</div>
            </div>
          </div>
          <div className="text">
            There are many variations of passages available the majority have
            suffered alteration in some form, by injected of text.
          </div>
        </div>
        <div className="style-text">
          <img src={styleText} alt="style" />
        </div>
        <div className="banner-image tm-gsap-img-parallax">
          <img
            src={bannerMain}
            alt="banner"
            className="mx-auto"
          />
        </div>
      </div>
    </section>
  );
}