import React from "react";
import { RootNavbar } from "@/components/RootNavbar";
import Footer from "@/components/Footer";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <RootNavbar />

      <div className="p-6 mt-10">{children}</div>

      <Footer />
    </>
  );
};

export default Layout;
