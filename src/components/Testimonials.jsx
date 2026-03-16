import React from 'react';
import { assets, testimonialsData } from '../assets/assets';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
function Testimonials() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }} 
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }} 
      viewport={{ once: true }}
    className='container py-5 w-100 overflow-hidden' id='Testimonials'>
      <h1 className='fs-2 fw-bold mb-3 text-center'>Customer 
        <span className='text-decoration-underline fw-light'>Testimonials</span>
      </h1>
      <p className='text-center text-secondary mb-4 w-50 mx-auto'>Real Stories from Those who Found Home with Us</p>

      <div className='d-flex flex-wrap justify-content-center gap-4'>
        {testimonialsData.map((testimonial, index) => (
          <div key={index} className='card shadow-lg text-center p-4' style={{ maxWidth: '340px' }}>
            <img className='rounded-circle mx-auto mb-3' src={testimonial.image} alt={testimonial.alt} style={{ width: '80px', height: '80px' }} />
            <h2 className='fs-5 text-dark fw-medium'>{testimonial.name}</h2>
            <p className='text-secondary mb-3 small'>{testimonial.title}</p>
            <div className='d-flex justify-content-center gap-1 text-danger mb-3'>
              {Array.from({ length: testimonial.rating }, (_, index) => (
                <img key={index} src={assets.star_icon} alt='' />
              ))}
            </div>
            <p className='text-muted'>{testimonial.text}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default Testimonials;