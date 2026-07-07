import React from 'react'
import { useState } from 'react'

function DataContainer({value}) {
    return (
        <div className='w-full h-3/10 py-3'>
            <section className=' w-full h-1/3 flex justify-between items-center'>
                <div>
                    <h1 className='text-white text-3xl font-bold'>Calculator</h1>
                </div>
                <div className='flex justify-end items-center w-1/2 h-full'>
                    <p className='text-white font-semibold'>THEME</p>
                    <button id='ThBtn'>1</button>
                    <button id='ThBtn'>2</button>
                    <button id='ThBtn'>3</button>
                </div>
            </section>
            <section className=' w-full h-2/3'>
                <input type="text" value={value} readOnly className='bg-[hsl(224,48%,16%)] w-full h-full text-white p-5 text-4xl font-bold rounded-sm border-none outline-none' />
            </section>
        </div>
    )
}

export default DataContainer