import { Outlet } from "react-router-dom";
import Navbar from "../NavBar";
import Footer from "../home/footer";

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow pt-16">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;


