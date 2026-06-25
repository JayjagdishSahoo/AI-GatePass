import "../styles/Features.css";

function Features() {

    return (

    <section id="features" className="features">

            <h2>Our Features</h2>

            <div className="feature-container">

                <div className="feature-card">
                    <h3>📷 Face Recognition</h3>
                    <p>AI verifies visitors in real time.</p>
                </div>

                <div className="feature-card">
                    <h3>🎫 QR Gate Pass</h3>
                    <p>Generate secure QR codes instantly.</p>
                </div>

                <div className="feature-card">
                    <h3>📊 Analytics</h3>
                    <p>View reports and visitor statistics.</p>
                </div>

                <div className="feature-card">
                    <h3>🔒 Secure Access</h3>
                    <p>Prevent unauthorized entry using AI.</p>
                </div>

            </div>

        </section>

    );

}

export default Features;