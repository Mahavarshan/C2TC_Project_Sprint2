import React from 'react';
import './CollegeList.css';

const CollegeList = ({ colleges, fetchColleges, setEditingCollege }) => {

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/college/${id}`, { method: 'DELETE' });
      fetchColleges(); // Refresh the list after deleting
    } catch (error) {
      console.error('Error deleting college:', error);
    }
  };

  return (
    <div className="college-list-container">
      <h2>College Records</h2>
      {colleges.length === 0 ? (
        <p className="no-data">No colleges available. Add one using the form above.</p>
      ) : (
        <div className="college-grid">
          {colleges.map((college) => (
            <div key={college.collegeId} className="college-card">
              <div className="college-details">
                <h3>{college.collegeName}</h3>
                <p><strong>ID:</strong> {college.collegeId}</p>
                <p><strong>Email:</strong> {college.officialEmail}</p>
                <p><strong>Placement Officer:</strong> {college.placementOfficer}</p>
                <p><strong>Years:</strong> {college.years}</p>
                <p><strong>Aggregated:</strong> {college.aggregated ? 'Yes' : 'No'}</p>
              </div>
              <div className="card-buttons">
                <button className="edit-btn" onClick={() => setEditingCollege(college)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => handleDelete(college.collegeId)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CollegeList;