import React, { useState } from "react";
import { loginUser } from "../services/authService";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css"; // your custom CSS file

export default function Login() {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      const data = await loginUser(credentials);

      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setMsg("✅ Login successful!");
        setTimeout(() => navigate("/"), 1500);
      } else {
        setMsg("⚠️ " + (data.msg || "Invalid credentials"));
      }
    } catch (err) {
      console.error("Login error:", err);
      setMsg("⚠️ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2 className="login-title">Login</h2>

        <input
          name="email"
          type="email"
          placeholder="Email"
          className="login-input"
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          className="login-input"
          onChange={handleChange}
          required
        />

        <button type="submit" className="login-button" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        {msg && <p className="login-msg">{msg}</p>}

        <p className="login-footer">
          Don't have an account?{" "}
          <Link to="/signup" className="login-link">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
}
