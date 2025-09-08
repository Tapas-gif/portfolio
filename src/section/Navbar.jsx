import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';

function Navbar() {
  const [isMobile, setIsMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const sections = ['skills', 'experience', 'contact'];

  // Shadow effect on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMobile(false);
      }
    };
    if (isMobile) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobile]);

  const capitalizeFirstLetter = (word) => word.charAt(0).toUpperCase() + word.slice(1);

  return (
    <div className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-gray-900/90 shadow-lg backdrop-blur-md' : 'bg-gray-950/80'}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4 px-6 lg:px-12">

        {/* Logo */}
        <div className="text-2xl font-bold text-cyan-500 hover:text-cyan-400 cursor-pointer">
          MyPortfolio
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10">
          {sections.map((section, index) => (
            <li key={index} className="relative group">
              <Link
                to={section}
                smooth
                duration={500}
                className="text-gray-100 hover:text-cyan-400 font-semibold text-lg cursor-pointer transition-colors duration-300"
              >
                {capitalizeFirstLetter(section)}
              </Link>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-cyan-400 transition-all group-hover:w-full"></span>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden text-cyan-500 cursor-pointer" onClick={() => setIsMobile(!isMobile)}>
          {isMobile ? <FaTimes size={28} /> : <FaBars size={28} />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobile && (
        <div ref={menuRef} className="md:hidden fixed top-0 right-0 h-full w-3/4 bg-gray-900 shadow-lg p-6 flex flex-col gap-8 items-start animate-slide-in z-50">
          {sections.map((section, index) => (
            <Link
              key={index}
              to={section}
              smooth
              duration={500}
              onClick={() => setIsMobile(false)}
              className="text-gray-100 font-semibold text-xl hover:text-cyan-400 cursor-pointer transition-colors duration-300"
            >
              {capitalizeFirstLetter(section)}
            </Link>
          ))}
        </div>
      )}

      {/* Mobile menu animation */}
      <style>
        {`
          .animate-slide-in {
            animation: slideIn 0.3s ease forwards;
          }
          @keyframes slideIn {
            0% { transform: translateX(100%); opacity: 0; }
            100% { transform: translateX(0); opacity: 1; }
          }
        `}
      </style>
    </div>
  );
}

export default Navbar;
