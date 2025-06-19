import Navbar from "@src/components/common/Navbar/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "@src/components/common/footer/Footer";
import HomeFeatures from "@src/features/HomePageFeatures/HomeFeatures";
import About from "../features/HomePageFeatures/components/AboutPage/About";

const MainLayout = () => {
  return (
    <>
      <nav>
        <Navbar />
      </nav>
      <main>
        <Outlet />
        <HomeFeatures />
        <About />
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default MainLayout;
