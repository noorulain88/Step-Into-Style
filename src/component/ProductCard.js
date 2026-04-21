import React from 'react'

export default function ProductCard({ name, price, src }) {
  return (


    <div className="bg-white p-4 w-full mx-auto rounded-2xl hover:scale-105 shadow-lg transition-transform duration-300">
      <img src={src} className='rounded-xl w-full' />
      <h3>{name}</h3>
      <p>${price}</p>

    </div>



  )
}
