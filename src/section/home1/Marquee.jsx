import React from "react";
import marqueeIcon from "../../assets/images/icons/marquee1.png";

export default function MarqueeSection() {
  return (
    <div className="marquee-section">
      <div className="marquee">
        {/* Group 1 */}
        <div className="marquee-group">
          <div className="text">Web design</div>

          <div className="marquee-icon">
            <img src={marqueeIcon} alt="icon" />
          </div>

          <div className="text">Project & Product Consulting</div>

          <div className="marquee-icon">
            <img src={marqueeIcon} alt="icon" />
          </div>

          <div className="text">Mobile App Development</div>

          <div className="marquee-icon">
            <img src={marqueeIcon} alt="icon" />
          </div>

          <div className="text">Development</div>

          <div className="marquee-icon">
            <img src={marqueeIcon} alt="icon" />
          </div>
        </div>

        {/* Group 2 (duplicate for animation loop) */}
        <div className="marquee-group">
          <div className="text">Web design</div>

          <div className="marquee-icon">
            <img src={marqueeIcon} alt="icon" />
          </div>

          <div className="text">Project & Product Consulting</div>

          <div className="marquee-icon">
            <img src={marqueeIcon} alt="icon" />
          </div>

          <div className="text">Mobile App Development</div>

          <div className="marquee-icon">
            <img src={marqueeIcon} alt="icon" />
          </div>

          <div className="text">Development</div>

          <div className="marquee-icon">
            <img src={marqueeIcon} alt="icon" />
          </div>
        </div>
      </div>
    </div>
  );
}