"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
export default function TableOrderPage() {
    const [loading, setLoading] = useState(false);
const [success, setSuccess] = useState("");
const [error, setError] = useState("");
async function handleReservation(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  alert("Reservation form handler is running!");

  const form = event.currentTarget;
  const formData = new FormData(form);

  setLoading(true);
  setSuccess("");
  setError("");


  const reservation = {
    customer_name: formData.get("customer_name") as string,
    phone: formData.get("phone") as string,
    reservation_date: formData.get("reservation_date") as string,
    reservation_time: formData.get("reservation_time") as string,
    guests: Number(formData.get("guests")),
    special_requests: formData.get("special_requests") as string,
  };

  try {
  const { error } = await supabase
    .from("reservations")
    .insert(reservation);

  if (error) {
    alert("Supabase error: " + error.message);
    setError(error.message);
    setLoading(false);
    return;
  }

  alert("Reservation saved successfully!");
  setSuccess("Your reservation request has been received!");
  form.reset();

} catch (err) {
  alert("Request failed: " + String(err));
  setError(String(err));
} finally {
  setLoading(false);
}

  setLoading(false);

  if (error) {
    console.error("Reservation error:", error.message);
    setError("We couldn't submit your reservation. Please try again.");
    return;
  }

  setSuccess("Your reservation request has been received! We'll be in touch.");

  form.reset();
}
  return (
    <main className="min-h-screen bg-[#F5EFE5] px-6 py-24 text-[#38251E]">

      {/* Page Introduction */}
      <section className="mx-auto max-w-3xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-[#B96E50]">
          Dine with us
        </p>

        <h1 className="mt-5 font-serif text-4xl font-bold md:text-6xl">
          Make Yourself at Home.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#38251E]/75">
          Whether you're planning a visit or already seated at Maas Cafe,
          we're here to make your dining experience effortless.
        </p>
      </section>

      {/* Customer Options */}
      <section className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-2">

        {/* Table Reservation */}
        <div className="rounded-3xl bg-white/60 p-8 shadow-sm md:p-10">
          <p className="text-sm uppercase tracking-widest text-[#B96E50]">
            Before you arrive
          </p>

          <h2 className="mt-4 font-serif text-3xl font-bold">
            Reserve a Table
          </h2>

          <p className="mt-5 leading-7 text-[#38251E]/75">
            Planning a meal with us? Reserve your table ahead of time
            and we'll be ready to welcome you.
          </p>

          <form
  onSubmit={handleReservation}
  className="mt-8 space-y-5"
>
  <div>
    <label className="mb-2 block text-sm font-medium">
      Your Name
    </label>
    <input
      type="text"
      name="customer_name"
      required
      placeholder="Enter your full name"
      className="w-full rounded-xl border border-[#38251E]/20 bg-[#F5EFE5] px-4 py-3 outline-none focus:border-[#B96E50]"
    />
  </div>

  <div>
    <label className="mb-2 block text-sm font-medium">
      Phone Number
    </label>
    <input
      type="tel"
      	name="phone"
      required
      placeholder="e.g. 0712345678"
      className="w-full rounded-xl border border-[#38251E]/20 bg-[#F5EFE5] px-4 py-3 outline-none focus:border-[#B96E50]"
    />
  </div>

  <div>
    <label className="mb-2 block text-sm font-medium">
      Reservation Date
    </label>
    <input
      type="date"
      name="reservation_date"
      required
      className="w-full rounded-xl border border-[#38251E]/20 bg-[#F5EFE5] px-4 py-3 outline-none focus:border-[#B96E50]"
    />
  </div>

  <div>
    <label className="mb-2 block text-sm font-medium">
      Preferred Time
    </label>
    <input
      type="time"
      name="reservation_time"
      required
      className="w-full rounded-xl border border-[#38251E]/20 bg-[#F5EFE5] px-4 py-3 outline-none focus:border-[#B96E50]"
    />
  </div>

  <div>
    <label className="mb-2 block text-sm font-medium">
      Number of Guests
    </label>
    <select
      name="guests"
      required
      defaultValue=""
      className="w-full rounded-xl border border-[#38251E]/20 bg-[#F5EFE5] px-4 py-3 outline-none focus:border-[#B96E50]"
    >
      <option value="" disabled>Select number of guests</option>
      <option value="1">1 Guest</option>
      <option value="2">2 Guests</option>
      <option value="3">3 Guests</option>
      <option value="4">4 Guests</option>
      <option value="5">5 Guests</option>
      <option value="6">6 Guests</option>
      <option value="7">7 Guests</option>
      <option value="8">8 Guests</option>
    </select>
  </div>

  <div>
    <label className="mb-2 block text-sm font-medium">
      Special Requests (Optional)
    </label>
    <textarea
      name="special_requests"
      rows={3}
      placeholder="Anything we should know?"
      className="w-full rounded-xl border border-[#38251E]/20 bg-[#F5EFE5] px-4 py-3 outline-none focus:border-[#B96E50]"
    />
  </div>

  <button
  type="submit"
  disabled={loading}
  className="w-full rounded-full bg-[#38251E] px-7 py-3 text-sm text-[#F5EFE5] transition hover:bg-[#674638] disabled:cursor-not-allowed disabled:opacity-60"
>
  {loading ? "Submitting..." : "Make a Reservation"}
</button>

  {success && (
  <p className="text-sm text-[#777B58]">
    {success}
  </p>
)}

{error && (
  <p className="text-sm text-red-600">
    {error}
  </p>
)}
</form>
        </div>

        {/* Table Ordering */}
        <div className="rounded-3xl bg-white/60 p-8 shadow-sm md:p-10">
          <p className="text-sm uppercase tracking-widest text-[#B96E50]">
            Already here?
          </p>

          <h2 className="mt-4 font-serif text-3xl font-bold">
            Order from Your Table
          </h2>

          <p className="mt-5 leading-7 text-[#38251E]/75">
            No need to wait. Scan the QR code on your table,
            explore our menu and place your order directly.
          </p>

          <div className="mt-8 rounded-2xl border border-dashed border-[#B96E50]/50 p-5 text-center">
            <p className="text-sm text-[#777B58]">
              Your table's QR code will take you directly to the ordering menu.
            </p>
          </div>
        </div>

      </section>

    </main>
  );
}
