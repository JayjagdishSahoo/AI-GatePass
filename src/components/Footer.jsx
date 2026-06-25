import "../styles/Footer.css";

function Footer() {
  return (
    <footer id="contact" className="footer">

      <h2>AI GatePass</h2>

      <p>
        AI Temporary Gate Pass System using Face Recognition and QR Code.
      </p>

      <div className="footer-links">
        <a href="#">Home</a>
        <a href="#">Features</a>
        <a href="#">Login</a>
        <a href="#">Contact</a>
      </div>

      <hr />

      <p className="copyright">
        © 2026 AI GatePass. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;