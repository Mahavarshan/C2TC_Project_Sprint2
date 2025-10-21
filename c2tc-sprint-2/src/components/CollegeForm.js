import React, { useState, useEffect } from 'react';
import './CollegeForm.css';

const CollegeForm = ({ fetchColleges, editingCollege, setEditingCollege }) => {
  // State for each form field
  const [collegeId, setCollegeId] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [officialEmail, setOfficialEmail] = useState('');
  const [placementOfficer, setPlacementOfficer] = useState('');
  const [aggregated, setAggregated] = useState(false);
  const [years, setYears] = useState('');

  // When 'editingCollege' changes, populate the form with its data
  useEffect(() => {
    if (editingCollege) {
      setCollegeId(editingCollege.collegeId);
      setCollegeName(editingCollege.collegeName);
      setOfficialEmail(editingCollege.officialEmail);
      setPlacementOfficer(editingCollege.placementOfficer);
      setAggregated(editingCollege.aggregated);
      setYears(editingCollege.years);
    } else {
      // Clear the form if we are not editing
      setCollegeId('');
      setCollegeName('');
      setOfficialEmail('');
      setPlacementOfficer('');
      setAggregated(false);
      setYears('');
    }
  }, [editingCollege]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const college = { collegeId, collegeName, officialEmail, placementOfficer, aggregated, years: parseInt(years, 10) };

    try {
      if (editingCollege) {
        // PUT request to update an existing college
        await fetch(`http://localhost:8080/college/${collegeId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(college),
        });
      } else {
        // POST request to add a new college
        await fetch('http://localhost:8080/college', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(college),
        });
      }

      // Refresh the college list, clear the editing state, and reset the form
      fetchColleges();
      setEditingCollege(null);
      setCollegeId('');
      setCollegeName('');
      setOfficialEmail('');
      setPlacementOfficer('');
      setAggregated(false);
      setYears('');
    } catch (error) {
      console.error('Error saving college:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingCollege ? 'Edit College' : 'Add New College'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={collegeId}
          onChange={(e) => setCollegeId(e.target.value)}
          placeholder="College ID"
          required
          disabled={!!editingCollege} // Disable ID field when editing
        />
        <input
          type="text"
          value={collegeName}
          onChange={(e) => setCollegeName(e.target.value)}
          placeholder="College Name"
          required
        />
        <input
          type="email"
          value={officialEmail}
          onChange={(e) => setOfficialEmail(e.target.value)}
          placeholder="Official Email"
          required
        />
        <input
          type="text"
          value={placementOfficer}
          onChange={(e) => setPlacementOfficer(e.target.value)}
          placeholder="Placement Officer"
          required
        />
        <input
          type="number"
          value={years}
          onChange={(e) => setYears(e.target.value)}
          placeholder="Years"
          required
        />
        <div className="checkbox-container">
            <label htmlFor="aggregated">Aggregated:</label>
            <input
            id="aggregated"
            type="checkbox"
            checked={aggregated}
            onChange={(e) => setAggregated(e.target.checked)}
            />
        </div>
        <button type="submit">{editingCollege ? 'Update College' : 'Add College'}</button>
      </form>
    </div>
  );
};

export default CollegeForm;