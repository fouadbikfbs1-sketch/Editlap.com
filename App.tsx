
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PurchasePage from './pages/PurchasePage';
import PolicyPage from './pages/PolicyPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/purchase" element={<PurchasePage />} />
        <Route path="/policy" element={<PolicyPage />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
