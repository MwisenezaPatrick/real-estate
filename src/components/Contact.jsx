import React from 'react';
import { toast } from 'react-toastify';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
function Contact() {
    const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "34c840bc-5504-4ecf-af7d-51b5d0b52f35");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message);
      setResult(data.message);
    }
  };
  return (
    <motion.div 
    initial={{ opacity: 0, x: -200 }} 
    transition={{ duration: 1 }}
    whileInView={{ opacity: 1, x: 0 }} 
    viewport={{ once: true }}
    className='text-center py-5 my-5 container w-100 overflow-hidden' id='Contact'>
      <h1 className='fs-2 fw-bold mb-3 text-center'>Contact 
      <span className='text-decoration-underline fw-light'>With Us</span>
      </h1>
      <p className='text-center text-secondary mb-4 w-50 mx-auto'>Ready to Make a Move? Let's Build Your Future Together</p>

      <form onSubmit={onSubmit} className='mx-auto text-secondary pt-4 w-50'>
        <div className='row'>
            <div className='col-md-6 mb-3 text-start'>Your Name
            <input className='form-control form-control-sm mt-2' 
            type='text' name='Name' placeholder='Your Name' required />
            </div>
            <div className='col-md-6 mb-3 text-start'>Your Email
            <input className='form-control form-control-sm mt-2' 
            type='email' name='Email' placeholder='Your Email' required />
            </div>
        </div>
        <div className='mb-4 text-start'>
            Message
            <textarea className='form-control form-control-sm mt-2' 
            name='Message' placeholder='Message' required rows='4'></textarea>
        </div>
        <button className='btn btn-primary px-4 py-2'>{result ? result : "Send Message"}</button>
      </form>
    </motion.div>
  );
}

export default Contact;
