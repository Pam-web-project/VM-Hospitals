import Navbar from "@src/components/common/Navbar/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "@src/components/common/footer/Footer";

const MainLayout = () => {
  return (
    <>
      <nav>
        <Navbar />
      </nav>
      <main>
        <Outlet />
      </main>
      <footer>
        <Footer/>
      </footer>
    </>
  );
};

export default MainLayout;
