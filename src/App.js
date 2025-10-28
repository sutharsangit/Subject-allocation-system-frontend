import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import SubjectForm from './components/SubjectForm';
import SubjectList from './components/SubjectList';
import SubjectEdit from './components/SubjectEdit';
import SubjectView from './components/SubjectView';

function App() {
  return (
    <div className="App">
      {/* Navigation Bar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <Link className="navbar-brand" to="/">Subject Allocation System</Link>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">All Subjects</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/add">Add Subject</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<SubjectList />} />
          <Route path="/add" element={<SubjectForm />} />
          <Route path="/edit/:id" element={<SubjectEdit />} />
          <Route path="/view/:id" element={<SubjectView />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;