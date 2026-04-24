import React from 'react';

const Home = () => (
  <div className="flex flex-col items-center justify-center min-h-[80vh] w-full bg-gradient-to-br from-pastelPink to-pastelBlue animate-fadeIn">
    <h2 className="text-4xl md:text-5xl font-bold text-accent mb-4 drop-shadow-lg">Welcome to DigiCertify</h2>
    <p className="text-lg md:text-2xl text-accent mb-6 text-center max-w-xl">Empowering NIELIT Ranchi with smart and beautiful digital certificates</p>
    <span className="inline-flex items-center gap-2 bg-pastelWhite px-4 py-2 rounded-full shadow text-accent font-medium text-base">🌟 A digital certification platform you can trust <span role="img" aria-label="heart">❤️</span> 
    </span>
  </div>
);

export default Home;
