import React, { useState, useEffect } from "react";
import axios from "axios";


const AddCompanyLink = () => {
  const backend = process.env.REACT_APP_BACKEND;
  const [company, setCompany] = useState({ name: "", link: "" });
  const [list, setList] = useState([]);

  const fetchCompanies = async () => {
    const res = await axios.get(`${backend}/api/admin/companies`);
    setList(res.data);
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(`${backend}/api/admin/add-company`, company);
    setCompany({ name: "", link: "" });
    fetchCompanies();
  };

  return (
    <div className="company-section">
      <h3>Add New Company</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Company Name"
          value={company.name}
          onChange={(e) => setCompany({ ...company, name: e.target.value })}
        />
        <input
          type="url"
          placeholder="Application Link"
          value={company.link}
          onChange={(e) => setCompany({ ...company, link: e.target.value })}
        />
        <button type="submit">Add</button>
      </form>

      <h4>Company List</h4>
      <ul>
        {list.map((c) => (
          <li key={c._id}>
            <a href={c.link} target="_blank" rel="noreferrer">
              {c.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AddCompanyLink;
