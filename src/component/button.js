import React from 'react'

export default function Button() {
  return (
    <div className="flex space-x-4 p-20 justify-center">
        <button className="bg-black text-white py-2 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-xl text-3xl">Shop Collection</button>
        <button className="border border-black text-black py-2 px-4 text-3xl rounded">Learn More</button>
    </div>
  )
}
