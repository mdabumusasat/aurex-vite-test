import React, { useState } from "react";
import { Link } from "react-router-dom";
import subTitleIcon from "../../assets/images/icons/sub-title1.png";
import arrowIcon from "../../assets/images/icons/arrow-icon2.png";
import serviceImg1 from "../../assets/images/resource/service1-1.jpg";

export default function ServiceSection() {
  const services = [
    {
      id: "01",
      title: "UI/UX Designer",
      image: serviceImg1,
      heading: "Crucial aspect of a digital services",
      text: "This includes writing HTML, CSS, and JavaScript code to create responsive layouts, navigation menus, forms, animations, and other user interface components.",
    },
    {
      id: "02",
      title: "Development",
      image: serviceImg1,
      heading: "Crucial aspect of a digital services",
      text: "This includes writing HTML, CSS, and JavaScript code to create responsive layouts, navigation menus, forms, animations, and other user interface components.",
    },
    {
      id: "03",
      title: "Marketing",
      image: serviceImg1,
      heading: "Crucial aspect of a digital services",
      text: "This includes writing HTML, CSS, and JavaScript code to create responsive layouts, navigation menus, forms, animations, and other user interface components.",
    },
    {
      id: "04",
      title: "SEO Services",
      image: serviceImg1,
      heading: "Crucial aspect of a digital services",
      text: "This includes writing HTML, CSS, and JavaScript code to create responsive layouts, navigation menus, forms, animations, and other user interface components.",
    },
    {
      id: "05",
      title: "Video Production",
      image: serviceImg1,
      heading: "Crucial aspect of a digital services",
      text: "This includes writing HTML, CSS, and JavaScript code to create responsive layouts, navigation menus, forms, animations, and other user interface components.",
    },
  ];

  const [activeService, setActiveService] = useState(services[0]);

  return (
    <section className="service-section">
      <div className="container">
        <div className="sec-title-box mb-0">
          <div className="sec-title2 mb-0">
            <div className="sub-title">
              <div className="icon-img animation__rotateX">
                <img src={subTitleIcon} alt="icon" />
              </div>
              What We provide
            </div>

            <h2 className="title">services</h2>
          </div>

          <Link to="/page-service-details" className="btn-style-three">
            <img src={arrowIcon} alt="arrow" />
            All Services
          </Link>
        </div>

        {services.map((item) => {
          const isActive = activeService.id === item.id;

          return (
            <div
              className={`service-block ${isActive ? "active" : ""}`}
              key={item.id}>
              <div
                className="inner-block"
                onClick={() => setActiveService(item)}
                style={{ cursor: "pointer" }}>
                <div className="title-box">
                  <div className="left">
                    <div className="number">{item.id}</div>
                    <div className="title">{item.title}</div>
                  </div>
                  <div className="icon">
                    <i className="fa-regular fa-arrow-right"></i>
                  </div>
                </div>
              </div>
              {isActive && (
              <div className="content-box">
                <div className="row align-items-center">
                  <div className="image-column col-xl-7 col-lg-6">
                    <div className="inner-column">
                      <figure className="image mb-0 overflow-hidden">
                        <Link to="/page-service-details">
                          <img src={item.image} alt={item.title} />
                        </Link>
                      </figure>
                    </div>
                  </div>
                  <div className="content-column col-lg-5">
                    <div className="inner-column">
                      <h2 className="title">{item.heading}</h2>
                      <div className="text">{item.text}</div>
                      <Link to="/page-service-details" className="theme-btn service-theme-btn"><i className="fa-solid fa-arrow-right"></i> Read More</Link>
                    </div>
                  </div>
                </div>
              </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}