import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/generate', label: 'Generate Certificate' },
  { to: '/bulk-generate', label: 'Bulk Generate' },
  { to: '/contact', label: 'Contact' },
];

const Header = () => (
  <header className="sticky top-0 z-50 bg-pastelWhite bg-opacity-80 shadow-md backdrop-blur-md">
    <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-4">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Link to="/">
          {/* NIELIT logo only, no circle or border */}
          <img
            src="/nielit_logo.png"
            alt="NIELIT Logo"
            style={{ height: '48px', objectFit: 'contain', display: 'block', background: 'transparent' }}
          />
        </Link>
      </div>
      {/* Title */}
      <h1 className="text-xl md:text-2xl font-semibold text-accent text-center flex-1">Digital Certificate Generator</h1>
      {/* Navigation */}
      <nav className="flex gap-4">
        {navLinks.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `px-3 py-1 rounded-lg transition-colors duration-200 font-medium ${isActive ? 'bg-accent text-white shadow' : 'text-accent hover:bg-pastelBlue'}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </div>
  </header>
);

export default Header;
