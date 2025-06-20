import React from "react";
import PropTypes from "prop-types";

const NewButton = ({
  children = "Contact Us",
  onClick,
  className = "",
  type = "button",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-fit h-fit px-[40px] py-[10px] text-white text-[24px] font-medium border-[2px] border-white rounded-[24px] mt-[47px]
        flex items-center justify-center gap-[10px] ${className}`}
    >
      {children}
    </button>
  );
};

NewButton.propTypes = {
  children: PropTypes.node,
  onClick: PropTypes.func,
  className: PropTypes.string,
  type: PropTypes.string,
};

export default NewButton;
