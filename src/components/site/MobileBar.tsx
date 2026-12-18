import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { telHref } from "@/content/site";

/** Fixed call and quote buttons along the bottom of the screen on phones. */
export default function MobileBar() {
  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-ink border-t border-ink-line px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] grid grid-cols-2 gap-2">
      <a href={telHref} className="btn btn-ghost-light !min-h-12">
        <Phone size={18} aria-hidden /> Call Darryl
      </a>
      <Link to="/contact" className="btn btn-white !min-h-12">
        Get a free quote
      </Link>
    </div>
  );
}
