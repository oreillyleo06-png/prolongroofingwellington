import { Link } from "@tanstack/react-router";
import logo from "@/assets/prolong-logo.png";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container-x py-16 grid gap-10 md:grid-cols-3">
        <div>
          <img src={logo} alt="Prolong Roofing" className="h-14 w-auto" />
          <p className="mt-4 text-white/70 text-sm">Our Pledge: No Leaks.</p>
          <div className="mt-6 inline-block border border-white px-3 py-1.5 text-xs font-semibold tracking-wider">
            RANZ REGISTERED MEMBER
          </div>
        </div>
        <div>
          <h4 className="text-white text-sm font-semibold tracking-widest uppercase mb-4">Quick Links</h4>
          <ul className="space-y-2 text-white/80 text-sm">
            <li><Link to="/services" className="hover:text-white">Services</Link></li>
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white text-sm font-semibold tracking-widest uppercase mb-4">Contact</h4>
          <p className="text-white/80 text-sm">
            <a href="tel:+6448033359" className="hover:text-white">(04) 803 3359</a><br />
            PO Box 27573, Mount Cook<br />
            Wellington 6021, New Zealand
          </p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-x py-5 text-xs text-white/60 flex flex-wrap gap-2 justify-between">
          <span>© 2026 Prolong Roofing Ltd · All Rights Reserved</span>
          <span>Wellington, NZ</span>
        </div>
      </div>
    </footer>
  );
}
