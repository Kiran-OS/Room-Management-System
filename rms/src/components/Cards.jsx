import React from "react";
import { useNavigate } from "react-router-dom";

const Cards = ({ title,nav }) => {
  const navigate = useNavigate();


  const cardStyle = {
    width: "350px",
    height: "150px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "10px",
    borderRadius: "12px",
    color: "#fff",
    fontFamily: "Arial, sans-serif",
    fontSize: "1rem",
    textAlign: "center",
    padding: "1rem",
    overflow: "hidden",
    cursor: "pointer", // pointer cursor
    background: "linear-gradient(145deg, #2a2a2a, #383838)",
    border: "2px solid oklch(96.7% 0.003 264.542)",
    transition: "all 0.3s ease"
  };

  return (
    <>
      {/* Hover animation using @keyframes */}
      <style>
        {`
          @keyframes pointerHover {
            0% { transform: scale(1); }
            50% { transform: scale(1.05) rotate(1deg); }
            100% { transform: scale(1); }
          }

          .pointer-card:hover {
            animation: pointerHover 0.5s ease forwards;
            box-shadow: 0 0 15px #646cff50;
          }
        `}
      </style>

      <div className="pointer-card" style={cardStyle}  onClick={() => navigate(nav)}>
        <h1 style={{ color: "white", fontFamily: "sans-serif", fontWeight: "bold" }}>
          {title}
        </h1>
      </div>
    </>
  );
};

export default Cards;