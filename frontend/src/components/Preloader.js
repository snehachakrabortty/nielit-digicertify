import React from 'react';

const Preloader = () => (
  <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pastelPink to-pastelBlue">
    <div className="animate-spin rounded-full h-24 w-24 border-t-4 border-b-4 border-accent shadow-lg" style={{ boxShadow: '0 4px 24px 0 rgba(163,191,250,0.2)' }}>
      <span className="sr-only">Loading...</span>
    </div>
  </div>
);

export default Preloader;
