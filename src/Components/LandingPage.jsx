import React from 'react'
import '../Styles/LandingPage.css'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.jpg'

function LandingPage() {
  return (
    <div className='LandingPage'>
      <header className="logo-container">
        <img src={logo} alt="App Logo" className="app-logo" />
        <h1 className="main-title">Welcome to Our App</h1>
      </header>

      <div className="login-options">
        <Link to='/admin-login' className='card'>
          <img 
            src="https://img.freepik.com/premium-vector/technology-concept-vector-illustration-featuring-consulting-design-flat-style-elements_1226483-4088.jpg" 
            alt="Admin Login" 
          />
          <h2>Admin Login</h2>
        </Link>

        <Link to='/user-login' className='card'>
          <img 
            src="https://cdn-icons-png.freepik.com/512/1077/1077114.png" 
            alt="User Login" 
          />
          <h2>User Login</h2>
        </Link>
      </div>
    </div>
  )
}

export default LandingPage
