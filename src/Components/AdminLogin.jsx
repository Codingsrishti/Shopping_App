import { useEffect, useState } from "react";
import logo from "../assets/logo.jpg";
import "../Styles/AdminLogin.css"; // changed to AdminLogin.css for clarity
import { ToastContainer, toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [admins, setAdmins] = useState([]);
  const navigate = useNavigate();

  // Fetch admin data from API
  useEffect(() => {
    axios
      .get("http://localhost:3000/Admin")
      .then((res) => setAdmins(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Handle login
  function login_admin(e) {
    e.preventDefault();
    const isPresent = admins.filter(
      (admin) =>
        admin.email === email.trim() && admin.password === password.trim()
    );

    if (isPresent.length > 0) {
      toast.success("Login Successful ✅");
      setTimeout(() => navigate("/Admin-homepage"), 1000);
    } else {
      toast.error("Invalid Email or Password ❌");
    }
  }

  return (
    <div className="admin-login-page">
      <ToastContainer />
      <form className="admin-login-card" onSubmit={login_admin}>
        <fieldset>
          <legend className="login-legend">
            <img src={logo} alt="Logo" className="login-logo" />
            <span>Admin Login</span>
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

          <p className="register-text">
            Don’t have an account?{" "}
            <Link to="/admin-sign" className="register-link">
              Register here
            </Link>
          </p>
        </fieldset>
      </form>
    </div>
  );
}

export default AdminLogin;
