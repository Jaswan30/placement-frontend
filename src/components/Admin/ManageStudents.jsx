import React, { useState, useEffect } from "react";
import axios from "axios";


const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const backend = process.env.REACT_APP_BACKEND;

  const fetchStudents = async () => {
    const res = await axios.get(`${backend}/api/student/all`);
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="student-section">
      <h3>Registered Students</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll No</th>
            <th>Email</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.rollNo}</td>
              <td>{s.email}</td>
              <td>{s.registrationStatus}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageStudents;
