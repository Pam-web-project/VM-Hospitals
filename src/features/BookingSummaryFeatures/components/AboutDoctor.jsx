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
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
  <div className="max-[640px]:flex justify-center pl-0">
      <div className="flex  md:flex-row justify-between items-center max-w-[1440px] mx-13 w-[90%] mt-16 gap-15 pl-7 mb-30 pl-at-767 width-at-640 content-width-64">
      <div className="w-full md:w-[43%]  rounded shadow-[0_0_10px_rgba(142,68,173,0.45)] p-5 bg-light-light-purple flex flex-col gap-4 width-at-1280 width-at-800 width-at-770 width-at-767 width-at-640 ">
        <div className="flex justify-between items-center">
          <span className="text-xl font-semibold font-Source_Sans_Pro text-black">
            {CONSTANT_BOOKINGSUMMARY_ABOUT.OFFICE}
          </span>
          <span className="text-sm font-semibold font-Source_Sans_Pro text-medium-gray ">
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
      <div className="w-full md:w-[54%] flex flex-col gap-2 max-[640px]:w-[84%]">
        <div className="text-xl md:text-2xl font-semibold font-Poppins heading-at-1000 font-poppins">
          {CONSTANT_BOOKINGSUMMARY_ABOUT.ABOUT}
        </div>
        <p className="text-xl md:text-lg text-dark-gary font-Poppins text-at-1000 font-poppins ">
          {selectedDoctor.about}
        </p>
      </div>
    </div>
  </div>
  );
};
export default AboutDoctor;

