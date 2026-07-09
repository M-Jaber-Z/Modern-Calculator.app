import React from 'react'
import DataContainer from './DataContainer'
import BtnContainer from './BtnContainer'
import { useState } from 'react'
function Container({ setBgColor }) {

  const [value, setValue] = useState('')

  const [BtnBgColor, setBtnBgColor] = useState({
    btnbgcolor: "hsl(221,38%,21%)",
    inputcolor: 'hsl(224,48%,16%)',
    color: 'white'
  })


  function addNumber(num) {
    setValue(value + num)

  }

  const equal = () => {
    setValue(eval(value).toString())
  }

  const reset = () => {
    setValue(" ")
  }
  function del() {
    setValue((prev) => prev.slice(0, -1))
  }

  return (
    <div className=' w-130 h-150'>
      <DataContainer value={value} BtnBgColor={BtnBgColor} setBtnBgColor={setBtnBgColor} setBgColor={setBgColor} />
      <BtnContainer addNumber={addNumber} equal={equal} reset={reset} del={del} BtnBgColor={BtnBgColor} />
    </div>
  )
}

export default Container