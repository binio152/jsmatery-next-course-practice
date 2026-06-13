import React from "react";
import { DashboardNavbar } from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <DashboardNavbar />
      <div className="p-6 mt-10">{children}</div>
      <Footer />
    </>
  );
};

export default Layout;
