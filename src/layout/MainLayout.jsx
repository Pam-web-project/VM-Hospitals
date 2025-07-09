import Navbar from "@src/components/common/Navbar/Navbar";
import Footer from "@src/components/common/footer/Footer";
import { Outlet } from "react-router-dom";
import GoogleTranslate from '@src/GoogleTranslate'
const MainLayout = () => {
  return (
    <>
    <GoogleTranslate/>
      <nav>
        <Navbar />
      </nav>
      <main className="min-h-screen pt-[80px]  md:pt-[90px]">
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default MainLayout;
