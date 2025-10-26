import React, { useState, useEffect } from "react";
import "./StudentDashboard.css";

const StudentDashboard = () => {
  const placements = [
    {
      id: 1,
      company: "Google",
      role: "Software Engineer",
      date: "2025-11-15",
      location: "Bangalore",
    },
    {
      id: 2,
      company: "Infosys",
      role: "System Engineer",
      date: "2025-11-20",
      location: "Hyderabad",
    },
    {
      id: 3,
      company: "TCS",
      role: "Data Analyst",
      date: "2025-11-25",
      location: "Chennai",
    },
  ];

  const [selectedCompany, setSelectedCompany] = useState(null);
  
 
  const [registeredDrives, setRegisteredDrives] = useState(() => {
    const savedDrives = localStorage.getItem("studentRegisteredDrives");
    return savedDrives ? JSON.parse(savedDrives) : [];
  });
  
  const [formData, setFormData] = useState({
    name: "",
    rollno: "",
    email: "",
    resume: null,
  });

  useEffect(() => {
    localStorage.setItem("studentRegisteredDrives", JSON.stringify(registeredDrives));
  }, [registeredDrives]);

  const handleApply = (company) => {
    setSelectedCompany(company);
  };

  const handleSubmit = (e, companyId) => {
    e.preventDefault();
    

    
    alert(`Application submitted for ${selectedCompany}`);
    
   
    setRegisteredDrives((prevDrives) => [...prevDrives, companyId]); 

   
    setSelectedCompany(null);
    setFormData({ name: "", rollno: "", email: "", resume: null });
  };
  
  const isRegistered = (companyId) => {
    return registeredDrives.includes(companyId);
  };

  return (
    <div className="dashboard">
      <h2>Available Placement Drives</h2>
      <div className="card-grid">
        {placements.map((p) => (
          <div className="placement-card" key={p.id}>
            <h3>{p.company}</h3>
            <p><strong>Role:</strong> {p.role}</p>
            <p><strong>Date:</strong> {p.date}</p>
            <p><strong>Location:</strong> {p.location}</p>
            
            
            {isRegistered(p.id) ? (
              <button className="registered-btn" disabled>Registered</button>
            ) : (
              <button onClick={() => handleApply(p.company)}>Apply</button>
            )}
            
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedCompany && (
        <div className="modal">
          <div className="modal-content">
            <h3>Apply for {selectedCompany}</h3>
            
            <form onSubmit={(e) => handleSubmit(e, placements.find(p => p.company === selectedCompany).id)} className="apply-form">
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Roll Number"
                value={formData.rollno}
                onChange={(e) =>
                  setFormData({ ...formData, rollno: e.target.value })
                }
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) =>
                  setFormData({ ...formData, resume: e.target.files[0] })
                }
                required
              />
              <div className="form-buttons">
                <button type="submit">Submit</button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setSelectedCompany(null)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;