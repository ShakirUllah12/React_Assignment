import React, { useState } from 'react'

const ClickTracker = () => {
    const[count,setCount]=useState(0);
    const handleClick = () => {
        setCount(count + 1);
      };
  return (
    <div className="p-5">
      <h2 className="text-xl mb-3">Total Clicks: {count}</h2>

      <button onClick={handleClick} className="bg-blue-500 text-white px-4 py-2 m-2">
        Like
      </button>

      <button onClick={handleClick} className="bg-green-500 text-white px-4 py-2 m-2">
        Share
      </button>

      <button onClick={handleClick} className="bg-red-500 text-white px-4 py-2 m-2">
        Subscribe
      </button>
    </div>
  )
}

export default ClickTracker
