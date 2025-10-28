import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function SubjectView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchSubject = useCallback(async () => {
    try {
      const response = await axios.get(`https://subject-allocation-system-backend.onrender.com/api/subjects/${id}`);
      setSubject(response.data);
    } catch (error) {
      alert('Error fetching subject: ' + error.message);
      navigate('/');
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  useEffect(() => {
    fetchSubject();
  }, [fetchSubject]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!subject) {
    return null;
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card shadow">
          <div className="card-header bg-info text-white">
            <h3 className="mb-0">Subject Details</h3>
          </div>
          <div className="card-body">
            <table className="table table-bordered">
              <tbody>
                <tr>
                  <th width="30%">Subject Code</th>
                  <td>{subject.subjectCode}</td>
                </tr>
                <tr>
                  <th>Subject Name</th>
                  <td>{subject.subjectName}</td>
                </tr>
                <tr>
                  <th>Credits</th>
                  <td>{subject.credits}</td>
                </tr>
                <tr>
                  <th>Faculty</th>
                  <td>{subject.faculty}</td>
                </tr>
                <tr>
                  <th>Semester</th>
                  <td>{subject.semester}</td>
                </tr>
              </tbody>
            </table>

            <div className="d-flex gap-2 mt-3">
              <Link to={`/edit/${subject.id}`} className="btn btn-warning">
                Edit Subject
              </Link>
              <button 
                className="btn btn-secondary"
                onClick={() => navigate('/')}
              >
                Back to List
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubjectView;