import React from 'react';
import { assets } from '../assets/assets';

function Footer() {
  return (
    <div className='pt-5 px-4 bg-dark text-light w-100 overflow-hidden' id='Footer'>
        <div className='container d-flex flex-column flex-md-row justify-content-between align-items-start'>
            <div className='w-100 w-md-33 mb-4 mb-md-0'>
                <img src={assets.logo_dark} alt='' className='img-fluid'/>
                <p className='text-secondary mt-3'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                     Lorem Ipsum has been the industry's standard text.</p>
            </div>
            <div className='w-100 w-md-25 mb-4 mb-md-0 text-center'>
                <h3 className='text-white h5 fw-bold mb-3'>Company</h3>
                <ul className='list-unstyled text-secondary'>
                    <li><a href='#Header' className='text-decoration-none text-secondary hover-text-white'>Home</a></li>
                    <li><a href='#About' className='text-decoration-none text-secondary hover-text-white'>About Us</a></li>
                    <li><a href='#Contact' className='text-decoration-none text-secondary hover-text-white'>Contact Us</a></li>
                    <li><a href='#' className='text-decoration-none text-secondary hover-text-white'>Privacy</a></li>
                </ul>
            </div>
            <div className='w-100 w-md-33'>
                <h3 className='text-white h5 fw-bold mb-3'>Subscribe to our newsletter</h3>
                <p className='text-secondary mb-3'>The latest news, articles, and resources, sent to your inbox weekly.</p>
                <div className='d-flex gap-2'>
                    <input type='email' placeholder='Enter your Email' className='form-control bg-secondary text-light border-0' />
                    <button className='btn btn-primary'>Subscribe</button>
                </div>
            </div>
        </div>
        <div className='text-center text-secondary mt-4'>Copyright 2025 © Patrick. All Rights Reserved.</div>
    </div>
  );
}

export default Footer;