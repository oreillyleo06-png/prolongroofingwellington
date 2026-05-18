import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/prolong-logo.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-black">
      <div className="container-x flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center" onClick={() => setOpen(false)} aria-label="Prolong Roofing home">
          <img src={logo} alt="Prolong Roofing" className="h-10 md:h-12 w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-[#111] hover:opacity-60 transition"
              activeProps={{ className: "text-sm font-semibold underline underline-offset-8" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
          <a href="tel:+6448033359" className="flex items-center gap-2 text-sm font-semibold border border-black px-4 py-2 hover:bg-black hover:text-white transition">
            <Phone size={14} /> (04) 803 3359
          </a>
        </nav>

        <button
          className="lg:hidden p-2 -mr-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 top-16 bg-black z-50 lg:hidden flex flex-col">
          <nav className="flex flex-col gap-2 p-8">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="text-white text-3xl font-bold py-3 border-b border-white/10"
              >
                {l.label}
              </Link>
            ))}
            <a href="tel:+6448033359" className="mt-8 btn btn-light">
              <Phone size={18} /> (04) 803 3359
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
