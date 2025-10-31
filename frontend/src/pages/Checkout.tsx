import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { createBooking, validatePromo } from '../api';
import { toast } from 'react-hot-toast';
import type { Experience } from '../types';

type State = {
  experience: Experience;
  slot: any;
  qty: number;
};

export default function Checkout() {
  const loc = useLocation();
  const nav = useNavigate();
  const state = (loc.state || {}) as State;

  if (!state?.experience) {
    nav('/', { replace: true });
    return null;
  }

  const { experience, slot, qty } = state;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [promo, setPromo] = useState('');
  const [agree, setAgree] = useState(false);
  const [promoResp, setPromoResp] = useState<any>(null);
  const [loadingPromo, setLoadingPromo] = useState(false);
  const [loadingBook, setLoadingBook] = useState(false);

  const subtotal = experience.pricePerPerson * qty;
  const taxes = Math.round(subtotal * 0.06);
  const discount = promoResp?.valid ? promoResp.promo.discountAmount : 0;
  const total = subtotal + taxes - (discount || 0);

  // --- Handle Promo Code ---
  async function onApplyPromo() {
    if (!promo.trim()) return toast.error("Enter a promo code first");
    setLoadingPromo(true);
    try {
      const res = await validatePromo(promo, subtotal);
      setPromoResp(res);
      toast.success("Promo code applied successfully!");
    } catch {
      setPromoResp({ valid: false, message: 'Invalid promo code' });
      toast.error("Invalid promo code");
    } finally {
      setLoadingPromo(false);
    }
  }

  // --- Handle Booking ---
  async function onBook() {
    if (!name.trim()) {
      toast.error("Name is required");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      toast.error("Enter a valid email address");
      return;
    }
    if (!agree) {
      toast.error("You must agree to the terms before booking");
      return;
    }

    setLoadingBook(true);
    try {
      const payload: any = {
        experienceId: experience._id,
        slotId: slot._id,
        name,
        email,
        qty,
        promoCode: promoResp?.valid ? promoResp.promo.code : undefined,
      };

      const res = await createBooking(payload);
      toast.success("Booking confirmed!");
      nav('/result', { state: { success: true, booking: res.data } });
    } catch (e: any) {
      const msg = e?.response?.data?.message || 'Booking failed. Try again.';
      toast.error(msg);
      nav('/result', { state: { success: false, message: msg } });
    } finally {
      setLoadingBook(false);
    }
  }

  return (
    <div className="min-h-screen w-screen flex justify-center bg-[#F9F9F9] pb-10">
      <div className="max-w-6xl w-full mx-auto bg-transparent px-8 pt-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => nav(-1)}
            className="flex items-center gap-2 text-gray-700 hover:text-black transition"
          >
            <ArrowLeft size={18} />
            <h2 className="text-lg font-medium text-gray-800">Checkout</h2>
          </button>
        </div>

        {/* GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8 items-start">
          {/* LEFT FORM */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="block text-sm text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full border rounded-md p-2.5 bg-gray-100 focus:outline-none text-sm"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full border rounded-md p-2.5 bg-gray-100 focus:outline-none text-sm"
                />
              </div>
            </div>

            {/* Promo Code */}
            <div className="mt-4 flex gap-2">
              <input
                type="text"
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder="Promo code"
                className="flex-1 border rounded-md p-2.5 bg-gray-100 focus:outline-none text-sm"
              />
              <button
                onClick={onApplyPromo}
                disabled={!promo || loadingPromo}
                className="px-4 py-2 bg-black text-white text-sm rounded-md hover:bg-gray-800 transition"
              >
                {loadingPromo ? '...' : 'Apply'}
              </button>
            </div>
            {promoResp && (
              <p
                className={`text-sm mt-2 ${
                  promoResp.valid ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {promoResp.valid
                  ? `Promo applied: -₹${promoResp.promo.discountAmount}`
                  : promoResp.message}
              </p>
            )}

            {/* Agreement */}
            <div className="mt-5 flex items-center gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="accent-yellow-400"
              />
              <label>I agree to the terms and safety policy</label>
            </div>
          </div>

          {/* RIGHT SUMMARY CARD */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="text-sm text-gray-700 space-y-3">
              <div className="flex justify-between">
                <span>Experience</span>
                <span className="text-gray-900 font-medium">{experience.title}</span>
              </div>

              <div className="flex justify-between">
                <span>Date</span>
                <span className="text-gray-900">
                  {slot.date?.split('T')[0] || slot.date}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Time</span>
                <span className="text-gray-900">{slot.time || '09:00 am'}</span>
              </div>

              <div className="flex justify-between">
                <span>Qty</span>
                <span className="text-gray-900">{qty}</span>
              </div>

              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-gray-900">₹{subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span>Taxes</span>
                <span className="text-gray-900">₹{taxes}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹{discount}</span>
                </div>
              )}

              <hr className="my-4 border-gray-300" />

              <div className="flex justify-between text-base font-semibold text-gray-900">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button
              onClick={onBook}
              disabled={loadingBook}
              className="mt-6 w-full bg-[#FFD84D] hover:bg-[#FFCA28] transition py-3 rounded-lg font-medium text-black text-sm"
            >
              {loadingBook ? 'Processing...' : 'Pay and Confirm'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
