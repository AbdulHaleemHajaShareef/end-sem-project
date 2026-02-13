import React, { useState } from 'react';
import { scanRFID } from '../utils/api';

const RFIDScanner = () => {
  const [uid, setUid] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleScan = async () => {
    if (!uid) return;

    setLoading(true);
    setScanResult(null);

    try {
      const response = await scanRFID(uid);
      setScanResult(response.data);
    } catch (error) {
      setScanResult({
        success: false,
        message: error.response?.data?.message || 'Scan failed'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          RFID Scanner Simulator
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter RFID UID (or scan card)
            </label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={uid}
                onChange={(e) => setUid(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleScan()}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., 12345678"
              />
              <button
                onClick={handleScan}
                disabled={loading || !uid}
                className="px-6 py-2 bg-primary text-white rounded-md hover:bg-blue-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {loading ? 'Scanning...' : 'Scan'}
              </button>
            </div>
          </div>

          <div className="bg-gray-100 p-4 rounded-md">
            <p className="text-sm text-gray-600">
              💡 Tip: In production, ESP32 automatically sends UID when card is tapped
            </p>
          </div>
        </div>

        {scanResult && (
          <div
            className={`mt-6 p-4 rounded-md ${
              scanResult.success
                ? 'bg-green-50 border border-green-200'
                : 'bg-red-50 border border-red-200'
            }`}
          >
            <p
              className={`font-medium mb-2 ${
                scanResult.success ? 'text-green-800' : 'text-red-800'
              }`}
            >
              {scanResult.message}
            </p>

            {scanResult.success && scanResult.data && (
              <div className="mt-3 space-y-2 text-sm">
                <div className="bg-white p-3 rounded">
                  <p className="text-gray-700">
                    <strong>Student:</strong> {scanResult.data.studentInfo.name}
                  </p>
                  <p className="text-gray-700">
                    <strong>Register No:</strong>{' '}
                    {scanResult.data.studentInfo.registerNo}
                  </p>
                  <p className="text-gray-700">
                    <strong>Department:</strong>{' '}
                    {scanResult.data.studentInfo.department}
                  </p>
                  <p className="text-gray-700">
                    <strong>DID:</strong> {scanResult.data.did}
                  </p>
                  <p className="text-gray-700">
                    <strong>VC ID:</strong> {scanResult.data.vcId}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RFIDScanner;
