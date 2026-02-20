import { DEMO_URL } from "../constants";

const CTA = () => {
  return (
    <section className="py-24 md:py-32 bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Modernize Your Raise?
        </h2>
        <p className="text-xl text-slate-300 mb-10">
          Deliver a professional investor experience without spreadsheets.
        </p>
        <a
          href={DEMO_URL}
          className="inline-flex items-center justify-center px-10 py-4 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-100 transition-colors shadow-md hover:shadow-lg"
        >
          Book a Private Demo
        </a>
      </div>
    </section>
  );
};

export default CTA;

