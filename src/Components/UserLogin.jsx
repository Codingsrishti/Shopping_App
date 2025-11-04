import { useState } from "react";
import logo from "../assets/logo.jpg";
import "../Styles/UserLogin.css";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function UserLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function validation(e) {
    e.preventDefault();

    // Simple hardcoded validation
    if (email === "sg@gmail.com" && password === "123") {
      toast.success("Login Successful ✅");
      setTimeout(() => navigate("/Admin-homepage"), 1000);
    } else {
      toast.error("Invalid Email or Password ❌");
    }
  }

  return (
    <div className="user-login-page">
      <ToastContainer />
      <form className="user-login-card" onSubmit={validation}>
        <fieldset>
          <legend className="login-legend">
            <img src={logo} alt="App Logo" className="login-logo" />
            <span>User Login</span>
          </legend>

          <label>Email</label>
          <input
            type="email"
            required
            value={email}
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            required
            value={password}
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="login-btn">
            Login
          </button>
        </fieldset>
      </form>
    </div>
  );
}

export default UserLogin;
