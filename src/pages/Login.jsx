import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await api.get(
        `/users?email=${email}&password=${password}`
      );

      if (response.data.length > 0) {
        localStorage.setItem(
          "user",
          JSON.stringify(response.data[0])
        );

        navigate("/");
        window.location.reload();
      } else {
        alert("Invalid Credentials");
      }
    } catch (error) {
      console.error(error);
      alert("Login failed. Please try again.");
    }
  }

  return (
    <div className="login-container">

      {/* Login Form */}
      <div className="form-section">
        <div className="auth-card">
          <form onSubmit={handleSubmit}>
            <div className="login-text">
              <h2>Welcome Back</h2>
              <p>Sign in to continue your travel journey</p>
            </div>

            <input
              type="email"
              placeholder="Enter Email"
              required
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Enter Password"
              required
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit" className="auth-btn">
              Login
            </button>
          </form>
        </div>
      </div>

      {/* Travel Image */}
      <div className="image-section">
        <div className="overlay">
          <h1>Discover New Places</h1>
          <p>
            Explore breathtaking destinations, book amazing trips,
            and create unforgettable memories.
          </p>
        </div>
      </div>

    </div>
  );
}

export default Login;