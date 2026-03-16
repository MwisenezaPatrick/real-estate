import React, { useEffect, useState } from 'react';
import { assets, projectsData } from '../assets/assets';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(4);

  useEffect(() => {
    const updateCardsToShow = () => {
      if (window.innerWidth >= 1024) {
        setCardsToShow(4);
      } else {
        setCardsToShow(1);
      }
    };

    updateCardsToShow();
    window.addEventListener('resize', updateCardsToShow);
    return () => window.removeEventListener('resize', updateCardsToShow);
  }, []);

  const nextProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex + cardsToShow) % projectsData.length);
  };
  
  const prevProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? projectsData.length - cardsToShow : prevIndex - cardsToShow));
  };

  return (
    <motion.div 
    initial={{ opacity: 0, x:-200 }} 
    transition={{ duration: 1 }}
    whileInView={{ opacity: 1, x: 0 }} 
    viewport={{ once: true }}
    className='container py-5 my-5 w-100 overflow-hidden' id='Projects'>
      <h1 className='fs-2 fw-bold mb-3 text-center'>Projects 
        <span className='text-decoration-underline fw-light'> Completed</span>
      </h1>
      <p className='text-center text-secondary mb-5 w-75 mx-auto'>
        Crafting Spaces, Building Legacies - Explore Our Portfolio
      </p>

      {/* slider buttons */}
      <div className='d-flex justify-content-end mb-4'>
        <button onClick={prevProject} className='btn btn-light me-2' aria-label='Previous Project'>
          <img src={assets.left_arrow} alt='Previous' />
        </button>
        <button onClick={nextProject} className='btn btn-light' aria-label='Next Project'>
          <img src={assets.right_arrow} alt='Next' />
        </button>
      </div>

      {/* project slider container */}
      <div className='overflow-hidden'>
        <div className='d-flex gap-3 transition-transform duration-500 ease-in-out'
          style={{ transform: `translateX(-${(currentIndex * 100) / projectsData.length}%)` }}>
          {projectsData.map((project, index) => (
            <div key={index} className='position-relative flex-shrink-0 w-25'>
              <img src={project.image} alt={project.title} className='w-100 h-auto mb-2'/>
              <div className='position-absolute start-0 end-0 bottom-0 d-flex justify-content-center'>
                <div className='bg-white w-75 px-3 py-1 shadow-sm text-center'>
                  <h2 className='fs-6 fw-semibold text-dark mb-1'>{project.title}</h2>
                  <p className='text-secondary small mb-1'>{project.price} <span className='px-1'>|</span> {project.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default Projects;
