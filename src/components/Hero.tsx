import { DEMO_URL } from "../constants";

const Hero = () => {
  return (
    <section className="relative py-24 md:py-36 lg:py-40 bg-gradient-to-b from-slate-50 via-white to-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 mb-8 leading-[1.1] tracking-tight">
            Modernize Your Capital Raise
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 mb-12 leading-relaxed max-w-3xl mx-auto">
            CapitalAnchor helps real estate sponsors manage investor commitments, track performance, and deliver institutional-grade reporting — all within a secure, centralized portal.
          </p>
          <div className="flex flex-col items-center gap-6">
            <a
              href={DEMO_URL}
              className="inline-flex items-center justify-center px-10 py-4 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-colors shadow-md hover:shadow-lg"
            >
              Book a Private Demo
            </a>
            <a
              href="#how-it-works"
              className="text-sm text-slate-500 hover:text-slate-700 font-medium transition-colors"
            >
              See how it works
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
