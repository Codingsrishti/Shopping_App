import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
import "../Styles/AdminSignup.css";

function AdminSignup() {
  const [admin, setAdmin] = useState({
    username: "",
    email: "",
    password: "",
    c_password: "",
    phone: "",
    profile: "",
    age: "",
  });

  // Handle input change
  function handleForm(e) {
    const { name, value } = e.target;
    setAdmin((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Handle registration
  function register_admin(e) {
    e.preventDefault();

    // Simple validation
    if (!admin.username || !admin.email || !admin.password) {
      toast.error("Please fill all required fields ❌");
      return;
    }

    if (admin.password !== admin.c_password) {
      toast.error("Passwords do not match ❌");
      return;
    }

    axios
      .post("http://localhost:3000/Admin", admin)
      .then((res) => {
        toast.success("Admin Registered Successfully ✅");
        setAdmin({
          username: "",
          email: "",
          password: "",
          c_password: "",
          phone: "",
          profile: "",
          age: "",
        });
      })
      .catch((err) => {
        toast.error("Registration Failed ❌");
      });
  }

  return (
    <div className="admin-signup-page">
      <ToastContainer />
      <form className="admin-signup-card" onSubmit={register_admin}>
        <h2>Admin Registration</h2>

        <label>Username</label>
        <input
          type="text"
          name="username"
          value={admin.username}
          onChange={handleForm}
          placeholder="Enter your username"
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={admin.email}
          onChange={handleForm}
          placeholder="Enter your email"
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={admin.password}
          onChange={handleForm}
          placeholder="Enter password"
          required
        />

        <label>Confirm Password</label>
        <input
          type="password"
          name="c_password"
          value={admin.c_password}
          onChange={handleForm}
          placeholder="Re-enter password"
          required
        />

        <label>Age</label>
        <input
          type="number"
          name="age"
          value={admin.age}
          onChange={handleForm}
          placeholder="Enter your age"
        />

        <label>Phone</label>
        <input
          type="tel"
          name="phone"
          value={admin.phone}
          onChange={handleForm}
          placeholder="Enter your phone number"
        />

        <label>Profile</label>
        <input
          type="text"
          name="profile"
          value={admin.profile}
          onChange={handleForm}
          placeholder="Enter your profile title"
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default AdminSignup;
