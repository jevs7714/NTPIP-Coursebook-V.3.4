import React from 'react'
import { useNavigate } from 'react-router-dom'
import './homeNav.css'

const HomeNav: React.FC = () => {
  const navigate = useNavigate()

  const handleLoginClick = () => {
    navigate('/login')
  }

  const handleRegisterClick = () => {
    navigate('/signup')
  }

  return (
    <header className="header" id="home-header">
      <div className="header-content">
        <div className="logo-section">
          <h1 className="ntpip-logo">NTPIP</h1>
        </div>
        
        <nav className="navigation">
          <a href="#" className="nav-link header-nav-link">Home</a>
          <a href="#" className="nav-link header-nav-link">About</a>
          <a href="#" className="nav-link header-nav-link">Contacts</a>
        </nav>
        
        <div className="auth-buttons">
          <button className="btn btn-login" onClick={handleLoginClick}>Log in</button>
          <button className="btn btn-register" onClick={handleRegisterClick}>Register</button>
        </div>
      </div>
    </header>
  )
}

export default HomeNav
