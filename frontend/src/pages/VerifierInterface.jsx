import React, { useState } from 'react';
import { verifyCredential } from '../utils/api';

const VerifierInterface = () => {
  const [vcId, setVcId] = useState('');
  const [selectedFields, setSelectedFields] = useState({
    name: false,
    registerNo: false,
    department: false,
    isStudent: false,
    age: false,
    email: false,
    semester: false,
    cgpa: false
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFieldToggle = (field) => {
    setSelectedFields({
      ...selectedFields,
      [field]: !selectedFields[field]
    });
  };

  const handleVerify = async () => {
    setLoading(true);
    setResult(null);

    try {
      const requestedFields = Object.keys(selectedFields).filter(
        (field) => selectedFields[field]
      );

      if (requestedFields.length === 0) {
        setResult({
          success: false,
          message: 'Please select at least one field to verify'
        });
        setLoading(false);
        return;
      }

      const response = await verifyCredential(vcId, requestedFields);
      setResult(response.data);
    } catch (error) {
      setResult({
        success: false,
        verified: false,
        message: error.response?.data?.error || 'Verification failed'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Verify Credential
        </h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Verifiable Credential ID
            </label>
            <input
              type="text"
              value={vcId}
              onChange={(e) => setVcId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter VC ID"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select Fields to Verify (Selective Disclosure)
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {Object.keys(selectedFields).map((field) => (
                <label
                  key={field}
                  className="flex items-center space-x-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedFields[field]}
                    onChange={() => handleFieldToggle(field)}
                    className="w-4 h-4 text-primary focus:ring-primary border-gray-300 rounded"
                  />
                  <span className="text-sm text-gray-700 capitalize">
                    {field.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <button
            onClick={handleVerify}
            disabled={loading || !vcId}
            className="w-full bg-secondary text-white py-3 rounded-md hover:bg-purple-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold"
          >
            {loading ? 'Verifying...' : 'Verify Credential'}
          </button>
        </div>

        {result && (
          <div className="mt-6">
            <div
              className={`p-4 rounded-md ${
                result.verified
                  ? 'bg-green-50 border-2 border-green-500'
                  : 'bg-red-50 border-2 border-red-500'
              }`}
            >
              <div className="flex items-center space-x-2 mb-3">
                {result.verified ? (
                  <>
                    <svg
                      className="w-6 h-6 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-lg font-bold text-green-800">
                      VERIFIED ✓
                    </span>
                  </>
                ) : (
                  <>
                    <svg
                      className="w-6 h-6 text-red-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-lg font-bold text-red-800">
                      NOT VERIFIED ✗
                    </span>
                  </>
                )}
              </div>

              <p
                className={`mb-3 ${
                  result.verified ? 'text-green-700' : 'text-red-700'
                }`}
              >
                {result.message}
              </p>

              {result.verified && result.data && (
                <div className="bg-white p-4 rounded border border-gray-200">
                  <h3 className="font-semibold text-gray-800 mb-3">
                    Disclosed Information:
                  </h3>
                  <div className="space-y-2">
                    {Object.entries(result.data.disclosedData).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="flex justify-between border-b border-gray-100 pb-2"
                        >
                          <span className="font-medium text-gray-600 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}:
                          </span>
                          <span className="text-gray-800">
                            {typeof value === 'boolean'
                              ? value
                                ? 'Yes'
                                : 'No'
                              : value}
                          </span>
                        </div>
                      )
                    )}
                  </div>

                  <div className="mt-4 text-xs text-gray-500">
                    <p>DID: {result.data.did}</p>
                    <p>Issuer: {result.data.issuer}</p>
                    <p>
                      Issued: {new Date(result.data.issuedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifierInterface;
