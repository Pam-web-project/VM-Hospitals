import Navbar from "@src/components/common/Navbar/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "@src/components/common/footer/Footer";
import HomeFeatures from "@src/features/HomePageFeatures/HomeFeatures";

const MainLayout = () => {
  return (
    <>
      <nav>
        <Navbar />
      </nav>
      <main>
        <Outlet />
        <HomeFeatures />
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default MainLayout;
