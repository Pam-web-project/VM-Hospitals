import React from "react";
import Image1 from "../../../assets/Image1.png";
import Card from "./Card";
import Card2 from "./Card2";
import Card3 from "./Card3";
function ImageComponent() {
  return (
    <div className="relative">
      <img
        src={Image1}
        alt="Hospital"
        className="w-full max-w-full h-auto object-contain zoom-in-out-element"
      />
      <Card />
      <Card2 />
      <Card3 />
    </div>
  );
}

export default ImageComponent;
