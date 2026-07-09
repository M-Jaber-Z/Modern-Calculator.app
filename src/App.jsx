import React from 'react'
import Container from './Container'
import { useState } from 'react'


function App() {
  const [bgcolor, setBgColor] = useState('hsl(225,21%,49%)')
  
  return (
    <div className=' w-screen h-screen flex justify-center items-center' style={{
      backgroundColor: bgcolor
    }}>
      <Container setBgColor={setBgColor}/>
    </div>
  )
}

export default App


// bg-[hsl(225,21%,49%)]