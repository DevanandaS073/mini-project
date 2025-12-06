// src/App.js
import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import SignupLanding from "./SignupLanding";
import Register from "./Register";
import "./App.css";

function LoginCard() {
  const [active, setActive] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.openSignUp) {
      setActive(true);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  const handleLogin = (e) => {
    e && e.preventDefault();
    setActive(false);
  };

  const noopSubmit = (e) => e.preventDefault();

  return (
    <div className={`container ${active ? "active" : ""}`} id="container">
      {/* SIGN UP FORM */}
      <div className="form-container sign-up">
        <form onSubmit={noopSubmit}>
          <h1>Create Account</h1>
          <div className="social-icons">
            <a href="#!" className="icon"><i className="fa-brands fa-google-plus-g"></i></a>
            <a href="#!" className="icon"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="#!" className="icon"><i className="fa-brands fa-github"></i></a>
            <a href="#!" className="icon"><i className="fa-brands fa-linkedin-in"></i></a>
          </div>

          <span>or use your email for registration</span>
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <button type="submit">Sign Up</button>
        </form>
      </div>

      {/* SIGN IN FORM */}
      <div className="form-container sign-in">
        <form onSubmit={noopSubmit}>
          <h1>Sign In</h1>
          <div className="social-icons">
            <a href="#!" className="icon"><i className="fa-brands fa-google-plus-g"></i></a>
            <a href="#!" className="icon"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="#!" className="icon"><i className="fa-brands fa-github"></i></a>
            <a href="#!" className="icon"><i className="fa-brands fa-linkedin-in"></i></a>
          </div>

          <span>or use your email password</span>
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <a href="#!">Forget Your Password?</a>
          <button type="submit">Sign In</button>
        </form>
      </div>

      {/* TOGGLE PANELS */}
      <div className="toggle-container">
        <div className="toggle">
          <div className="toggle-panel toggle-left">
            <h1>Welcome Back!</h1>
            <p>Enter your personal details to use all of site features</p>
            <button
              type="button"
              className="hidden"
              id="login"
              onClick={handleLogin}
            >
              Sign In
            </button>
          </div>

          <div className="toggle-panel toggle-right">
            <h1>Hello, Friend!</h1>
            <p>Register with your personal details to use all of site features</p>

            {/* ALWAYS WORKS */}
            <a
              id="register"
              className="hidden"
              href="/register"
              onClick={() => alert("Going to register page")}
              style={{ textDecoration: "none", color: "inherit", cursor: "pointer" }}
            >
              Sign Up
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginCard />} />
      <Route path="/signup" element={<SignupLanding />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}
