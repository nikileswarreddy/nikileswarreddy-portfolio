// Navbar component - handles website navigation
import { useState } from 'react';
import { motion } from 'framer-motion';

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Contact', '#contact'],
  ];

  return (
    <motion.header
      className="navbar"
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <a href="#home" className="logo">NK<span>.</span></a>

      <nav className={open ? 'nav-links active' : 'nav-links'}>
        {links.map(([name, href]) => (
          <a key={name} href={href} onClick={() => setOpen(false)}>
            {name}
          </a>
        ))}
      </nav>

      <a
        className="nav-cta"
        href="#contact"
        onClick={() => setOpen(false)}
      >
        Let's Talk <span>↗</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? '✕' : '☰'}
      </button>
    </motion.header>
  );
}

export default Navbar;
