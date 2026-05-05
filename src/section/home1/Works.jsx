import React, { useEffect, useState } from "react";
import skillsImg1 from "../../assets/images/resource/wa-sketch.png";
import skillsImg2 from "../../assets/images/resource/wa-photoshop.png";
import skillsImg3 from "../../assets/images/resource/wa-figma.png";
import skillsImg4 from "../../assets/images/resource/wa-invision.png";
import skillsImg5 from "../../assets/images/resource/wa-xd.png";
import skillsImg6 from "../../assets/images/resource/wa-Illustration.png";

const skills = [
  { title: "Sketch", icon: skillsImg1, percent: "90%" },
  { title: "Photoshop", icon: skillsImg2, percent: "80%" },
  { title: "Figma", icon: skillsImg3, percent: "90%" },
  { title: "Invision", icon: skillsImg4, percent: "90%" },
  { title: "XD", icon: skillsImg5, percent: "85%" },
  { title: "Illustration", icon: skillsImg6, percent: "75%" },
];

export default function WorkSection() {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [activeSkill, setActiveSkill] = useState("Figma");

  useEffect(() => {
    import("aos").then((AOS) => {
      AOS.default.init({
        once: true,
        duration: 1000,
      });
    });
  }, []);

  return (
    <section className="work-section pt-0 pb-80">
      <div className="outer-box">
        <div className="row gx-50">
          {skills.map((skill, index) => {
            const isHovered = hoveredSkill === skill.title;
            const isActive = activeSkill === skill.title && !hoveredSkill;

            return (
              <div
                key={skill.title}
                className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
                <div
                  className="work-block"
                  data-aos="fade-up"
                  data-aos-delay={200 + index * 100}
                  onMouseEnter={() => setHoveredSkill(skill.title)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  onClick={() => setActiveSkill(skill.title)}
                >
                  <div className="inner-block">
                    <div
                      className={`inner-box ${
                        isHovered || isActive ? "active" : ""
                      }`}
                    >
                      <span className="icon">
                        <img
                          src={`${skill.icon}`}
                          alt={skill.title}
                        />
                      </span>

                      <span className="count">{skill.percent}</span>
                      <div className="text">{skill.title}</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}