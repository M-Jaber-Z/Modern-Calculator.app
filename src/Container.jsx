import React from 'react'
import DataContainer from './DataContainer'
import BtnContainer from './BtnContainer'
import { useState } from 'react'
function Container() {

  const [value, setValue] = useState('')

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
      <DataContainer value={value} />
      <BtnContainer addNumber={addNumber} equal={equal} reset={reset} del={del} />
    </div>
  )
}

export default Container