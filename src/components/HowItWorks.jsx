import "../styles/HowItWorks.css";

function HowItWorks() {
  return (
    <section className="how">
      <h2>How It Works</h2>

      <div className="steps">

        <div className="step">
          <div className="number">1</div>
          <h3>Register Visitor</h3>
          <p>Fill visitor details before entry.</p>
        </div>

        <div className="step">
          <div className="number">2</div>
          <h3>Capture Face</h3>
          <p>AI captures and verifies the visitor's face.</p>
        </div>

        <div className="step">
          <div className="number">3</div>
          <h3>Generate QR Pass</h3>
          <p>A temporary QR Gate Pass is generated.</p>
        </div>

        <div className="step">
          <div className="number">4</div>
          <h3>Allow Entry</h3>
          <p>Security scans the QR and allows entry.</p>
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;