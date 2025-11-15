import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, incrementByAmount, reset } from '../store/slice'
import Container from '../project/Container'
import Button from '../project/Button'

const Lab1 = () => {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  const handleIncrementByFive = () => {
    dispatch(incrementByAmount(5))
  }

  return (
    <div>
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