import React from 'react'

export default function FooterSection() {
  return (
    <div className="bg-gray-700 text-white py-20 px-9 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <h4 className="text-xl font-bold">StepIntoStyle</h4>
        <p>Premium footwear for the modern lifestyle.</p>
      </div>
      <div className='font-semibold mb-4'>
        <h4 className="text-lg font-semibold">Quick Links</h4>
        <ul>
          <li><a href="#" className="hover:text-blue-500">Home</a></li>
          <li><a href="#" className="hover:text-blue-500">Products</a></li>
          <li><a href="#" className="hover:text-blue-500">Contact</a></li>
        </ul>
      </div>

      <div className='font-semibold mb-4'>
        <h4 className="flex justify-center space-x-4">Follow Us</h4>
        <a href='#' className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">📘</a>
        <a href='#' className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">🐦</a>
        <a href='#' className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">📸</a>
      </div>
      <div className="border-t  border-gray-800 pt-8">
        <p className="text-gray-400 justify-center">&copy; 2024 StepIntoStyle. All rights reserved.</p>
      </div>

    </div>
  )
}
