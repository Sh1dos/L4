import React, { useEffect, useState } from 'react' 
import { useLocation } from 'react-router-dom'   
import Container from '../project/Container'

const Lab2 = () => {
  const [notification, setNotification] = useState('')
  const location = useLocation()

  useEffect(() => {
    setNotification('Переключились на Лаб 2')
    const timer = setTimeout(() => setNotification(''), 2000)
    return () => clearTimeout(timer)
  }, [location.pathname])

  const notificationStyles = {
    position: 'fixed',
    top: '575px',
    right: '20px',
    background: '#3498db',
    color: 'white',
    padding: '10px 20px',
    borderRadius: '5px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    zIndex: 1000
  }

  return (
      <div>
        {notification && (
          <div style={notificationStyles}>
            {notification}
          </div>
        )}
      <Container>
        <h2>Лаб 2: Page Layout</h2>
        <p>
          В этой лабораторной работе демонстрируется макет страницы с компонентами Header, Footer и Content
        </p>
      
        <div style={{ 
          height: '150px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          backgroundColor: '#375a7dff',
          borderRadius: '10px',
          border: '2px solid #000000ff',
          margin: '2rem 0'
        }}>
          <div style={{ textAlign: 'center' }}>
            <h3>Реализованные компоненты</h3>
            <p>Header  Content  Footer</p>
          </div>
        </div>
      
        <p style={{ marginTop: '2rem', fontStyle: 'italic' }}>
          Используй навигацию выше для переключения между лабораторными
        </p>
      </Container>
    </div>
  )
}

export default Lab2