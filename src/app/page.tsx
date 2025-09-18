import React from "react";

const HomePage = () => {
  return (
    <div style={{ padding: "30px", fontFamily: "Arial, sans-serif" }}>
      <h2>🏠 Welcome to Greenfield School</h2>
      <img
        src="/school.jpg"
        alt="Greenfield School Building"
        style={{
          width: "50%",
          maxWidth: "500px",
          height: "auto",
          borderRadius: "12px",
          margin: "20px 0",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        }}
      />
      <p>
        Greenfield School is a place where learning goes beyond textbooks. We
        believe in nurturing curiosity, encouraging creativity, and building strong
        values. Our mission is to create an environment where every student can
        reach their full potential.
      </p>
    </div>
  );
};

export default HomePage;
