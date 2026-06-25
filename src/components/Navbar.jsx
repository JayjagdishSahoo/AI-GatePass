import { useState } from "react";
import "../styles/Navbar.css";
import LoginModal from "./LoginModal";

function Navbar() {

  const [showLogin, setShowLogin] = useState(false);

  return (
    <>

      <nav className="navbar">

        <div className="logo">
          🤖 AI GatePass
        </div>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#dashboard">Dashboard</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button
          className="login-btn"
          onClick={() => setShowLogin(true)}
        >
          Login
        </button>

      </nav>

      <LoginModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
      />

    </>
  );
}

export default Navbar;