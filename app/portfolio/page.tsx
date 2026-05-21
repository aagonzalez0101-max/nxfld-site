const placeholderProjects = [
  { id: 1, client: "Coming Soon", category: "Content Creation" },
  { id: 2, client: "Coming Soon", category: "Social Media Management" },
  { id: 3, client: "Coming Soon", category: "Paid Ads" },
  { id: 4, client: "Coming Soon", category: "Strategy" },
  { id: 5, client: "Coming Soon", category: "Content Creation" },
  { id: 6, client: "Coming Soon", category: "Social Media Management" },
];

const Portfolio = () => {
  return (
    <div className="pt-24 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="text-[#c9a84c] text-sm tracking-[0.3em] uppercase mb-4">Our Work</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Portfolio</h1>
          <p className="text-[#f5f5f5]/60 text-lg max-w-2xl leading-relaxed">
            Real results for real businesses. More coming soon as we continue to grow with our clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {placeholderProjects.map((project) => (
            <div
              key={project.id}
              className="aspect-video border border-[#c9a84c]/20 hover:border-[#c9a84c]/50 transition-colors relative overflow-hidden group flex items-end"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#c9a84c]/5 to-transparent" />
              <div className="relative p-6 w-full">
                <span className="text-xs text-[#c9a84c] tracking-widest uppercase">{project.category}</span>
                <p className="text-[#f5f5f5]/30 text-sm mt-1">{project.client}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center border border-[#c9a84c]/20 p-12">
          <p className="text-[#c9a84c] text-sm tracking-[0.3em] uppercase mb-4">Be One of the First</p>
          <h2 className="text-3xl font-bold mb-4">Want to See Your Business Here?</h2>
          <p className="text-[#f5f5f5]/60 mb-8 max-w-xl mx-auto">
            We&apos;re actively working with small businesses and would love to add your results to our portfolio.
          </p>
          <a
            href="/contact"
            className="inline-block px-10 py-4 bg-[#c9a84c] text-[#0a0a0a] font-bold tracking-wide hover:bg-[#e8c97e] transition-colors"
          >
            Work With Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
