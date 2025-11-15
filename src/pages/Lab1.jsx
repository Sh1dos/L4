import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, incrementByAmount, reset } from '../store/slice'
import Container from '../project/Container'
import Button from '../project/Button'

const Lab1 = () => {
  const [notification, setNotification] = useState('')
  const location = useLocation()

  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  const handleIncrementByFive = () => {
    dispatch(incrementByAmount(5))
  }

  useEffect(() => {
    setNotification('Переключились на Лаб 1')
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

  const statusStyles = {
    position: 'fixed',
    top: '80px',
    right: '20px',
    background: '#2ecc71',
    color: 'white',
    padding: '8px 15px',
    borderRadius: '5px',
    fontSize: '14px',
    zIndex: 1000
  }

  return (
    <div>
      {notification && (
        <div style={notificationStyles}>
          {notification}
        </div>
      )}

      {status && (
        <div style={statusStyles}>
          {status}
        </div>
      )}
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src="/vite.svg" className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src="/src/assets/react.svg" className="logo react" alt="React logo" />
        </a>
      </div>
      <Container>
        <h1>Hello World App</h1>
        <div className="card">
          <button onClick={() => dispatch(increment())}>
            count is {count}
          </button>
          <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button onClick={() => dispatch(increment())} variant="primary">
              +1
            </Button>
            <Button onClick={() => dispatch(decrement())} variant="primary">
              -1
            </Button>
            <Button onClick={handleIncrementByFive} variant="primary">
              +5
            </Button>
            <Button onClick={() => dispatch(reset())} variant="secondary">
              Reset
            </Button>
          </div>
        </div>
        <p className="read-the-docs">
          Click on the Vite and React logos to learn more
        </p>
      </Container>
    </div>
  )
}

export default Lab1