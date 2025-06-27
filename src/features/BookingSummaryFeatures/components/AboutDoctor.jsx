import Doctor from "@src/assets/jpg/Doctor.jpg";
import { CONSTANT_BOOKINGSUMMARY_ABOUT } from "@src/components/constants/constants";
import "@src/features/BookingSummaryFeatures/styles/styles.css";
import { useParams } from "react-router-dom";
import { useDoctorList } from "@src/context/DoctorListContext";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const AboutDoctor = () => {
  const { id } = useParams();
  const { doctors } = useDoctorList();
  const selectedDoctor = doctors.find((doc) => doc.id.toString() === id);

  const images = selectedDoctor?.images || [Doctor, Doctor, Doctor];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 1000,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="flex flex-col sm:flex-row gap-10 md:flex-row justify-center w-[100%]  md:gap-12 lg:gap-16 xl:gap-18 px-4 sm:px-6  max-[640px]:items-center mt-12 my-20 items-center">
      <div className="bg-light-light-purple shadow-[0_0_10px_rgba(142,68,173,0.45)] rounded-md w-[70%] sm:w-[45%] md:w-[40%]  lg:w-[35%] xl:w-[35%] flex justify-center p-3  pb-8 source-sans h-auto lg:h-auto xl:h-auto flex-col">
        <div className="flex justify-between items-center">
          <span className="text-xl font-semibold font-Source_Sans_Pro text-black">
            {CONSTANT_BOOKINGSUMMARY_ABOUT.OFFICE}
          </span>
          <span className="text-sm font-semibold font-Source_Sans_Pro text-medium-gray1 ">
            {`${images.length} Photos`}
          </span>
        </div>
        <Slider {...sliderSettings}>
          {images.map((img, index) => (
            <div key={index}>
              <img
                src={img}
                alt={`Doctor ${index + 1}`}
                className="w-full object-cover rounded h-80"
              />
            </div>
          ))}
        </Slider>
      </div>
      <div className="w-[70%] sm:w-[42%] md:w-[45%] xl:w-[50%] h-auto flex flex-col gap-4 source-sans md:gap-4 lg:gap-3 xl:gap-8 md:text-sm">
        <div className="text-xl md:text-2xl font-semibold font-Poppins heading-at-1000 font-poppins">
          {CONSTANT_BOOKINGSUMMARY_ABOUT.ABOUT}
        </div>
        <p className="text-xl md:text-lg text-dark-gary font-Poppins text-at-1000 font-poppins ">
          {selectedDoctor.about}
        </p>
      </div>
    </div>
  );
};
export default AboutDoctor;
