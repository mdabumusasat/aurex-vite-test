import React from "react";
import { Link } from "react-router-dom";
import TeamsImage1 from "../../assets/images/resource/team2-1.jpg";
import TeamsImage2 from "../../assets/images/resource/team2-2.jpg";
import TeamsImage3 from "../../assets/images/resource/team2-3.jpg";
import TeamsImage4 from "../../assets/images/resource/team2-4.jpg";
import TeamsIconImage from "../../assets/images/icons/sub-title1.png";

const teamMembers = [
  {
    id: 1,
    name: "James David",
    role: "CEO & Founder",
    image: TeamsImage4,
  },
  {
    id: 2,
    name: "Brenda C. Janet",
    role: "CEO & Founder",
    image: TeamsImage1,
  },
  {
    id: 3,
    name: "Martin Carlos",
    role: "Lead Designer",
    image: TeamsImage3,
  },
  {
    id: 4,
    name: "Garry J. Coburn",
    role: "Project Manager",
    image: TeamsImage2,
  },
];

export default function TeamSectionLayout2() {
  return (
    <section className="teams-section-layout2">
      <div className="container">
        <div className="sec-title text-center">
          <div className="sub-title">
            <div className="icon-img">
              <img
                src={TeamsIconImage}
                alt="icon"
              />
            </div>
            our expert team
          </div>
          <h2 className="title">
            Meet the talented squad <br /> behind the creativity
          </h2>
        </div>
        <div className="row">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="col-xxl-3 col-lg-6">
              <div className="team-block-layout2">
                <div className="inner-block">
                  <div className="image-box">
                    <Link to="/page-team-details">
                      <img
                        src={member.image}
                        alt={member.name}
                      />
                    </Link>
                  </div>
                  <div className="content-box">
                    <div className="inner-box">
                      <div className="info-box">
                        <h4 className="title">
                          <Link to="/page-team-details">
                            {member.name}
                          </Link>
                        </h4>
                        <div className="designation">
                          {member.role}
                        </div>
                      </div>
                      <ul className="social-icon">
                        <li>
                          <Link to="#"><i className="fab fa-facebook-f"></i></Link>
                        </li>
                        <li>
                          <Link to="#"><i className="fab fa-linkedin-in"></i></Link>
                        </li>
                        <li>
                          <Link to="#"><i className="fa-brands fa-instagram"></i></Link>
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