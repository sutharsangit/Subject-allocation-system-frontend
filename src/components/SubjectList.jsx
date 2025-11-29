import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function SubjectList() {
  const [subjects, setSubjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const response = await axios.get('https://subject-allocation-system-backend.onrender.com/api/subjects');
      setSubjects(response.data);
    } catch (error) {
      alert('Error fetching subjects: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this subject?')) {
      try {
        await axios.delete(`https://subject-allocation-system-backend.onrender.com/api/subjects/${id}`);
        alert('Subject deleted successfully!');
        fetchSubjects();
      } catch (error) {
        alert('Error deleting subject: ' + error.message);
      }
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      fetchSubjects();
      return;
    }

    try {
      const response = await axios.get(`https://subject-allocation-system-backend.onrender.com/api/subjects/search/${searchQuery}`);
      setSubjects(response.data);
    } catch (error) {
      alert('Error searching subjects: ' + error.message);
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Subject List</h2>
        <Link to="/add" className="btn btn-primary">
          Add New Subject
        </Link>
      </div>

      {/* Search Bar */}
      <div className="card mb-4">
        <div className="card-body">
          <div className="row g-2">
            <div className="col-md-10">
              <input
                type="text"
                className="form-control"
                placeholder="Search by code, name, or faculty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <div className="col-md-2">
              <button 
                className="btn btn-primary w-100"
                onClick={handleSearch}
              >
                Search
              </button>
            </div>
          </div>
          {searchQuery && (
            <button 
              className="btn btn-link btn-sm mt-2 p-0"
              onClick={() => {
                setSearchQuery('');
                fetchSubjects();
              }}
            >
              Clear Search
            </button>
          )}
        </div>
      </div>

      {/* Subjects Table */}
      {subjects.length === 0 ? (
        <div className="alert alert-info">
          No subjects found. Add a new subject to get started!
        </div>
      ) : (
        <div className="card shadow">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead className="table-light">
                  <tr>
                    <th>Code</th>
                    <th>Subject Name</th>
                    <th>Credits</th>
                    <th>Faculty</th>
                    <th>Semester</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {subjects.map((subject) => (
                    <tr key={subject.id}>
                      <td>{subject.subjectCode}</td>
                      <td>{subject.subjectName}</td>
                      <td>{subject.credits}</td>
                      <td>{subject.faculty}</td>
                      <td>{subject.semester}</td>
                      <td>
                        <div className="btn-group" role="group">
                          <Link
                            to={`/view/${subject.id}`}
                            className="btn btn-sm btn-info"
                          >
                            View
                          </Link>
                          <Link
                            to={`/edit/${subject.id}`}
                            className="btn btn-sm btn-warning"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => handleDelete(subject.id)}
                            className="btn btn-sm btn-danger"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SubjectList;