const Problem = () => {
  const problems = [
    {
      title: "Tracking commitments in spreadsheets",
      description: "Manual data entry leads to errors and version control nightmares across your team.",
    },
    {
      title: "Manual investor updates via email",
      description: "Time-consuming email threads make it impossible to maintain consistent communication.",
    },
    {
      title: "No centralized performance dashboard",
      description: "Scattered data sources prevent real-time visibility into your raise performance.",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 text-center mb-20">
          The Problem
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-slate-50 rounded-xl p-8 shadow-sm hover:shadow transition-shadow border border-slate-100"
            >
              <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-4">
                {problem.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;

