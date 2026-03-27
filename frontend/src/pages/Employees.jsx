import React, { useState, useEffect } from 'react';
import { employeeAPI } from '../api';
import '../styles/Employees.css';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    employeeAPI.getAll()
      .then(res => setEmployees(res.data.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="employees-page">
      <div className="employees-header">
        <h1>Our Team</h1>
        <p>Meet the dedicated professionals at Abu Bakar Traders</p>
      </div>

      <div className="employees-container">
        {loading ? (
          <p className="loading">Loading team members...</p>
        ) : employees.length > 0 ? (
          <div className="employees-grid">
            {employees.map(employee => (
              <div key={employee._id} className="employee-card">
                <div className="employee-image">
                  {employee.image ? (
                    <img src={employee.image} alt={employee.name} />
                  ) : (
                    <div className="placeholder-image">{employee.name[0]}</div>
                  )}
                </div>
                <div className="employee-info">
                  <h3>{employee.name}</h3>
                  <p className="position">{employee.position}</p>
                  <p className="department">{employee.department}</p>
                  
                  {employee.bio && (
                    <p className="bio">{employee.bio}</p>
                  )}

                  <div className="contact-info">
                    <a href={`mailto:${employee.email}`}>{employee.email}</a>
                    <a href={`tel:${employee.phone}`}>{employee.phone}</a>
                  </div>

                  {employee.joinDate && (
                    <p className="join-date">
                      Joined: {new Date(employee.joinDate).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-employees">No team members found</p>
        )}
      </div>
    </div>
  );
}
