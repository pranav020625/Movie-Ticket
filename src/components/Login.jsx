import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    setError("");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (isRegister && !name) {
      setError("Please enter your name.");
      return;
    }

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter a password.");
      return;
    }

    if (isRegister && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (isRegister) {
      // Registration successful flow
      navigate("/home");
    } else {
      // Login flow
      if (email === "admin@movie.com") {
        navigate("/admin");
      } else {
        navigate("/home");
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>🎬 CineBook</h1>
        <p>Your gateway to the big screen</p>

        {isRegister && (
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {isRegister && (
          <input
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        )}

        {error && <p className="error-message">{error}</p>}

        <button onClick={handleLogin}>
          {isRegister ? "Register" : "Login"}
        </button>

        <p className="toggle-mode">
          {isRegister ? "Already have an account? " : "New to CineBook? "}
          <span onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? "Login now" : "Sign up now"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
