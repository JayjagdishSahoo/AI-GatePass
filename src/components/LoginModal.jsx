import "../styles/LoginModal.css";

function LoginModal({ isOpen, onClose }) {

  if (!isOpen) return null;

  return (

    <div className="modal-overlay">

      <div className="modal">

        <h2>AI GatePass Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
        />

        <input
          type="password"
          placeholder="Enter Password"
        />

        <button className="login-button">
          Login
        </button>

        <button className="close-button" onClick={onClose}>
          Close
        </button>

      </div>

    </div>

  );
}

export default LoginModal;