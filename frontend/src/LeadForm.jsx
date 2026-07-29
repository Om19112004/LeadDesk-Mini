import { useState } from "react";
import axios from "axios";

import { motion } from "framer-motion";
import {
  FaUser,
  FaEnvelope,
  FaMoneyBillWave,
  FaCommentDots,
  FaPaperPlane,
} from "react-icons/fa";

function LeadForm() {
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  budget: "",
  message: "",
});

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
       "https://leaddesk-mini-9s72.onrender.com/api/leads",
  formData
    );

    alert("Lead Submitted Successfully!");

    console.log(res.data);

    setFormData({
      name: "",
      email: "",
      budget: "",
      message: "",
    });
  } catch (error) {
  console.error("Full Error:", error);
  console.error("Response:", error.response);
  console.error("Data:", error.response?.data);

  alert(error.response?.data?.message || error.message);
}
};
  return (
    <motion.div
      className="lead-form"
      initial={{ y: 80, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      id="contact"
    >
      <h2>Get In Touch</h2>
      <p>Fill out the form and our team will contact you soon.</p>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <FaUser />
         <input
  type="text"
  name="name"
  placeholder="Your Name"
  value={formData.name}
  onChange={handleChange}
  required
/>
        </div>

        <div className="input-group">
          <FaEnvelope />
         <input
  type="email"
  name="email"
  placeholder="Your Email"
  value={formData.email}
  onChange={handleChange}
  required
/>
        </div>

        <div className="input-group">
          <FaMoneyBillWave />
         <select
  name="budget"
  value={formData.budget}
  onChange={handleChange}
  required
>
  <option value="">Select Budget</option>
  <option>$500 - $1,000</option>
  <option>$1,000 - $5,000</option>
  <option>$5,000+</option>
</select>
        </div>

        <div className="input-group textarea-group">
          <FaCommentDots />
          <textarea
  rows="5"
  name="message"
  placeholder="Your Message"
  value={formData.message}
  onChange={handleChange}
  required
></textarea>
        </div>

        <motion.button
          type="submit"
          className="submit-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaPaperPlane /> Submit Lead
        </motion.button>
      </form>
    </motion.div>
  );
}

export default LeadForm;