import React, { useState, useEffect } from 'react';
import { assets } from '../assets/assets';
import 'bootstrap/dist/css/bootstrap.min.css';

function Navbar() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [isHome, setIsHome] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsHome(window.scrollY < 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = showMobileMenu ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showMobileMenu]);

  return (
    <nav className={`navbar navbar-expand-md navbar-dark fixed-top ${isHome ? 'bg-transparent' : 'd-none'}`}>
      <div className="container position-relative">
        {/* Sign Up Button (Top Right) */}
        <button className="btn btn-light fw-bold text-black position-absolute end-0 top-0 mt-2 me-2 d-none d-md-block">
          Sign Up
        </button>

        {/* Navbar Logo (Centered) */}
        <a className="navbar-brand mx-auto d-flex justify-content-center" href="#Header">
          <img src={assets.logo} alt="Logo" height="40" />
        </a>

        {/* Mobile Menu Toggle Button */}
        <button
          className="navbar-toggler border-0 d-md-none"
          type="button"
          onClick={() => setShowMobileMenu(true)}
        >
          <img src={assets.menu_icon} alt="Menu" height="30" width="30" />
        </button>

        {/* Desktop Navigation (Hidden on Mobile) */}
        <div className="collapse navbar-collapse justify-content-center d-none d-md-flex" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <a className="nav-link fw-bold text-white" href="#Header">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-bold text-white" href="#About">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-bold text-white" href="#Projects">Project</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-bold text-white" href="#Testimonials">Testimonial</a>
            </li>
          </ul>
        </div>

        {/* Bootstrap Offcanvas Mobile Menu (Only Visible on Mobile) */}
        {showMobileMenu && (
          <div className="position-fixed top-0 end-0 bottom-0 w-100 bg-white shadow-lg d-md-none" style={{ zIndex: 1050 }}>
            <div className="d-flex justify-content-end p-3">
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={() => setShowMobileMenu(false)}
              ></button>
            </div>
            <div className="d-flex flex-column align-items-center gap-3 mt-4">
              <a onClick={() => setShowMobileMenu(false)} href="#Home" className="nav-link text-dark fw-bold">Home</a>
              <a onClick={() => setShowMobileMenu(false)} href="#About" className="nav-link text-dark fw-bold">About</a>
              <a onClick={() => setShowMobileMenu(false)} href="#Projects" className="nav-link text-dark fw-bold">Projects</a>
              <a onClick={() => setShowMobileMenu(false)} href="#Testimonials" className="nav-link text-dark fw-bold">Testimonial</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;