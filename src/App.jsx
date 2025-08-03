import React from 'react';
import { Routes, Route } from 'react-router-dom';
import JobsPage from './pages/JobsPage';
import JobDetailsPage from './pages/JobDetailsPage';

function App() {
  return (
    <div className="container py-4">
      <Routes>
        <Route path="/" element={<JobsPage />} />
        <Route path="/jobs/:id" element={<JobDetailsPage />} />
      </Routes>
    </div>
  );
}

export default App;
