import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import AdminDashboard from './pages/AdminDashboard';
import VerifierInterface from './pages/VerifierInterface';
import RFIDScanner from './pages/RFIDScanner';

function App() {
  const [activeTab, setActiveTab] = useState('scanner');

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <div className="container mx-auto px-4 py-6">
          {/* Navigation Tabs */}
          <div className="bg-white rounded-lg shadow-md mb-6">
            <div className="flex border-b">
              <Link
                to="/"
                onClick={() => setActiveTab('scanner')}
                className={`flex-1 px-6 py-4 text-center font-medium transition ${
                  activeTab === 'scanner'
                    ? 'text-primary border-b-2 border-primary bg-blue-50'
                    : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                }`}
              >
                RFID Scanner
              </Link>
              <Link
                to="/admin"
                onClick={() => setActiveTab('admin')}
                className={`flex-1 px-6 py-4 text-center font-medium transition ${
                  activeTab === 'admin'
                    ? 'text-primary border-b-2 border-primary bg-blue-50'
                    : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                }`}
              >
                Issue Credential
              </Link>
              <Link
                to="/verify"
                onClick={() => setActiveTab('verify')}
                className={`flex-1 px-6 py-4 text-center font-medium transition ${
                  activeTab === 'verify'
                    ? 'text-primary border-b-2 border-primary bg-blue-50'
                    : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                }`}
              >
                Verify Credential
              </Link>
            </div>
          </div>

          {/* Routes */}
          <Routes>
            <Route path="/" element={<RFIDScanner />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/verify" element={<VerifierInterface />} />
          </Routes>

          {/* Footer */}
          <div className="mt-12 text-center text-gray-600 text-sm">
            <p>Smart Campus Identity System</p>
            <p className="mt-1">
              Powered by Blockchain, Verifiable Credentials & RFID
            </p>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
