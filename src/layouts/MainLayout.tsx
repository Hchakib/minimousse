import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/molecules/Footer";
import "./MainLayout.css";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="site">
      <Navbar />
      <main className="site-content">
        <div className="container">{children}</div>{" "}
        {/* ⬅️ centre toutes les pages */}
      </main>
      <Footer />
    </div>
  );
}
