import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

function Navbar() {
  return (
    <motion.nav
      className="navbar"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="nav-brand">
        <span className="brand-dot"></span>
        <div>
          <p className="brand-name">Hansika Tadiboyina</p>
          <p className="brand-role">Student • Developer</p>
        </div>
      </div>

      <div className="nav-links">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? 'nav-link active-link' : 'nav-link')}
        >
          Home
        </NavLink>
        <NavLink
          to="/projects"
          className={({ isActive }) => (isActive ? 'nav-link active-link' : 'nav-link')}
        >
          Projects
        </NavLink>
      </div>
    </motion.nav>
  );
}

export default Navbar;
