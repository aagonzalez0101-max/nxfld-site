"use client";

import { useState } from "react";

const services = [
  {
    title: "Content Creation",
    desc: "We create photos, videos, reels, and graphics built to stop the scroll. Every piece is made with your brand and audience in mind.",
    items: ["Short-form video (Reels, TikTok)", "Photography", "Graphic design", "Caption & copywriting"],
  },
  {
    title: "Social Media Management",
    desc: "We run your social pages end to end — posting, engaging, and growing your audience while you focus on your business.",
    items: ["Daily/weekly posting", "Comment & DM management", "Platform growth", "Monthly reporting"],
  },
  {
    title: "Strategy",
    desc: "No guesswork. We build a real plan around your goals, your market, and your customers.",
    items: ["Brand audit", "Competitor research", "Content calendar", "Growth roadmap"],
  },
  {
    title: "Paid Ads",
    desc: "We run targeted ad campaigns that put your business in front of the people most likely to buy.",
    items: ["Meta Ads (Facebook & Instagram)", "Ad copy & creative", "Audience targeting", "Performance tracking"],
  },
];

const placeholderProjects = [
  { id: 1, category: "Content Creation" },
  { id: 2, category: "Social Media Management" },
  { id: 3, category: "Paid Ads" },
  { id: 4, category: "Strategy" },
  { id: 5, category: "Content Creation" },
  { id: 6, category: "Social Media Management" },
];

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", business: "", message: "" });

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  if (submitted) {
    return (
      <div className="border border-[#c9a84c]/40 p-12 text-center">
        <div className="w-12 h-0.5 bg-[#c9a84c] mx-auto mb-6" />
        <h2 className="text-2xl font-bold mb-3">We Got It.</h2>
        <p className="text-[#f5f5f5]/60">We&apos;ll be in touch with you shortly.</p>
      </div>
    );
  }

  return (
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
  );
};

const Home = () => {
  return (
    <>
      {/* Hero */}
      <section id="home" className="relative min-h-screen flex flex-col px-6 pt-20 pb-6">

        {/* Social icons — pinned right under navbar */}
        <div className="flex justify-center gap-4 sm:gap-6 flex-wrap py-4">
          <a href="https://www.instagram.com/nxfldmedia/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-icon p-3 border border-[#c9a84c]/30 hover:border-[#c9a84c] hover:bg-[#c9a84c]/10 hover:scale-110 transition-all duration-300">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-[#c9a84c]">
              <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.8"/>
              <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.8"/>
              <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
            </svg>
          </a>

          <a href="https://www.tiktok.com/@nxfld.media" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="social-icon p-3 border border-[#c9a84c]/30 hover:border-[#c9a84c] hover:bg-[#c9a84c]/10 hover:scale-110 transition-all duration-300">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-[#c9a84c]">
              <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>

          <a href="#" aria-label="Facebook" className="social-icon p-3 border border-[#c9a84c]/30 hover:border-[#c9a84c] hover:bg-[#c9a84c]/10 hover:scale-110 transition-all duration-300">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-[#c9a84c]">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>

          <a href="https://x.com/nxfldmedia" target="_blank" rel="noopener noreferrer" aria-label="X" className="social-icon p-3 border border-[#c9a84c]/30 hover:border-[#c9a84c] hover:bg-[#c9a84c]/10 hover:scale-110 transition-all duration-300">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-[#c9a84c]">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#c9a84c] text-sm tracking-[0.3em] uppercase mb-6">Social Media Management</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            We Help Small Businesses{" "}
            <span className="text-[#c9a84c]">Show Up Online.</span>
          </h1>
          <p className="text-[#f5f5f5]/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            NXFLD handles your content, management, strategy, and ads — so you can focus on what you do best.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="px-8 py-4 bg-[#c9a84c] text-[#0a0a0a] font-bold tracking-wide hover:bg-[#e8c97e] transition-colors"
            >
              Let&apos;s Work Together
            </a>
            <a
              href="#services"
              className="px-8 py-4 border border-[#c9a84c]/50 text-[#c9a84c] font-semibold tracking-wide hover:border-[#c9a84c] hover:bg-[#c9a84c]/10 transition-colors"
            >
              See What We Do
            </a>
          </div>
        </div>

        <a href="#services" className="scroll-hint absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#c9a84c]/50 hover:text-[#c9a84c] transition-colors animate-bounce">
          <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>

      </section>

      {/* Services */}
      <section id="services" className="px-6 py-24 border-t border-[#c9a84c]/10">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#c9a84c] text-sm tracking-[0.3em] uppercase mb-4">What We Offer</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-[#f5f5f5]/60 text-lg max-w-2xl mb-16 leading-relaxed">
            We handle the online side of your business from top to bottom — content, management, strategy, and ads.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((s) => (
              <div key={s.title} className="p-8 border border-[#c9a84c]/20 hover:border-[#c9a84c]/50 transition-colors">
                <div className="w-10 h-0.5 bg-[#c9a84c] mb-6" />
                <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
                <p className="text-[#f5f5f5]/60 mb-6 leading-relaxed">{s.desc}</p>
                <ul className="space-y-2">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-[#f5f5f5]/70">
                      <span className="w-1.5 h-1.5 bg-[#c9a84c] rounded-full flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="px-6 py-24 border-t border-[#c9a84c]/10">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#c9a84c] text-sm tracking-[0.3em] uppercase mb-4">Our Work</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Portfolio</h2>
          <p className="text-[#f5f5f5]/60 text-lg max-w-2xl mb-16 leading-relaxed">
            Real results for real businesses. More coming soon as we continue to grow with our clients.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {placeholderProjects.map((project) => (
              <div
                key={project.id}
                className="aspect-video border border-[#c9a84c]/20 hover:border-[#c9a84c]/50 transition-colors relative overflow-hidden flex items-end"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#c9a84c]/5 to-transparent" />
                <div className="relative p-6 w-full">
                  <span className="text-xs text-[#c9a84c] tracking-widest uppercase">{project.category}</span>
                  <p className="text-[#f5f5f5]/30 text-sm mt-1">Coming Soon</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-24 border-t border-[#c9a84c]/10">
        <div className="max-w-3xl mx-auto">
          <p className="text-[#c9a84c] text-sm tracking-[0.3em] uppercase mb-4">Reach Out</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Let&apos;s Talk</h2>
          <p className="text-[#f5f5f5]/60 text-lg leading-relaxed">
            Tell us about your business and what you&apos;re trying to achieve. We&apos;ll take it from there.
          </p>
          <a href="tel:+19729758414" className="inline-flex items-center gap-3 mt-4 mb-16 text-[#c9a84c] hover:text-[#e8c97e] transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.02z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-lg font-semibold tracking-wide">(972) 975-8414</span>
          </a>
          <ContactForm />
        </div>
      </section>
    </>
  );
};

export default Home;
