import React from 'react';

const Contact = () => (
  <div className="max-w-xl mx-auto py-12 px-4">
    <h2 className="text-3xl font-bold text-accent mb-4 text-center">Contact Us</h2>
    <div className="bg-pastelWhite rounded-lg shadow p-6">
      <div className="mb-4 text-accent font-medium">NIELIT Ranchi, Ranchi, Jharkhand, India</div>
      <form className="flex flex-col gap-4">
        <input type="email" placeholder="Your Email (optional)" className="rounded px-3 py-2 border border-pastelBlue focus:outline-none focus:ring-2 focus:ring-accent" />
        <textarea placeholder="Your Message (optional)" className="rounded px-3 py-2 border border-pastelBlue focus:outline-none focus:ring-2 focus:ring-accent" rows={4} />
        <button type="submit" className="bg-accent text-white rounded-lg px-4 py-2 font-semibold shadow hover:bg-pastelBlue hover:text-accent transition">Send</button>
      </form>
      <div className="flex gap-4 justify-center mt-6">
        <a href="#" className="text-accent hover:text-blue-500 transition" aria-label="LinkedIn"><i className="fab fa-linkedin fa-lg"></i> LinkedIn</a>
        <a href="#" className="text-accent hover:text-gray-700 transition" aria-label="GitHub"><i className="fab fa-github fa-lg"></i> GitHub</a>
      </div>
    </div>
  </div>
);

export default Contact;
