import React from "react";
import { Link } from "react-router-dom";
import bgShape from "../../assets/images/icons/project1-bg1.png";
import shape8 from "../../assets/images/icons/shape8.png";
import subTitleIcon from "../../assets/images/icons/sub-title1.png";
import arrowIcon from "../../assets/images/icons/arrow-icon2.png";
import project1 from "../../assets/images/resource/project1-1.jpg";
import project2 from "../../assets/images/resource/project1-2.jpg";
import project3 from "../../assets/images/resource/project1-3.jpg";
import project4 from "../../assets/images/resource/project1-4.jpg";

export default function ProjectsSection() {
  return (
    <section className="projects-section pb-60">
      <div className="bg-shape bg">
        <img src={bgShape} alt="bg" />
      </div>
      <div className="shape1">
        <img src={shape8} alt="shape" />
      </div>
      <div className="container">
        <div className="sec-title-box">
          <div className="sec-title mb-0">
            <div className="sub-title">
              <div className="icon-img animation__rotateX">
                <img src={subTitleIcon} alt="icon" />
              </div>
              Our Projects
            </div>
            <h2 className="title">
              Crafting Brands That <br />
              Shape The Future
            </h2>
          </div>
          <Link to="/page-service-details" className="btn-style-three">
            <img src={arrowIcon} alt="arrow" />
            View All Project
          </Link>
        </div>
        <div className="row">
          <div className="project-block col-lg-6">
            <div className="inner-box">
              <div className="image-box">
                <div className="image">
                  <Link to="/page-project-details">
                    <img src={project1} alt="project" />
                    <img src={project1} alt="project" />
                  </Link>
                </div>
              </div>
              <div className="content-box">
                <div className="text">Marketing</div>
                <h4 className="title">
                  <Link to="/page-project-details">
                    Busy-net Traffic Grow
                  </Link>
                </h4>
              </div>
            </div>
          </div>
          <div className="project-block col-xl-5 offset-xl-1 col-lg-6">
            <div className="inner-box">
              <div className="image-box">
                <div className="image">
                  <Link to="/page-project-details">
                    <img src={project2} alt="project" />
                    <img src={project2} alt="project" />
                  </Link>
                </div>
              </div>

              <div className="content-box">
                <div className="text">branding</div>
                <h4 className="title">
                  <Link to="/page-project-details">
                    Performance Builder
                  </Link>
                </h4>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="project-block col-xl-5 col-lg-6">
            <div className="inner-box">
              <div className="image-box">
                <div className="image">
                  <Link to="/page-project-details">
                    <img src={project3} alt="project" />
                    <img src={project3} alt="project" />
                  </Link>
                </div>
              </div>

              <div className="content-box">
                <div className="text">ui/ux design</div>
                <h4 className="title">
                  <Link to="/page-project-details">
                    Organic Viewers Recorder
                  </Link>
                </h4>
              </div>
            </div>
          </div>

          {/* Project 4 */}
          <div className="project-block col-lg-6 offset-xl-1">
            <div className="inner-box">
              <div className="image-box">
                <div className="image">
                  <Link to="/page-project-details">
                    <img src={project4} alt="project" />
                    <img src={project4} alt="project" />
                  </Link>
                </div>
              </div>

              <div className="content-box">
                <div className="text">Marketing</div>
                <h4 className="title">
                  <Link to="/page-project-details">
                    Marketing Asset Kakroll
                  </Link>
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}