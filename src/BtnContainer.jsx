import React from 'react'
// import DataContainer from './DataContainer'

function BtnContainer({ addNumber, equal, reset, del, BtnBgColor }) {


  return (
    <div className='w-full h-7/10 grid grid-cols-4 grid-rows-4 gap-3 p-2 rounded-sm' style={{
      backgroundColor: BtnBgColor.btnbgcolor
    }}>
      <button onClick={() => addNumber('7')}>7</button>
      <button onClick={() => addNumber('8')}>8</button>
      <button onClick={() => addNumber('9')}>9</button>
      <button onClick={del}>DEL</button>
      <button onClick={() => addNumber('4')}>4</button>
      <button onClick={() => addNumber('5')}>5</button>
      <button onClick={() => addNumber('6')}>6</button>
      <button onClick={() => addNumber('+')}>+</button>
      <button onClick={() => addNumber('1')}>1</button>
      <button onClick={() => addNumber('2')}>2</button>
      <button onClick={() => addNumber('3')}>3</button>
      <button onClick={() => addNumber('-')}>-</button>
      <button onClick={() => addNumber('.')}>.</button>
      <button onClick={() => addNumber('0')}>0</button>
      <button onClick={() => addNumber('/')}>/</button>
      <button onClick={() => addNumber('*')}>*</button>
      <section className='flex justify-around items-center w-129 h-20 p-4'>
        <button id='resetBtn' onClick={reset}>RESET</button>
        <button id='equalBtn' onClick={equal}>=</button>
      </section>
    </div>
  )
}

export default BtnContainer

// bg-[hsl(221,38%,21%)]