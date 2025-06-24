import React from 'react'

function Button({ onClick, title, className = "" }) {
    return (
        <div>
            <button onClick={onClick} className = {`bg-[#8E44AD] text-white text-xs lg:text-sm py-2 px-4 ${className}`}>
                {title}
            </button>
        </div>
    )
}

export default Button
