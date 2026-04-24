import React from 'react';

const Footer = () => (
  <footer className="bg-gradient-to-t from-pastelBlue to-pastelWhite text-center py-6 shadow-inner mt-8">
    <div className="max-w-4xl mx-auto">
      <div className="text-accent font-semibold">NIELIT Ranchi, Ranchi, Jharkhand, India</div>
      <div className="text-sm text-accent mt-2">&copy; {new Date().getFullYear()} NIELIT Ranchi. All rights reserved.</div>
      <div className="text-xs text-accent mt-1">Made with <span className="text-pink-400">💖</span> by SNEHA</div>
    </div>
  </footer>
);

export default Footer;
