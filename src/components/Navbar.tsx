import { DEMO_URL } from "../constants";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          <a href="#" className="text-xl font-bold text-slate-900 tracking-tight">
            CapitalAnchor
          </a>
          <div className="flex items-center gap-6 md:gap-8">
            <a
              href="#features"
              className="text-slate-600 hover:text-slate-900 font-medium text-sm transition-colors hidden sm:inline"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-slate-600 hover:text-slate-900 font-medium text-sm transition-colors hidden sm:inline"
            >
              How It Works
            </a>
            <a
              href={DEMO_URL}
              className="inline-flex items-center justify-center px-5 py-2.5 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-colors text-sm shadow-sm"
            >
              Book a Private Demo
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
