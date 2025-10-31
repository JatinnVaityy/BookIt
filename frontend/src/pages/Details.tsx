import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getExperience } from "../api";
import { useFetch } from "../hooks/useFetch";
import type { Experience, Slot } from "../types";

export default function Details() {
  const { id } = useParams<{ id: string }>();
  const nav = useNavigate();

  // ✅ Safe API call with fallback
  const { data, loading, error } = useFetch(() => getExperience(id ?? ""), [id]);

  const experience = data as Experience | null;
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<Slot | null>(null);
  const [qty, setQty] = useState(1);

  if (loading)
    return (
      <div className="flex justify-center items-center h-full text-gray-500">
        Loading details...
      </div>
    );

  if (error || !experience)
    return (
      <div className="flex justify-center items-center h-full text-red-600">
        Experience not found
      </div>
    );

  const basePrice = experience.pricePerPerson;
  const taxes = Math.round(basePrice * 0.06);
  const total = basePrice * qty + taxes;

  const availableDates = experience.slots?.map((s) => s.date) || [];
  const uniqueDates = Array.from(new Set(availableDates));

  const timesForSelectedDate: Slot[] =
    selectedDate && experience.slots
      ? experience.slots.filter((s) => s.date === selectedDate)
      : experience.slots || [];

  function handleCheckout() {
    if (!selectedDate || !selectedTime) {
      alert("Please select a date and time slot");
      return;
    }
    nav("/checkout", {
      state: { experience, slot: selectedTime, qty },
    });
  }

  return (
    <div className="h-[calc(100vh-64px)] overflow-hidden bg-[#F9F9F9]">
      {/* ✅ Back Button */}
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-4">
        <button
          onClick={() => nav(-1)}
          className="flex items-center gap-2 text-gray-700 hover:text-black transition"
        >
          <ArrowLeft size={18} />
          <span className="text-lg font-medium"> Details</span>
        </button>
      </div>

      {/* ✅ Main Content */}
      <div className="max-w-6xl mx-auto py-4 px-6 md:px-8 grid md:grid-cols-[2fr_1fr] gap-10 h-[calc(100vh-80px)]">
        {/* LEFT SECTION (scrollable) */}
        <div className="overflow-y-auto pr-2 custom-scroll">
          <img
            src={experience.images?.[0]}
            alt={experience.title}
            className="w-full h-[360px] object-cover rounded-xl shadow-sm"
          />

          <h2 className="text-xl font-semibold mt-5">{experience.title}</h2>
          <p className="text-gray-600 mt-2 text-sm leading-relaxed">
            Curated small-group experience. Certified guide. Safety first with
            gear included. Helmet and life jackets along with an expert will
            accompany in {experience.title.toLowerCase()}.
          </p>

          {/* Choose Date */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-2">Choose date</h3>
            <div className="flex flex-wrap gap-2">
              {uniqueDates.map((date) => (
                <button
                  key={date}
                  onClick={() => {
                    setSelectedDate(date);
                    setSelectedTime(null);
                  }}
                  className={`px-4 py-1.5 rounded-md border text-sm transition ${
                    selectedDate === date
                      ? "bg-yellow-400 text-black font-medium border-yellow-400"
                      : "bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200"
                  }`}
                >
                  {new Date(date).toLocaleDateString("en-IN", {
                    month: "short",
                    day: "numeric",
                  })}
                </button>
              ))}
            </div>
          </div>

          {/* Choose Time */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-2">Choose time</h3>
            <div className="flex flex-wrap gap-2">
              {timesForSelectedDate.length > 0 ? (
                timesForSelectedDate.map((slot) => {
                  const soldOut = slot.availableSeats <= 0;
                  const selected = selectedTime?._id === slot._id;
                  return (
                    <button
                      key={slot._id}
                      disabled={soldOut}
                      onClick={() => setSelectedTime(slot)}
                      className={`px-4 py-1.5 rounded-md border text-sm transition ${
                        soldOut
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : selected
                          ? "border-yellow-400 bg-yellow-50 text-gray-800"
                          : "border-gray-200 hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      {slot.time}{" "}
                      {soldOut ? (
                        <span className="ml-1 text-xs text-gray-400">
                          Sold out
                        </span>
                      ) : (
                        <span className="ml-1 text-xs text-red-500">
                          {slot.availableSeats} left
                        </span>
                      )}
                    </button>
                  );
                })
              ) : (
                <p className="text-xs text-gray-500">No available slots</p>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              All times are in IST (GMT +5:30)
            </p>
          </div>

          {/* About Section */}
          <div className="mt-6 mb-10">
            <h3 className="text-sm font-semibold mb-2">About</h3>
            <div className="bg-gray-50 border rounded-md text-xs text-gray-500 px-3 py-2">
              Scenic routes, trained guides, and safety briefing. Minimum age 10.
            </div>
          </div>
        </div>

        {/* RIGHT SECTION (sticky price box) */}
        <div className="bg-[#F9F9F9] p-6 rounded-xl border border-gray-200 h-fit self-start shadow-sm sticky top-24">
          <div className="text-sm space-y-3">
            <div className="flex justify-between">
              <span>Starts at</span>
              <span className="text-gray-900 font-medium">₹{basePrice}</span>
            </div>

            <div className="flex justify-between items-center">
              <span>Quantity</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-2 border rounded hover:bg-gray-100"
                >
                  –
                </button>
                <span>{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="px-2 border rounded hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{basePrice * qty}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Taxes</span>
              <span>₹{taxes}</span>
            </div>

            <hr className="my-3 border-gray-300" />

            <div className="flex justify-between font-semibold text-gray-900">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            disabled={!selectedDate || !selectedTime}
            className={`mt-5 w-full py-2 rounded-md text-sm font-medium transition ${
              !selectedDate || !selectedTime
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-yellow-400 hover:bg-yellow-500 text-black"
            }`}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
