const HowItWorks = () => {
  const steps = [
    {
      number: "1",
      title: "Add Investors",
      description: "Import your investor list or add them manually with secure access credentials.",
    },
    {
      number: "2",
      title: "Track Commitments",
      description: "Monitor commitments in real-time with automated status updates and notifications.",
    },
    {
      number: "3",
      title: "Share Reports",
      description: "Generate and distribute professional performance reports with one click.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 text-center mb-20">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-slate-900 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-sm">
                {step.number}
              </div>
              <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-4">
                {step.title}
              </h3>
              <p className="text-slate-600 leading-relaxed max-w-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

