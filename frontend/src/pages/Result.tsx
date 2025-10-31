import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Result() {
  const loc = useLocation();
  const nav = useNavigate();
  const state = loc.state as any;

  if (!state) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center bg-[#FAFAFA]">
        <p className="text-gray-600">No booking information found.</p>
        <button
          onClick={() => nav("/")}
          className="mt-4 px-4 py-2 bg-gray-800 text-white rounded-lg text-sm hover:bg-gray-700 transition"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const { success, booking, message } = state;
  const refId = booking?._id?.slice(-8).toUpperCase() || "XXXXXXX";

  return (
    <div className="min-h-[calc(100vh-70px)] flex flex-col items-center justify-center ">
    
      {success ? (
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 text-white"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={3}
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      ) : (
        <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mb-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 text-white"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={3}
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
      )}

      {/* Title */}
      <h1 className="text-[20px] font-semibold text-gray-900">
        {success ? "Booking Confirmed" : "Booking Failed"}
      </h1>

      {/* Ref ID or Message */}
      <p className="text-gray-600 mt-1 text-sm">
        {success ? (
          <>
            Ref ID: <span className="font-medium">{refId}</span>
          </>
        ) : (
          message || "Something went wrong. Please try again."
        )}
      </p>

      {/* Button */}
      <button
        onClick={() => nav("/")}
        className="mt-5 px-4 py-1.5 bg-gray-100 text-gray-700 rounded text-xs border border-gray-200 hover:bg-gray-200 transition"
      >
        Back to Home
      </button>
    </div>
  );
}
