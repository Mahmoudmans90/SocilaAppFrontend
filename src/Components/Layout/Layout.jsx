import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import { ToastContainer } from "react-toastify";
import { useContext } from "react";
import { AuthContext } from "../AuthContext/AuthContext";

const Layout = () => {
  const { IsloggedIn } = useContext(AuthContext);
  return (
    <>
      {IsloggedIn() && <Header />}
      <ToastContainer />
      <div className=" bg-slate-950 text-slate-100 relative">
        <div className="absolute bg-violet-600/20 blur-[120px] top-0 left-0 w-full h-full inset-0 -z-1"></div>

        <Outlet />
      </div>

      {IsloggedIn() && <Footer />}
    </>
  );
};

export default Layout;
