import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-primary text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
            </svg>
            <h1 className="text-2xl font-bold">Smart Campus Identity</h1>
          </div>
          <div className="text-sm">
            <span className="bg-green-500 px-3 py-1 rounded-full">
              Blockchain Verified
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
