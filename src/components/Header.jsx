/* eslint-disable no-unused-vars */
import React from 'react'
import Navbar from './Navbar'
import { motion } from 'framer-motion'
import { tr } from 'framer-motion/m'
function Header() {
  return (
<div
  className="d-flex align-items-center w-100 vh-100 overflow-hidden"
  style={{
    backgroundImage: "url('/header_img.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
  id="Header"
>
  <Navbar />
  <motion.div 
  initial={{opacity: 0, y:100}}
  transition={{duration: 1.5}}
  whileInView={{opacity: 1, y:0}}
  viewport={{once: true}}
  className="container text-center text-white py-4 px-3 px-md-5 px-lg-5">
  <h2 className="display-3 fw-semibold pt-5 mx-auto" style={{ maxWidth: "768px" }}>
    Explore homes that fit your dreams
  </h2>
  
  <div className="mt-4">
    <a href="#Projects" className="btn btn-outline-light px-4 py-2 me-3">Projects</a>
    <a href="#Contact" className="btn btn-primary px-4 py-2">Contact Us</a>
  </div>
</motion.div>
</div>

  )
}

export default Header