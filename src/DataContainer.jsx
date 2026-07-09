import React from 'react'
import { useState } from 'react'

function DataContainer({ value, BtnBgColor, setBtnBgColor, setBgColor }) {
    return (
        <div className='w-full h-3/10 py-3'>
            <section className=' w-full h-1/3 flex justify-between items-center'>
                <div>
                    <h1 className='text-white text-3xl font-bold'>Calculator</h1>
                </div>
                <div className='flex justify-end items-center w-1/2 h-full'>
                    <p className='text-white font-semibold'>THEME</p>


                    <button id='ThBtn' onClick={() => {
                        setBtnBgColor({
                            inputcolor: 'hsl(224,48%,16%)',
                            btnbgcolor: 'hsl(221,38%,21%)',
                            color: 'white',
                        }), setBgColor('hsl(225,21%,49%')
                    }} >1</button>

                    <button id='ThBtn' onClick={() => {
                        setBtnBgColor({
                            inputcolor: 'white',
                            btnbgcolor: 'gray',
                            color: 'black',
                        }), setBgColor('lightgray')
                    }} >2</button>

                    <button id='ThBtn' onClick={() => {
                        setBtnBgColor({
                            inputcolor: 'white',
                            btnbgcolor: 'hsl(268, 47%, 21%)',
                            color: 'purple',
                        }), setBgColor('hsl(268, 71%, 12%)')
                    }}>3</button>
                </div>
            </section>
            <section className=' w-full h-2/3'>
                <input type="text" value={value} readOnly className=' w-full h-full text-white p-5 text-4xl font-bold rounded-sm border-none outline-none' style={{
                    backgroundColor: BtnBgColor.inputcolor,
                    color: BtnBgColor.color
                }} />
            </section>
        </div>
    )
}

export default DataContainer

// bg-[hsl(224,48%,16%)]`1