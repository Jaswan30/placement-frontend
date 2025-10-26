import React, { useState } from "react";

const API_URL = process.env.REACT_APP_API_URL;

const AddStudent = () => {
  const [student, setStudent] = useState({ name: "", age: "", course: "" });

  const handleChange = (e) => setStudent({ ...student, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/api/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student),
      });
      const data = await response.json();
      console.log(data);
      alert("Student added successfully!");
      setStudent({ name: "", age: "", course: "" });
    } catch (error) {
      console.error(error);
      alert("Unknown error occurred");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" value={student.name} onChange={handleChange} required />
        <br />
        <input type="number" name="age" placeholder="Age" value={student.age} onChange={handleChange} required />
        <br />
        <input type="text" name="course" placeholder="Course" value={student.course} onChange={handleChange} required />
        <br />
        <button type="submit">Add Student</button>
      </form>
    </div>
  );
};

export default AddStudent;
