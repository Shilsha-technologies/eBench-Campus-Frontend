import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from '../../assets/eBenchCampu.png';
import whiteLogo from '../../assets/ebenchwhite.png';

export function Logo({ nav, item = false, heigth = 70, width = 180 }) {
  return (
    <div
      className="flex items-center gap-2.5 cursor-pointer shrink-0"
      onClick={() => nav("landing")}
    >
      <div className="rounded-[10px] bg-linear-to-br flex items-center justify-baseline">
        <img
          src={item ? whiteLogo : logo}
          width={item ? width : 110}
          height={item ? heigth : 120}
          alt="logo"
          className="h-auto max-w-[90px] sm:max-w-[110px]"
        />
      </div>
    </div>
  );
}

// ─── NAVBAR ────────────────────────────────────────────────────────────

function Navbar({ nav }) {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = (id) => {
    setMobileOpen(false);
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const links = [
    { label: "Features", id: "features" },
    { label: "How It Works", id: "how-it-works" },
    { label: "Review", id: "review" },
    { label: "Contact Us", id: "contact-section" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#E2EDF8] px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex items-center justify-between h-16">
        <Logo nav={nav} />

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm text-[#6B84A0]">
          {links.map((l) => (
            <span
              key={l.id}
              onClick={() => handleScroll(l.id)}
              className="cursor-pointer font-medium hover:text-blue-500 transition-colors whitespace-nowrap"
            >
              {l.label}
            </span>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden md:flex gap-2 lg:gap-3 items-center">
          <button
            onClick={() => navigate("/login")}
            className="text-sm cursor-pointer font-semibold text-blue-500 px-3 lg:px-4 py-2 hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap"
          >
            Log in
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="text-sm cursor-pointer font-bold text-white px-4 lg:px-5 py-2.5 rounded-xl bg-linear-to-r from-blue-500 to-sky-400 shadow-[0_6px_20px_rgba(43,127,255,0.35)] hover:shadow-[0_8px_24px_rgba(43,127,255,0.45)] hover:-translate-y-0.5 transition-all whitespace-nowrap"
          >
            Start Free Trial
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg text-[#0F2744] hover:bg-blue-50 transition-colors"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 pb-4 pt-2 border-t border-[#E2EDF8]">
          {links.map((l) => (
            <span
              key={l.id}
              onClick={() => handleScroll(l.id)}
              className="cursor-pointer font-medium text-sm text-[#6B84A0] hover:text-blue-500 hover:bg-blue-50 px-3 py-2.5 rounded-lg transition-colors"
            >
              {l.label}
            </span>
          ))}

          <div className="flex flex-col gap-2 mt-3 px-1">
            <button
              onClick={() => {
                setMobileOpen(false);
                navigate("/login");
              }}
              className="w-full text-sm cursor-pointer font-semibold text-blue-500 px-4 py-2.5 border border-blue-200 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Log in
            </button>

            <button
              onClick={() => {
                setMobileOpen(false);
                navigate("/signup");
              }}
              className="w-full text-sm cursor-pointer font-bold text-white px-5 py-2.5 rounded-xl bg-linear-to-r from-blue-500 to-sky-400 shadow-[0_6px_20px_rgba(43,127,255,0.35)] hover:shadow-[0_8px_24px_rgba(43,127,255,0.45)] transition-all"
            >
              Start Free Trial
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;