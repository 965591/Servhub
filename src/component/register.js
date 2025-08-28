import React, { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import '../login.css';

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    const newUser = { username, email, password, phone, address };

    // Optional: Prevent duplicate registration using email
    const existingUser = JSON.parse(localStorage.getItem("user"));
    if (existingUser && existingUser.email === email) {
      alert("User already registered with this email.");
      return;
    }

    // Save user to local storage
    localStorage.setItem("user", JSON.stringify(newUser));

    alert("Registration successful!");
    navigate("/login"); // redirect to login page
  };

  return (
    <div className="center mt-4">
      <h1>Register</h1>
      <form onSubmit={handleRegister}>
        <div className="txt_field">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="txt_field">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="txt_field">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="txt_field">
          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div className="txt_field">
          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>

        <input type="submit" value="Register" />
        <div className="signup_link">
          Already Have An Account? <Link to="/login">Login</Link>
        </div>
      </form>
    </div>
  );
}

export default Register;
