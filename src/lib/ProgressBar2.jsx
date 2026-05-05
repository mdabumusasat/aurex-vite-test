import React, { useEffect, useState } from "react";

const ProgressBar2 = ({ targetPercentage = 0 }) => {
  const [percentage, setPercentage] = useState(0);
  const animationDuration = 3000;

  useEffect(() => {
    let current = 0;

    const increment = targetPercentage / (animationDuration / 10);

    const interval = setInterval(() => {
      current += increment;

      if (current >= targetPercentage) {
        current = targetPercentage;
        clearInterval(interval);
      }

      setPercentage(Math.floor(current));
    }, 10);

    return () => clearInterval(interval);
  }, [targetPercentage]);

  return (
    <div className="bar">
      <div
        className="bar-inner counted"
        style={{ width: `${percentage}%` }}
      >
        <div className="count-text">{percentage}%</div>
      </div>
    </div>
  );
};

export default ProgressBar2;