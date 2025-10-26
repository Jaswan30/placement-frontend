import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="tit">Welcome to College Placement Portal!!</h1>

        <div className="card-wrapper">
          <div className="card">
            <h3>Student Section</h3>
            <p>Students can log in, register, and apply for placement drives easily.</p>
            <Link to="/student-login" className="go-btn">
              Go
            </Link>
          </div>

          <div className="card">
            <h3>Admin Section</h3>
            <p>Admin can manage student records, add or delete data efficiently.</p>
            <Link to="/admin-login" className="go-btn">
              Go
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
