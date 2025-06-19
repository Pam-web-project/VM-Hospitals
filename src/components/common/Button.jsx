import React from 'react'

function Button({ title, className = "" }) {
    return (
        <div>
            <button className = {`bg-[#8E44AD] text-white text-xs lg:text-sm py-2 px-4 ${className}`}>
                {title}
            </button>
        </div>
    )
}

export default Button
