import React from 'react'

export default function FooterButton() {
    return (
        <div>
            <div className="flex space-x-4  justify-center">
                <input type="email" placeholder="Enter your email" className="border px-4 py-2 mb-6 border rounded-lg border-gray-700 rounded-xl py-2 px-4 text-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />   

                <button className="bg-black text-white py-2 px-4 rounded-lg bg-gradient-to-r from-blue-500 px-4 py-2 mb-6 border rounded-lg to-purple-600 text-white  text-3xl">Get Updates</button>
            </div>
        </div>
    )
}
