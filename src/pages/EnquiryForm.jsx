// src/pages/EnquiryForm.jsx
import { useState } from "react";
import { getEnquiries, saveEnquiries } from "../utils/storage";
import { Link } from "react-router-dom";

export default function EnquiryForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.email || !form.message) {
      alert("Please fill all fields");
      return;
    }

    const newEnq = {
      id: "ENQ-" + Date.now(),
      ...form,
      date: new Date().toISOString(),
    };

    const list = getEnquiries();
    const updated = [newEnq, ...list];
    saveEnquiries(updated);

    alert("Enquiry submitted successfully!");

    setForm({
      name: "",
      phone: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-10 flex flex-col items-center">
      
      <div className="w-full max-w-xl rounded-3xl bg-slate-900/70 border border-slate-700/70 shadow-[0_0_40px_rgba(34,211,238,0.3)] p-6 md:p-8 relative overflow-hidden">
        
        <div className="absolute -top-8 -right-8 w-32 h-32 bg-cyan-400/20 rounded-full blur-2xl" />

        <h1 className="text-xl md:text-2xl font-semibold mb-4 text-center">
          Library Enquiry Form
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4 text-sm md:text-base">
          
          <div>
            <label className="block text-xs text-slate-300 mb-1">Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter your name"
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 
              focus:ring-2 focus:ring-cyan-400 focus:border-cyan-300 transition outline-none"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-300 mb-1">Phone Number</label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Enter phone number"
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 
              focus:ring-2 focus:ring-cyan-400 focus:border-cyan-300 transition outline-none"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-300 mb-1">Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Enter email"
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 
              focus:ring-2 focus:ring-cyan-400 focus:border-cyan-300 transition outline-none"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-300 mb-1">Message</label>
            <textarea
              rows="4"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Write your enquiry..."
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 
              focus:ring-2 focus:ring-cyan-400 focus:border-cyan-300 transition outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 
            text-slate-900 font-semibold shadow-[0_0_20px_rgba(34,211,238,0.8)] 
            hover:shadow-[0_0_25px_rgba(14,165,233,0.9)] hover:-translate-y-0.5 transition-all"
          >
            Submit Enquiry
          </button>
        </form>
      </div>

      <Link
        to="/"
        className="mt-6 text-xs md:text-sm text-cyan-300 hover:text-cyan-200 underline"
      >
        ⬅ Back to Home
      </Link>
    </div>
  );
}
