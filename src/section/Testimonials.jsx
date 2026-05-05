import React from "react";
import testi1 from "../assets/images/resource/testi1-1.jpg";
import testi2 from "../assets/images/resource/testi1-2.jpg";
import testi3 from "../assets/images/resource/testi1-3.jpg";
import testi4 from "../assets/images/resource/testi1-4.jpg";
import quoteIcon from "../assets/images/icons/quote-icon.png";

const testimonials = [
  {
    id: 1,
    name: "David Brayan",
    designation: "CO Founder",
    image: testi1,
  },
  {
    id: 2,
    name: "Brenda Janet",
    designation: "Business Owner",
    image: testi2,
  },
  {
    id: 3,
    name: "Martin Carlos",
    designation: "Senior Manager",
    image: testi3,
  },
  {
    id: 4,
    name: "Garry Comburn",
    designation: "UI Designer",
    image: testi4,
  },
];

export default function TestimonialSection() {
  return (
    <section className="testimonial-section pt-120 pb-90">
      <div className="container">
        <div className="row">
          {testimonials.map((item) => (
            <div className="col-xxl-3 col-xl-4 col-lg-6" key={item.id}>
              <div className="testimonial-block">
                <div className="inner-box">
                  <div className="content-box">
                    <div className="review">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <i className="fas fa-star" key={i}></i>
                      ))}
                    </div>
                    <div className="text">
                      They aren’t created by chance, nor are the fruit of inspiration.
                      Products that matter are the end result of a hidden process of ideation
                      and implementation.
                    </div>
                  </div>
                  <div className="author-info">
                    <div className="info-box">
                      <figure className="thumb">
                        <img
                          src={item.image}
                          alt={item.name}
                        />
                      </figure>
                      <div className="info">
                        <h5 className="name">{item.name}</h5>
                        <span className="designation">{item.designation}</span>
                      </div>
                    </div>
                    <span className="quote-icon">
                      <img src={quoteIcon} alt="quote icon" />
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