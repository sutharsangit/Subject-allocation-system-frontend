import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function SubjectForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await axios.post('https://subject-allocation-system-backend.onrender.com/api/subjects', data);
      alert('Subject added successfully!');
      navigate('/');
    } catch (error) {
      alert('Error adding subject: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card shadow">
          <div className="card-header bg-primary text-white">
            <h3 className="mb-0">Add New Subject</h3>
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
                  placeholder="e.g., Fall 2024"
                  {...register('semester', { required: 'Semester is required' })}
                />
                {errors.semester && (
                  <div className="invalid-feedback">{errors.semester.message}</div>
                )}
              </div>

              <div className="d-flex gap-2">
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Adding...' : 'Add Subject'}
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

export default SubjectForm;