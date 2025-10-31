import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Details from "./pages/Details";
import Checkout from "./pages/Checkout";
import Result from "./pages/Result";
import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F9F9F9]">
      {/* Navbar */}
      <Navbar />

      {/* Toast placed just below navbar */}
      <div className="relative z-50">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              marginTop: "70px", // Adjust for navbar height
            },
          }}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/experience/:id" element={<Details />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/result" element={<Result />} />
        </Routes>
      </div>
    </div>
  );
}
