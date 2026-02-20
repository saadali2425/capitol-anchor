const Solution = () => {
  const features = [
    {
      title: "Secure Investor Login",
      description: "Enterprise-grade security with individual investor access portals.",
    },
    {
      title: "Commitment Tracking Dashboard",
      description: "Real-time visibility into all investor commitments and status updates.",
    },
    {
      title: "Raise Summary Overview",
      description: "Comprehensive dashboard showing progress, milestones, and key metrics.",
    },
    {
      title: "Exportable Performance Reports",
      description: "Professional PDF reports ready to share with investors and stakeholders.",
    },
  ];

  return (
    <section id="features" className="py-24 md:py-32 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 text-center mb-20">
          The Solution
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow transition-shadow border border-slate-100"
            >
              <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solution;

