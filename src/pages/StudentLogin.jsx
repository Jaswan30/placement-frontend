import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";

const API_URL = process.env.REACT_APP_API_URL;
const API = axios.create({ baseURL: API_URL });

const StudentLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("student@gmail.com");
  const [password, setPassword] = useState("12345");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await API.post("/auth/login", { email, password });
      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("userRole", user.role);
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") navigate("/admin-dashboard", { replace: true });
      else navigate("/student-dashboard", { replace: true });
    } catch (err) {
      const msg = err?.response?.data?.message || "Login failed";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Student Login</h2>
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
          </div>
          <div className="input-group">
            <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" required />
          </div>
          <button type="submit" disabled={loading}>{loading ? "..." : "Login"}</button>
        </form>
        <p style={{ marginTop: 12 }}>Note: New accounts must be created by an admin.</p>
      </div>
    </div>
  );
};

export default StudentLogin;
