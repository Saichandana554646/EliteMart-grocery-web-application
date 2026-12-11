import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/common/Header";
import BottomNav from "../components/common/BottomNav";
import Footer from "../components/Footer";
import LocationModal from "../components/LocationModal";

export default function CustomerLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <Header />
      <main className="container-elite page" key={pathname}><Outlet /></main>
      <Footer />
      <BottomNav />
      <LocationModal />
    </>
  );
}
