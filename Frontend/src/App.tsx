import React from 'react';
import { Toaster } from "react-hot-toast";

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AddApplication from './components/AddApplication';
import JobPage from './components/JobPage';


function App() {
  return (
    
    <Router>
        <Toaster position="top-right" />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-application" element={<AddApplication />} />
        <Route path="/jobs" element={<JobPage />} />
      </Routes>
      
    </Router>
  );
}

export default App;