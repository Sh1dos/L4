import React from 'react'
import Container from '../project/Container'

const Lab2 = () => {
  return (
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
  )
}

export default Lab2