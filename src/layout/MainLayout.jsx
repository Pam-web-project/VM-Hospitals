import Navbar from "@src/components/common/Navbar/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "@src/components/common/footer/Footer";
import HomeFeatures from "@src/features/HomePageFeatures/HomeFeatures";
import About from "@src/features/HomePageFeatures/components/AboutPage/About";
import OurServices from "@src/features/HomePageFeatures/components/ourservices/OurServices";
import GetInTouch from "@src/features/HomePageFeatures/components/GetInTouch/GetInTouch";
import NewsAndEvents from "@src/features/HomePageFeatures/components/NewsAndEvents/NewsAndEvents";
import HeroSection from "@src/features/HomePageFeatures/components/HeroSection/HeroSection";
import HorizontalAccordion from "@src/features/HomePageFeatures/components/Accordion/HorizontalAccordion";
import { useEffect } from "react";

const MainLayout = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <nav>
        <Navbar />
      </nav>
      <main>
        <HomeFeatures />
        <Outlet />
        <HeroSection />
        <About />
        <HorizontalAccordion />
        <OurServices />
        <GetInTouch />
        <NewsAndEvents />
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default MainLayout;
