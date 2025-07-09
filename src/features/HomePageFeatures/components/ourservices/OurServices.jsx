import { useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import slide1 from "@src/assets/pngs/slider1.png";
import slide2 from "@src/assets/jpg/slide2.jpg";
import slide3 from "@src/assets/jpg/slide3.jpg";
import slide4 from "@src/assets/jpg/slide4.jpg";

import arrow from "@src/assets/svg/arrow.svg";
import vector from "@src/assets/svg/Vector.svg";

import { SERVICE_TEXT } from "@src/features/HomePageFeatures/constants/constants.js";
import { useNavigate } from "react-router-dom";

const services = [
  {
    id: 1,
    img: slide1,
    head: "Physiotherapy",
    desc: "Rebuild strength, relieve pain, and restore mobility with expert physiotherapy treatments.",
  },
  {
    id: 2,
    img: slide2,
    head: "Blood Bank",
    desc: "24/7 availability of safe, screened blood to support urgent medical and surgical needs.",
  },
  {
    id: 3,
    img: slide3,
    head: "Pharmacy",
    desc: "Access authentic medicines, verified stocks, and expert pharmacist advice at all times.",
  },
  {
    id: 4,
    img: slide4,
    head: "Laboratory",
    desc: "Fast, accurate testing from a NABL-accredited lab using fully automated diagnostic tools.",
  },
  {
    id: 5,
    img: slide1,
    head: "Radiology",
    desc: "Advanced MRI, CT, and X-ray imaging to support fast diagnosis and better treatment plans.",
  },
  {
    id: 6,
    img: slide2,
    head: "Emergency",
    desc: "Immediate life-saving care for trauma, cardiac arrest, poisoning, and other emergencies.",
  },
  {
    id: 7,
    img: slide3,
    head: "Surgical Unit ",
    desc: "Equipped for critical surgeries with experienced teams and robotic-assisted technology.",
  },
  {
    id: 8,
    img: slide4,
    head: "Healthcare",
    desc: "Personalized nursing, therapy, and vitals monitoring for patients from the comfort of home.",
  },
];

const OurServices = () => {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = services.length;
  const navigate = useNavigate();

  const handleClick = (serviceName) => {
    const encoded = encodeURIComponent(serviceName.trim());
    navigate(`/readmore/${encoded}`);
  };
  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    beforeChange: (_, newIndex) => setCurrentSlide(newIndex),
    responsive: [
      {
        breakpoint: 2560,
        settings: {
          slidesToShow: 4,
        },
      },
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
    <div id="services" className="section-offset md:pt-[10px]">
      <div className="section-offset flex justify-center items-center min-h-screen bg-white px-4 mb-12">
        <div className="w-full px-4 sm:px-6 md:px-10 xl:px-20 2xl:px-28 flex flex-col items-center relative">
          <div className="text-center w-[385px] h-[150px]">
            <p className="text-lg sm:text-xl md:text-3xl 2xl:text-4xl font-[poppins] font-semibold text-dark-gray tracking-[8%] p-3 h-[50%]">
              {SERVICE_TEXT.SECTION_SUBTITLE}
            </p>
            <p className="text-xl sm:text-2xl md:text-3xl 2xl:text-4xl font-[poppins] font-bold text-secondary-purple text-center tracking-[5%] w-full h-[50%] flex justify-center">
              {SERVICE_TEXT.SECTION_TITLE}
            </p>
          </div>

          <div className="relative w-full border-0">
            <Slider {...settings} ref={sliderRef}>
              {services.map((service) => (
                <div key={service.id}>
                  <div className="w-[80%] mx-auto bg-light-purple hover:scale-[1.01] transition-transform duration-700 ease-in-out rounded-lg shadow rounded-b-2xl overflow-hidden group">
                    <div className="bg-primary-purple overflow-hidden">
                      <img
                        src={service.img}
                        alt={service.head}
                        className="w-full h-[360px] object-cover transition-transform duration-500 ease-in-out group-hover:translate-y-2"
                      />
                    </div>
                    <div className="p-5">
                      <h1 className="text-lg font-semibold mb-2 pl-5 pr-5 text-gray">
                        {service.head}
                      </h1>
                      <p className="text-sm text-gray mb-1 h-[100px] font-[poppins] font-normal pl-5 pr-5">
                        {service.desc}
                      </p>
                      <button
                        className="p-2 text-gray rounded transition group-hover:text-primary-purple font-[poppins] font-extrabold pl-5 pr-5 cursor-pointer"
                        onClick={() => handleClick(service.head)}
                      >
                        <h4 className="flex items-center gap-2">
                          {SERVICE_TEXT.BUTTON_TEXT}
                          <div className="relative w-[20px] h-[40px]">
                            <img
                              src={arrow}
                              alt="arrow"
                              className="absolute top-0 left-0 w-full h-full transition-opacity duration-300 opacity-100 group-hover:opacity-0"
                            />
                            <img
                              src={vector}
                              alt="arrow-hover"
                              className="absolute top-0 left-0 w-full h-full transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                            />
                          </div>
                        </h4>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
          {currentSlide < totalSlides - 4 && (
            <button
              onClick={() => sliderRef.current.slickNext()}
              className="absolute top-[55%]  right-[2.5%] transform -translate-y-1/2 z-10 text-secondary-purple w-[40px] h-[40px] rounded-full transition"
            >
              <img src={vector} alt="next" className="w-full h-full" />
            </button>
          )}

          {currentSlide > 0 && (
            <button
              onClick={() => sliderRef.current.slickPrev()}
              className="absolute top-[55%] left-[2.5%] transform -translate-y-1/2 z-10 text-secondary-purple w-[40px] h-[40px] rounded-full transition"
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
  );
};

export default OurServices;
