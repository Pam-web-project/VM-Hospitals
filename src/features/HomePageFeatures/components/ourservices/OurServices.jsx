import { useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import slide1 from "@src/assets/png/slider1.png";
import slide2 from "@src/assets/jpg/image2.jpg";
import slide3 from "@src/assets/jpg/image3.jpg";
import slide4 from "@src/assets/jpg/image40.jpg";

import arrow from "@src/assets/svg/arrow.svg";
import vector from "@src/assets/svg/Vector.svg";

import { SERVICE_TEXT } from "@src/features/HomePageFeatures/constants/constants.js";

const services = [
  { id: 1, img: slide1, head: "Physiotherapy" },
  { id: 2, img: slide2, head: "Blood Bank" },
  { id: 3, img: slide3, head: "Pharmacy" },
  { id: 4, img: slide4, head: "Laboratory" },
  { id: 5, img: slide1, head: "5th head" },
  { id: 6, img: slide2, head: "6th head" },
  { id: 7, img: slide3, head: "7t head" },
  { id: 8, img: slide4, head: "8th head" },
];

const OurServices = () => {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = services.length;

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: false,
    beforeChange: (oldIndex, newIndex) => setCurrentSlide(newIndex),
    responsive: [
      {
        breakpoint: 1440,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div id="services" className="section-offset">
      <div className="section-offset flex justify-center items-center min-h-screen bg-white px-4 mb-12">
        <div className="w-full max-w-[1300px] flex flex-col items-center ">
          <div className="text-center  w-[385px] h-[150px] ">
            <p className=" text-lg sm:text-xl md:text-3xl  font-[poppins] font-semibold text-[#222222]  tracking-[8%] p-3  h-[50%]">
              {SERVICE_TEXT.SECTION_SUBTITLE}
            </p>
            <p className="text-xl sm:text-2xl md:text-3xl font-[poppins] font-bold text-[#8E44AD] text-center tracking-[5%] w-[100%] p-0 h-[50%] flex justify-center  ">
              {SERVICE_TEXT.SECTION_TITLE}
            </p>
          </div>

          <div className="relative w-full border-0">
            <Slider {...settings} ref={sliderRef}>
              {services.map((service) => (
                <div key={service.id}>
                  <div className="w-[80%] mx-auto bg-[#F2E8F7] rounded-lg shadow rounded-b-2xl">
                    <img
                      src={service.img}
                      alt={service.head}
                      className="w-full h-[380px] object-cover bg-[#812DA4] pt-2"
                    />
                    <div className="p-5 group hover:bg-gray-100">
                      <h1 className="text-lg font-semibold mb-2 pl-5 pr-5">
                        {service.head}
                      </h1>
                      <p className="text-sm text-[#404040] mb-3 h-[100px] font-[poppins] font-normal pl-5 pr-5">
                        {SERVICE_TEXT.CARD_DESCRIPTION}
                      </p>
                      <button className="p-2 text-[#404040] rounded transition group-hover:text-[#812DA4] font-[poppins] font-extrabold pl-5 pr-5">
                        <h4 className="flex items-center gap-2">
                          {SERVICE_TEXT.BUTTON_TEXT}
                          <img
                            src={arrow}
                            alt="arrow"
                            className="w-[20px] h-[40px] group-hover:fill-[#812DA4]: rounded-full transition"
                          />
                        </h4>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>

            {currentSlide < totalSlides - 4 && (
              <button
                onClick={() => sliderRef.current.slickNext()}
                className="absolute top-1/2 right-4 transform -translate-y-1/2 z-10 text-[#8E44AD] w-[40px] h-[40px] rounded-full transition"
              >
                <img src={vector} alt="next" className="w-full h-full" />
              </button>
            )}

            {currentSlide > 0 && (
              <button
                onClick={() => sliderRef.current.slickPrev()}
                className="absolute top-1/2 left-4 transform -translate-y-1/2 z-10 text-[#8E44AD] w-[40px] h-[40px] rounded-full transition"
              >
                <img
                  src={vector}
                  alt="prev"
                  className="w-full h-full rotate-180"
                />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurServices;
