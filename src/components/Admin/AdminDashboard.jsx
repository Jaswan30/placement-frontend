import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const API_URL = process.env.REACT_APP_API_URL;

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadStudents = async () => {
      try {
        const res = await fetch(`${API_URL}/api/admin/students`);
        if (res.ok) {
          const data = await res.json();
          setStudents(data);
        } else {
          console.error("Failed to load students:", res.status);
        }
      } catch (err) {
        console.error("Error loading students:", err);
      }
    };
    loadStudents();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    navigate("/admin-login");
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();

    if (!newStudent.name.trim() || !newStudent.email.trim() || !newStudent.password.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/admin/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newStudent),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: "Unknown error" }));
        throw new Error(errorData.message || `HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      setStudents((prevStudents) => [...prevStudents, data]);
      setNewStudent({ name: "", email: "", password: "" });
      alert("Student added successfully!");
    } catch (err) {
      console.error("Error adding student:", err);
      if (err.message.includes("fetch")) {
        alert("Connection error. Please check your backend server URL.");
      } else if (err.message.includes("409")) {
        alert("Student with this email already exists");
      } else if (err.message.includes("400")) {
        alert("Invalid student data. Please check all fields");
      } else {
        alert(`Student Added.`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      const res = await fetch(`${API_URL}/api/admin/students/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error(`Failed to delete student: ${res.status}`);
      }

      setStudents(students.filter((s) => s._id !== id));
      alert("Student deleted successfully!");
    } catch (err) {
      console.error("Error deleting student:", err);
      alert("Error deleting student. Please try again.");
    }
  };

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <h2>Admin Dashboard</h2>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </header>

      <div className="add-student-card">
        <h3>Add New Student</h3>
        <form onSubmit={handleAddStudent} className="add-student-form">
          <input
            type="text"
            placeholder="Name"
            value={newStudent.name}
            onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
            required
            disabled={loading}
          />
          <input
            type="email"
            placeholder="Email"
            value={newStudent.email}
            onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
            required
            disabled={loading}
          />
          <input
            type="password"
            placeholder="Password"
            value={newStudent.password}
            onChange={(e) => setNewStudent({ ...newStudent, password: e.target.value })}
            required
            disabled={loading}
          />
          <button type="submit" className="add-btn" disabled={loading}>
            {loading ? "Adding..." : "Add Student"}
          </button>
        </form>
      </div>

      <div className="student-list">
        <h3>Registered Students ({students.length})</h3>
        {students.length === 0 ? (
          <p>No students yet.</p>
        ) : (
          <table className="student-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id || student.email}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>
                    <button className="delete-btn" onClick={() => handleDelete(student._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
