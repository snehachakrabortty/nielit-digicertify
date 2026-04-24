import React from 'react';

const About = () => (
  <div className="max-w-2xl mx-auto py-12 px-4 text-center">
    <h2 className="text-3xl font-bold text-accent mb-4">About DigiCertify</h2>
    <p className="text-lg text-accent mb-6">DigiCertify is a girl-led initiative to empower NIELIT Ranchi with a modern, minimal, and beautiful platform for generating digital certificates in bulk. Our mission is to simplify the process, save time, and add a touch of elegance to every certificate issued.</p>
    <div className="inline-flex items-center gap-2 bg-pastelPink px-4 py-2 rounded-full shadow text-accent font-medium text-base mb-4">
      <span role="img" aria-label="girl">👩‍💻</span> Girl-led Initiative
    </div>
    <blockquote className="italic text-accent bg-pastelBlue rounded-lg px-6 py-4 mt-4 shadow">“Empowering education with technology and heart.”</blockquote>
  </div>
);

export default About;
