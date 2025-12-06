// src/Register.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./landing.css"; // reuse landing styles or create a separate register.css if preferred

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    phone: ""
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const onChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (!form.email.trim()) err.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Invalid email";
    if (!form.password) err.password = "Password is required";
    else if (form.password.length < 6) err.password = "Password must be ≥6 chars";
    if (form.password !== form.confirm) err.confirm = "Passwords do not match";
    if (form.phone && !/^\+?\d{7,15}$/.test(form.phone)) err.phone = "Invalid phone";
    return err;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length !== 0) return;
    setSubmitting(true);

    // simulate submission
    setTimeout(() => {
      setSubmitting(false);
      alert(`Registered successfully!\nName: ${form.name}\nEmail: ${form.email}`);
      // navigate to home/login
      navigate("/", { state: { openSignUp: false } });
    }, 900);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(to right, #e2e2e2, #c9d6ff)", padding: 20 }}>
      <div style={{ width: 900, maxWidth: "96%", background: "#fff", borderRadius: 16, boxShadow: "0 8px 30px rgba(0,0,0,0.12)", padding: 28 }}>
        <h1 style={{ margin: 0 }}>Create your account</h1>
        <p style={{ color: "#555" }}>Fill the fields below to register.</p>

        <form onSubmit={onSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ gridColumn: "1 / -1" }}>
            <label style={{ fontWeight: 600 }}>Full name</label>
            <input name="name" value={form.name} onChange={onChange} placeholder="Your full name" style={inputStyle} />
            {errors.name && <div style={errStyle}>{errors.name}</div>}
          </div>

          <div>
            <label style={{ fontWeight: 600 }}>Email</label>
            <input name="email" value={form.email} onChange={onChange} placeholder="name@example.com" style={inputStyle} />
            {errors.email && <div style={errStyle}>{errors.email}</div>}
          </div>

          <div>
            <label style={{ fontWeight: 600 }}>Phone (optional)</label>
            <input name="phone" value={form.phone} onChange={onChange} placeholder="+9198..." style={inputStyle} />
            {errors.phone && <div style={errStyle}>{errors.phone}</div>}
          </div>

          <div>
            <label style={{ fontWeight: 600 }}>Password</label>
            <input name="password" type="password" value={form.password} onChange={onChange} placeholder="Enter password" style={inputStyle} />
            {errors.password && <div style={errStyle}>{errors.password}</div>}
          </div>

          <div>
            <label style={{ fontWeight: 600 }}>Confirm password</label>
            <input name="confirm" type="password" value={form.confirm} onChange={onChange} placeholder="Re-enter password" style={inputStyle} />
            {errors.confirm && <div style={errStyle}>{errors.confirm}</div>}
          </div>

          <div style={{ gridColumn: "1 / -1", marginTop: 6 }}>
            <button type="submit" disabled={submitting} style={{ padding: "10px 20px", borderRadius: 8, background: "#512da8", color: "#fff", border: "none", fontWeight: 700 }}>
              {submitting ? "Creating…" : "Create account"}
            </button>
            <button type="button" onClick={() => navigate(-1)} style={{ marginLeft: 12, padding: "10px 14px", borderRadius: 8 }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// simple inline styles for inputs/errors
const inputStyle = {
  display: "block",
  width: "100%",
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #ddd",
  marginTop: 6,
  boxSizing: "border-box",
};

const errStyle = {
  color: "#b91c1c",
  fontSize: 13,
  marginTop: 6,
};
