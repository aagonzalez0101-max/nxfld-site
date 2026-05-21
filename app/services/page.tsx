import Link from "next/link";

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

const Services = () => {
  return (
    <div className="pt-24 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="text-[#c9a84c] text-sm tracking-[0.3em] uppercase mb-4">What We Offer</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-[#f5f5f5]/60 text-lg max-w-2xl leading-relaxed">
            We handle the online side of your business from top to bottom — content, management, strategy, and ads.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s) => (
            <div key={s.title} className="p-8 border border-[#c9a84c]/20 hover:border-[#c9a84c]/50 transition-colors">
              <div className="w-10 h-0.5 bg-[#c9a84c] mb-6" />
              <h2 className="text-2xl font-bold mb-3">{s.title}</h2>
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

        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold mb-4">Not sure what you need?</h2>
          <p className="text-[#f5f5f5]/60 mb-8">Let&apos;s hop on a quick call and figure it out together.</p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-[#c9a84c] text-[#0a0a0a] font-bold tracking-wide hover:bg-[#e8c97e] transition-colors"
          >
            Talk to Us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
