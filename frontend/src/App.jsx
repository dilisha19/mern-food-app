import React from 'react';
import './App.css'; 
import { BrowserRouter } from 'react-router-dom';  // ← ADD THIS
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <BrowserRouter>
      <div className="mobile-shell">
        <AppRoutes />
      </div>
    </BrowserRouter>
  );
}

export default App;
