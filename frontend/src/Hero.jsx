import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import Tilt from "react-parallax-tilt";

function Hero() {
  return (
    <section className="hero" id="home">
      <motion.div
        className="hero-left"
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1>
          Smart Lead
          <br />
          Management
        </h1>

        <TypeAnimation
         sequence={[
  "Collect Leads Efficiently",
  2000,
  "Manage Customers Easily",
  2000,
  "Grow Your Business Faster",
  2000,
]}
          wrapper="span"
          repeat={Infinity}
        />

        <p>
          Build your customer pipeline with a modern, beautiful and responsive
          Lead Management dashboard.
        </p>

        <motion.button
          className="hero-btn"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          Start Free
        </motion.button>
      </motion.div>

      <motion.div
        className="hero-right"
        initial={{ x: 80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Tilt
          glareEnable={true}
          glareMaxOpacity={0.25}
          scale={1.03}
          transitionSpeed={2500}
        >
          <div className="hero-card">
            <h2>LeadDesk Mini</h2>

            <div className="stat-box">
              <h3>250+</h3>
              <p>Leads Captured</p>
            </div>

            <div className="stat-box">
              <h3>95%</h3>
              <p>Conversion Rate</p>
            </div>

            <div className="stat-box">
              <h3>24/7</h3>
              <p>Customer Support</p>
            </div>
          </div>
        </Tilt>
      </motion.div>
    </section>
  );
}

export default Hero;