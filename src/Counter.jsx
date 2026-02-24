import React, { useState } from 'react'
import Message from './Message'

function Counter() {
    const [number, setNumber] = useState(0)
    const increase = () =>{
        setNumber(number+1)
    }
    const decrease = () =>{
        setNumber(number-1)
    }
  return (
    <div className='bg-white rounded-2xl p-20 flex justify-center items-center flex-col gap-7'>
        <p className='text-4xl font-sans flex justify-center items-center'>React Counter</p>
        <div className='bg-blue-500 flex justify-center items-center w-90 h-30 rounded-3xl'>{number}</div>
        <div>
        <button onClick={increase} className='bg-green-600 justify-center items-center w-20 h-10 m-5' >+</button>
        <button onClick={decrease} className='bg-red-700 justify-center items-center w-20 h-10 m-5'>-</button>
        </div>
        {number > 5 ? <Message number={number} /> : null}
        
    </div>
  )
}

export default Counter