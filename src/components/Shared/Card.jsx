import React from "react";
import { Link } from "react-router-dom";
import "./Card.css";

const Card = ({ title, text, link }) => {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{text}</p>
      <Link to={link} className="card-btn">Go</Link>
    </div>
  );
};

export default Card;
