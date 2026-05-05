import React from "react";
import { Link } from "react-router-dom";
import team1 from "../assets/images/resource/team2-4.jpg";
import team2 from "../assets/images/resource/team2-1.jpg";
import team3 from "../assets/images/resource/team2-3.jpg";

const teamData = [
  {
    id: 1,
    name: "James David",
    role: "CEO & Founder",
    image: team1,
  },
  {
    id: 2,
    name: "Brenda C. Janet",
    role: "CEO & Founder",
    image: team2,
  },
  {
    id: 3,
    name: "Martin Carlos",
    role: "Lead Designer",
    image: team3,
  },
];

export default function TeamSection() {
  return (
    <section className="team-wrapper pt-120 pb-90">
      <div className="md-container">
        <div className="row">
          {teamData.map((member) => (
            <div className="col-xl-4 col-md-6" key={member.id}>
              <div className="team-block-layout2">
                <div className="inner-block">
                  <div className="image-box">
                    <Link to="/page-team-details">
                      <img src={member.image} alt={member.name} />
                    </Link>
                  </div>
                  <div className="content-box">
                    <div className="inner-box">
                      <div className="info-box">
                        <h4 className="title">
                          <Link to="/page-team-details">{member.name}</Link>
                        </h4>
                        <div className="designation">{member.role}</div>
                      </div>
                      <ul className="social-icon">
                        <li>
                          <Link to="#">
                            <i className="fab fa-facebook-f"></i>
                          </Link>
                        </li>
                        <li>
                          <Link to="#">
                            <i className="fab fa-linkedin-in"></i>
                          </Link>
                        </li>
                        <li>
                          <Link to="#">
                            <i className="fa-brands fa-instagram"></i>
                          </Link>
                        </li>
                      </ul>
                    </div>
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