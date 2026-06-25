import "../styles/Hero.css";
import drdoLogo from "../assets/drdo-logo.png";
function Hero() {
  return (
    
    <section id="home" className="hero">
<img
  src={drdoLogo}
  alt="DRDO Logo"
  className="drdo-watermark"
/>
      <div className="hero-left">

        <span className="tag">🤖 AI Powered Security</span>

        <h1>
          AI Face Recognition
          <br />
          Temporary Gate Pass System
        </h1>

        <p>
          A smart visitor management system that uses Artificial Intelligence,
          Face Recognition, QR Code verification and real-time monitoring
          to provide secure entry into offices, colleges and industries.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Get Started</button>

          <button className="secondary-btn">Watch Demo</button>
        </div>

      </div>

      <div className="hero-right">

        <div className="hero-card">

          <h2>🛡 AI Security</h2>

          <div className="list">
              <p>✔ Face Recognition</p>
              <p>✔ QR Verification</p>
              <p>✔ Live Visitor Tracking</p>
              <p>✔ Smart Analytics</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;