import React from 'react'

export default function Header() {
    return (
        <div className="container mx-auto px-4 py-16 text-center" id="home">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-gray-900 via-gray-800 to-black bg-clip-text text-transparent mb-6 leading-tight">
                Step Into
                <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mt-4">
                    Style
                </span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover premium footwear that combines comfort, style, and unmatched quality. 
                Elevate your wardrobe with our exclusive collection.
            </p>
        </div>
    )
}
