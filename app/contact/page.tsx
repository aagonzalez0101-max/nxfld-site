"use client";

import { useState } from "react";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", business: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-24 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-16">
          <p className="text-[#c9a84c] text-sm tracking-[0.3em] uppercase mb-4">Reach Out</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Let&apos;s Talk</h1>
          <p className="text-[#f5f5f5]/60 text-lg leading-relaxed">
            Tell us about your business and what you&apos;re trying to achieve. We&apos;ll take it from there.
          </p>
        </div>

        {submitted ? (
          <div className="border border-[#c9a84c]/40 p-12 text-center">
            <div className="w-12 h-0.5 bg-[#c9a84c] mx-auto mb-6" />
            <h2 className="text-2xl font-bold mb-3">We Got It.</h2>
            <p className="text-[#f5f5f5]/60">We&apos;ll be in touch with you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-[#f5f5f5]/60 mb-2 tracking-wide">Your Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full bg-transparent border border-[#c9a84c]/20 focus:border-[#c9a84c] px-4 py-3 text-[#f5f5f5] outline-none transition-colors"
                  placeholder="John Smith"
                />
              </div>
              <div>
                <label className="block text-sm text-[#f5f5f5]/60 mb-2 tracking-wide">Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full bg-transparent border border-[#c9a84c]/20 focus:border-[#c9a84c] px-4 py-3 text-[#f5f5f5] outline-none transition-colors"
                  placeholder="john@yourbusiness.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-[#f5f5f5]/60 mb-2 tracking-wide">Business Name</label>
              <input
                type="text"
                name="business"
                value={form.business}
                onChange={handleChange}
                className="w-full bg-transparent border border-[#c9a84c]/20 focus:border-[#c9a84c] px-4 py-3 text-[#f5f5f5] outline-none transition-colors"
                placeholder="Your Business"
              />
            </div>
            <div>
              <label className="block text-sm text-[#f5f5f5]/60 mb-2 tracking-wide">What do you need help with?</label>
              <textarea
                name="message"
                required
                value={form.message}
                onChange={handleChange}
                rows={5}
                className="w-full bg-transparent border border-[#c9a84c]/20 focus:border-[#c9a84c] px-4 py-3 text-[#f5f5f5] outline-none transition-colors resize-none"
                placeholder="Tell us about your business and your goals..."
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-[#c9a84c] text-[#0a0a0a] font-bold tracking-wide hover:bg-[#e8c97e] transition-colors"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;
