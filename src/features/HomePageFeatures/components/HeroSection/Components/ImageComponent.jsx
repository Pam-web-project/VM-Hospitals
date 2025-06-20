import React from "react";
import Image1 from "@src/assets/png/Doctor.png";
import Card from "@src/features/HomePageFeatures/components/HeroSection/Components/Card";
import Card2 from "@src/features/HomePageFeatures/components/HeroSection/Components/Card2";
import Card3 from "@src/features/HomePageFeatures/components/HeroSection/Components/Card3";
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
