import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import './header.css'
import Navigation from './Navigation'

import { useTheme } from '../context/Context';

const Header =  () => {
  const {isDark, toggleTheme} = useTheme();
  const location = useLocation()

  return (
    <header className="header">
      <div className="nav-brand">Web Development Labs</div>
      <nav className="header-nav">
        <Link 
          to="/lab1" 
          className={location.pathname === '/lab1' ? 'nav-btn active' : 'nav-btn'}
        >
          Лаб 1
        </Link>
        <Link 
          to="/lab2" 
          className={location.pathname === '/lab2' ? 'nav-btn active' : 'nav-btn'}
        >
          Лаб 2
        </Link>
      </nav>
      <button onClick={toggleTheme}>
        {isDark ? '🌙' : '☀️'}
      </button>
    </header>
  )
}

export default Header