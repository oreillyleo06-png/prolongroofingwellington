import { Link } from "@tanstack/react-router";
import logo from "@/assets/prolong-logo-white.png";
import { SITE, telHref } from "@/content/site";

declare const __BUILD_YEAR__: string;

export default function Footer() {
  return (
    <footer className="bg-ink text-white pb-20 lg:pb-0">
      <div className="wrap py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img src={logo} alt="Prolong Roofing" width={166} height={45} className="h-11 w-auto" loading="lazy" />
          <p className="mt-5 text-mist max-w-xs">
            Roofers serving the whole of Wellington. Registered members of the Roofing Association of New Zealand.
          </p>
          <p className="mt-3 font-semibold">Our pledge: no leaks.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-base font-semibold mb-4">Services</h2>
          <ul className="space-y-2 text-mist">
            <li><Link to="/services" hash="re-roofing" className="hover:text-white">Re-roofing</Link></li>
            <li><Link to="/services" hash="roof-repairs" className="hover:text-white">Roof repairs and leaks</Link></li>
            <li><Link to="/gutter-cleaning" className="hover:text-white">Gutter cleaning</Link></li>
            <li><Link to="/services" hash="spouting-guttering" className="hover:text-white">Spouting and guttering</Link></li>
            <li><Link to="/our-work" className="hover:text-white">Our work</Link></li>
            <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link to="/about" className="hover:text-white">About</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="text-base font-semibold mb-4">Talk to Darryl</h2>
          <p className="text-mist">
            <a href={telHref} className="text-white font-semibold text-lg hover:underline">{SITE.phoneDisplay}</a>
            <br />
            Serving {SITE.serviceArea}
          </p>
          <Link to="/contact" className="btn btn-white mt-5">Get a free quote</Link>
        </div>
      </div>
      <div className="border-t border-ink-line">
        <div className="wrap py-5 text-sm text-mist">
          © {__BUILD_YEAR__} {SITE.legalName}
        </div>
      </div>
    </footer>
  );
}
