import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './project/Header'
import Footer from './project/Footer'
import { Provider, useTheme } from './context/Context' 

import Lab1 from './pages/Lab1'
import Lab2 from './pages/Lab2'

function AppContent() {
  const { isDark } = useTheme()

  return (
    <div className={`app ${isDark ? 'dark' : 'light'}`}>
      <Header />
      <div className="content-area">
        <Routes>
          <Route path="/lab1" element={<Lab1 />} />
          <Route path="/lab2" element={<Lab2 />} />
          <Route path="/" element={<Lab1 />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Provider>
      <AppContent />
    </Provider>
  )
}

export default App