import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export default function PageHeader({
  crumb,
  title,
  sub,
  children,
}: {
  crumb: string;
  title: string;
  sub?: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-ink text-white">
      <div className="wrap pt-10 pb-14 md:pt-14 md:pb-20">
        <nav aria-label="Breadcrumb" className="text-sm text-mist">
          <ol className="flex gap-2">
            <li>
              <Link to="/" className="hover:text-white underline underline-offset-4">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page">{crumb}</li>
          </ol>
        </nav>
        <h1 className="t-hero mt-6 max-w-4xl">{title}</h1>
        {sub && <p className="t-lead mt-6 text-mist max-w-2xl">{sub}</p>}
        {children}
      </div>
    </section>
  );
}
