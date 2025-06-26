import { forwardRef } from "react";

const Button = forwardRef(({ title, onClick, className = "" }, ref) => {
    return (
        <button
            ref={ref}
            onClick={onClick}
            className={` text-white text-xs lg:text-sm py-2 px-4  cursor-pointer  ${className}`}
        >
            {title}
        </button>
    );
});

export default Button;
