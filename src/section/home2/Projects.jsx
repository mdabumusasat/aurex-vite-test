import React from "react";
import { Link } from "react-router-dom";
import project1 from "../../assets/images/resource/project2-1.jpg";
import project2 from "../../assets/images/resource/project2-2.jpg";
import project3 from "../../assets/images/resource/project2-3.jpg";
import project4 from "../../assets/images/resource/project2-4.jpg";

const projects = [
  {
    id: 1,
    title: "Busy-net Traffic Grow",
    category: "Marketing",
    image: project1,
    className: "col-xxl-4 col-xl-6 col-lg-6 offset-xxl-1",
  },
  {
    id: 2,
    title: "Behind Creta UX",
    category: "Marketing",
    image: project2,
    className: "col-lg-6 offset-xxl-1",
  },
  {
    id: 3,
    title: "Product Advertisement",
    category: "Marketing",
    image: project3,
    className: "col-lg-6",
  },
  {
    id: 4,
    title: "Digital Branding",
    category: "Marketing",
    image: project4,
    className: "col-xxl-4 col-xl-6 col-lg-6 offset-xxl-1",
  },
];

export default function ProjectsSectionLayout2() {
  return (
    <section className="projects-section-layout2 pt-100 pb-90">
      <div className="container">
        <div className="sec-title text-center">
          <h1 className="title">Featured <br />Work</h1>
          <div className="sec-icon">
            <Link to="/page-projects">
              <i className="fa-solid fa-arrow-down"></i>
            </Link>
          </div>
          <div className="text">
            We create innovative and purposeful designs that not only capture attention
            <br />but also drive meaningful results.
          </div>
        </div>
        <div className="outer-box">
          <div className="row align-items-center">
            {projects.slice(0, 2).map((item) => (
              <div className={`project-block-layout2 ${item.className}`} key={item.id}>
                <div className="inner-box">
                  <div className="image-box">
                    <div className="image">
                      <Link to="/page-project-details">
                        <img src={item.image} alt={item.title} />
                        <img src={item.image} alt={item.title} />
                      </Link>
                    </div>
                  </div>
                  <div className="content-box">
                    <div className="text">{item.category}</div>
                    <h4 className="title">
                      <Link to="/page-project-details">{item.title}</Link>
                    </h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="outer-box2">
          <div className="row align-items-center">
            {projects.slice(2).map((item) => (
              <div className={`project-block-layout2 ${item.className}`} key={item.id}>
                <div className="inner-box">
                  <div className="image-box">
                    <div className="image">
                      <Link to="/page-project-details">
                        <img src={item.image} alt={item.title} />
                        <img src={item.image} alt={item.title} />
                      </Link>
                    </div>
                  </div>
                  <div className="content-box">
                    <div className="text">{item.category}</div>
                    <h4 className="title">
                      <Link to="/page-project-details">{item.title}</Link>
                    </h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}