import About from "@src/features/HomePageFeatures/components/AboutPage/About";
import HorizontalAccordion from "@src/features/HomePageFeatures/components/Accordion/HorizontalAccordion";
import GetInTouch from "@src/features/HomePageFeatures/components/GetInTouch/GetInTouch";
import HeroSection from "@src/features/HomePageFeatures/components/HeroSection/HeroSection";
import NewsAndEvents from "@src/features/HomePageFeatures/components/NewsAndEvents/NewsAndEvents";
import OurServices from "@src/features/HomePageFeatures/components/ourservices/OurServices";
import Branches from "@src/features/HomePageFeatures/Branches";
import Career from "@src/features/HomePageFeatures/Career";

function HomeFeatures() {
  return (
    <>
      <HeroSection />
      <About />
      <HorizontalAccordion />
      <OurServices />
      <Branches />
      <Career />
      <GetInTouch />
      <NewsAndEvents />

      
    </>
  );
}

export default HomeFeatures;
