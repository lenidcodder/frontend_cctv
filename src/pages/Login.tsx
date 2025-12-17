import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("janko.hrasko@tuke.sk");
  const [password, setPassword] = useState("********");

  const handleLogin = () => {
    navigate("/dashboard");
  };

  const handleSignUp = () => {
    // handle sign up
  };

  return (
    <div className="login-container">
      <h1>Login</h1>

      <div className="login-fields">
        <div className="login-field">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="login-field">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </div>

      <div className="login-buttons">
        <button className="btn-secondary" onClick={handleSignUp}>
          Sign Up
        </button>

        <button className="btn-primary" onClick={handleLogin}>
          Log In
        </button>
      </div>
    </div>
  );
}
