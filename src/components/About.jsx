import React from 'react';
import { assets } from '../assets/assets';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

function About() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 200 }} 
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }} 
      viewport={{ once: true }}
      className='container text-center py-5' 
      id='About'
    >
      <h1 className='fs-2 fw-bold mb-2'>About 
        <span className='text-decoration-underline fw-light'> Our Brand</span>
      </h1>
      <p className='text-secondary w-75 mx-auto mb-4'>
        Passionate About Properties, Dedicated to Your Vision
      </p>
      
      <div className='row align-items-center'>
        <div className='col-md-6 text-center'>
          <img src={assets.brand_img} alt='' className='img-fluid h-75' style={{ height: '300px', objectFit: 'cover' }}/>
        </div>
        <div className='col-md-6 text-center text-md-start mt-4 mt-md-0 text-secondary'>
          <div className='row g-4'>
            <div className='col-6'>
              <p className='fs-2 fw-medium text-dark'>10+</p>
              <p>Years of Excellence</p>
            </div>
            <div className='col-6'>
              <p className='fs-2 fw-medium text-dark'>12+</p>
              <p>Projects Completed</p>
            </div>
            <div className='col-6'>
              <p className='fs-2 fw-medium text-dark'>20+</p>
              <p>Mn. Sq. Ft. Delivered</p>
            </div>
            <div className='col-6'>
              <p className='fs-2 fw-medium text-dark'>25+</p>
              <p>Ongoing Projects</p>
            </div>
          </div>
          <p className='mt-4'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
          </p>
          <button className='btn btn-primary px-4 py-2'>Learn more</button>
        </div>
      </div>
    </motion.div>
  );
}

export default About;
