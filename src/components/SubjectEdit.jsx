import React, { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function SubjectEdit() {
  const { id } = useParams();
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const navigate = useNavigate();

  const fetchSubject = useCallback(async () => {
    try {
      const response = await axios.get(`https://subject-allocation-system-backend.onrender.com/api/subjects/${id}`);
      const subject = response.data;
      
      setValue('subjectCode', subject.subjectCode);
      setValue('subjectName', subject.subjectName);
      setValue('credits', subject.credits);
      setValue('faculty', subject.faculty);
      setValue('semester', subject.semester);
    } catch (error) {
      alert('Error fetching subject: ' + error.message);
      navigate('/');
    } finally {
      setFetching(false);
    }
  }, [id, setValue, navigate]);

  useEffect(() => {
    fetchSubject();
  }, [fetchSubject]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await axios.put(`https://subject-allocation-system-backend.onrender.com/api/subjects/${id}`, data);
      alert('Subject updated successfully!');
      navigate('/');
    } catch (error) {
      alert('Error updating subject: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card shadow">
          <div className="card-header bg-warning text-dark">
            <h3 className="mb-0">Edit Subject</h3>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-3">
                <label className="form-label">Subject Code</label>
                <input
                  type="text"
                  className={`form-control ${errors.subjectCode ? 'is-invalid' : ''}`}
                  {...register('subjectCode', { required: 'Subject code is required' })}
                />
                {errors.subjectCode && (
                  <div className="invalid-feedback">{errors.subjectCode.message}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Subject Name</label>
                <input
                  type="text"
                  className={`form-control ${errors.subjectName ? 'is-invalid' : ''}`}
                  {...register('subjectName', { required: 'Subject name is required' })}
                />
                {errors.subjectName && (
                  <div className="invalid-feedback">{errors.subjectName.message}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Credits</label>
                <input
                  type="number"
                  className={`form-control ${errors.credits ? 'is-invalid' : ''}`}
                  {...register('credits', { 
                    required: 'Credits are required',
                    min: { value: 1, message: 'Credits must be at least 1' }
                  })}
                />
                {errors.credits && (
                  <div className="invalid-feedback">{errors.credits.message}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Faculty</label>
                <input
                  type="text"
                  className={`form-control ${errors.faculty ? 'is-invalid' : ''}`}
                  {...register('faculty', { required: 'Faculty name is required' })}
                />
                {errors.faculty && (
                  <div className="invalid-feedback">{errors.faculty.message}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Semester</label>
                <input
                  type="text"
                  className={`form-control ${errors.semester ? 'is-invalid' : ''}`}
                  {...register('semester', { required: 'Semester is required' })}
                />
                {errors.semester && (
                  <div className="invalid-feedback">{errors.semester.message}</div>
                )}
              </div>

              <div className="d-flex gap-2">
                <button 
                  type="submit" 
                  className="btn btn-warning"
                  disabled={loading}
                >
                  {loading ? 'Updating...' : 'Update Subject'}
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => navigate('/')}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubjectEdit;