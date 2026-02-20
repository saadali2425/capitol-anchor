const items = [
  {
    title: "Secure Architecture",
    description:
      "Enterprise-grade authentication and role-based access control.",
  },
  {
    title: "Cloud Hosted",
    description:
      "Reliable, secure infrastructure with encrypted communication.",
  },
  {
    title: "Designed for Capital Raises",
    description:
      "Purpose-built for real estate sponsors managing investor commitments.",
  },
];

const Credibility = () => {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 text-center mb-20">
          Built for Serious Sponsors
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-slate-50/80 rounded-xl p-10 shadow-sm border border-slate-100"
            >
              <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-4">
                {item.title}
              </h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Credibility;
