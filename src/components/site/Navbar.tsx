import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/prolong-logo-white.png";
import { SITE, telHref } from "@/content/site";

const links = [
  { to: "/services", label: "Services" },
  { to: "/our-work", label: "Our work" },
  { to: "/gutter-cleaning", label: "Gutter cleaning" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-ink text-white border-b border-ink-line">
      <div className="wrap flex items-center justify-between h-16 md:h-[4.5rem]">
        <Link to="/" onClick={() => setOpen(false)} aria-label="Prolong Roofing home" className="flex items-center">
          <img src={logo} alt="Prolong Roofing" width={166} height={45} className="h-9 md:h-10 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-[0.95rem] text-mist hover:text-white transition-colors"
              activeProps={{ className: "!text-white underline underline-offset-[0.45em] decoration-[1.5px]" }}
            >
              {l.label}
            </Link>
          ))}
          <a href={telHref} className="flex items-center gap-2 font-semibold text-white pl-2">
            <Phone size={16} aria-hidden /> {SITE.phoneDisplay}
          </a>
          <Link to="/contact" className="btn btn-white !min-h-[2.75rem] !py-2">
            Get a free quote
          </Link>
        </nav>

        <div className="flex items-center gap-1 lg:hidden">
          <a href={telHref} className="p-3" aria-label={`Call ${SITE.phoneDisplay}`}>
            <Phone size={22} aria-hidden />
          </a>
          <button
            type="button"
            className="p-3 -mr-3"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 top-16 bg-ink z-50 lg:hidden overflow-y-auto">
          <nav aria-label="Mobile" className="wrap flex flex-col py-6">
            <Link to="/" onClick={() => setOpen(false)} className="text-2xl font-semibold py-4 border-b border-ink-line">
              Home
            </Link>
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="text-2xl font-semibold py-4 border-b border-ink-line"
              >
                {l.label}
              </Link>
            ))}
            <a href={telHref} className="btn btn-white mt-8">
              <Phone size={18} aria-hidden /> Call Darryl {SITE.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
