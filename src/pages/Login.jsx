import "../styles/Login.css";

function Login() {
  return (
    <div className="login-container">

      <div className="login-box">

        <h1>AI GatePass Login</h1>

        <input
          type="email"
          placeholder="Enter Email"
        />

        <input
          type="password"
          placeholder="Enter Password"
        />

        <button>
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;