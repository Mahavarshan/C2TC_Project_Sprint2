import React, { useState, useEffect } from 'react';
import './App.css';
import CollegeForm from './components/CollegeForm';
import CollegeList from './components/CollegeList';

const App = () => {
  const [colleges, setColleges] = useState([]);
  const [editingCollege, setEditingCollege] = useState(null);

  // This function fetches all college records from the backend.
  const fetchColleges = async () => {
    try {
      // Ensure your backend endpoint for getting all colleges is correct.
      // I'm assuming it's '/college' based on typical REST conventions.
      const response = await fetch('http://localhost:8080/college');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      setColleges(data);
    } catch (error) {
      console.error('Error fetching colleges:', error);
    }
  };

  // The useEffect hook calls fetchColleges() once when the component mounts.
  useEffect(() => {
    fetchColleges();
  }, []);

  return (
    <div className="App">
      <h1>College Management System 🎓</h1>
      <CollegeForm
        fetchColleges={fetchColleges}
        editingCollege={editingCollege}
        setEditingCollege={setEditingCollege}
      />
      <CollegeList
        colleges={colleges}
        fetchColleges={fetchColleges}
        setEditingCollege={setEditingCollege}
      />
    </div>
  );
};

export default App;