import React from "react";
import { Link } from "react-router-dom";
import shape15 from "../../assets/images/icons/shape15.png";
import subTitleIcon from "../../assets/images/icons/sub-title1.png";
import quoteIcon from "../../assets/images/icons/quote-icon.png";
import testi1 from "../../assets/images/resource/testi1-1.jpg";
import testi2 from "../../assets/images/resource/testi1-2.jpg";
import testi3 from "../../assets/images/resource/testi1-3.jpg";
import testi4 from "../../assets/images/resource/testi1-4.jpg";

const testimonials = [
  {
    name: "David Brayan",
    role: "CO Founder",
    image: testi1,
  },
  {
    name: "Brenda Janet",
    role: "Business Owner",
    image: testi2,
  },
  {
    name: "Martin Carlos",
    role: "Senior Manager",
    image: testi3,
  },
  {
    name: "Garry Comburn",
    role: "UI Designer",
    image: testi4,
  },
];

export default function TestimonialSection() {
  return (
    <section className="testimonial-section">
      <div className="shape1 bounce-x">
        <img src={shape15} alt="shape" />
      </div>

      <div className="outer-box">
        <div className="sec-title text-center">
          <div className="sub-title">
            <div className="icon-img animation__rotateX">
              <img src={subTitleIcon} alt="icon" />
            </div>
            Rating & Reviews
          </div>

          <h2 className="title">
            What Our Happy clients <br />
            say about us.
          </h2>
        </div>

        <div className="row">
          {testimonials.map((item, index) => (
            <div className="col-xxl-3 col-xl-4 col-lg-6" key={index}>
              <div className="testimonial-block">
                <div className="inner-box">
                  <div className="content-box">
                    <div className="review">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className="fas fa-star"></i>
                      ))}
                    </div>

                    <div className="text">
                      They aren’t created by chance, nor are the fruit of
                      inspiration. Products that matter are the end result of a
                      deep ideation and implementation process.
                    </div>
                  </div>

                  <div className="author-info">
                    <div className="info-box">
                      <figure className="thumb">
                        <img src={item.image} alt={item.name} />
                      </figure>

                      <div className="info">
                        <h5 className="name">{item.name}</h5>
                        <span className="designation">{item.role}</span>
                      </div>
                    </div>

                    <span className="quote-icon">
                      <img src={quoteIcon} alt="quote" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}