import React from "react";
import "./Robot.css";

const Robot = () => {
  return (
    <div className="robot">
      <div className="head">
        <div className="face">
          <div className="eyes">
            <span></span>
            <span></span>
          </div>
          <div className="smile"></div>
        </div>
        <div className="antenna"></div>
      </div>

      <div className="body">
        <div className="core"></div>
      </div>

      <div className="arms">
        <div className="arm left"></div>
        <div className="arm right"></div>
      </div>

      <div className="legs">
        <div className="leg"></div>
        <div className="leg"></div>
      </div>
    </div>
  );
};

export default Robot;