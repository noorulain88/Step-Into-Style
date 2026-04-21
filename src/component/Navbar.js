import React from 'react'

export default function Navbar() {
    return (
        <nav className=' text-gray-700  shadow-9xl border-b-2 flex text-black bg-white font-xs p-2 text-lg  margin-left-2 justify-around fixed w-full top-0  hover:text-gray-900 font-medium transition-all duration-300 hover:scale-105'>
    


            <ul className='flex space-x-4 font-medium  '>

                <a href="#home">Home</a>
                <a href="#products">Products</a>
                <a href="#contact">Contact</a>
            </ul>

        </nav>
    )
}
