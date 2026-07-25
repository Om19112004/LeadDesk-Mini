import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <h2>LeadDesk Mini</h2>

      <p>
        Smart Lead Management Platform built with React & Framer Motion.
      </p>

      <div className="social-icons">
        <a href="#"><FaGithub /></a>
        <a href="#"><FaLinkedin /></a>
        <a href="#"><FaInstagram /></a>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} LeadDesk Mini
      </p>
      <p style={{ marginTop: "10px", fontSize: "14px" }}>
  Built for{" "}
  <a
    href="https://digitalheroesco.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    Digital Heroes Training Task
  </a>
</p>

      <p className="credit">
        Built for{" "}
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Digital Heroes Training Task
        </a>
      </p>
    </footer>
  );
}

export default Footer;