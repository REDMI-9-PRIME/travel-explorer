import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  function handleChange(e) {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await api.post("/users", user);

    navigate("/login");
  }

  return (
    <div className="register-container">

      {/* Left Side Form */}
      <div className="form-section">
        <div className="auth-card">
          <form onSubmit={handleSubmit}>
            <h2>Create Account</h2>
            <p>Join us and start your next adventure.</p>

            <input
              type="text"
              name="name"
              placeholder="Name"
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />

            <button className="auth-btn">
              Register
            </button>
          </form>
        </div>
      </div>

      {/* Right Side Travel Image */}
      <div className="image-section">
        <div className="overlay">
          <h1>Explore The World</h1>
          <p>
            Discover beautiful destinations, unforgettable journeys,
            and amazing travel experiences.
          </p>
        </div>
      </div>

    </div>
  );
}

export default Register;
