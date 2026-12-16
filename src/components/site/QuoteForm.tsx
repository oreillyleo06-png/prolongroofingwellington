import { useEffect, useState, type FormEvent } from "react";
import { SITE, telHref } from "@/content/site";

export const JOB_TYPES = [
  "Leak or roof repair",
  "Re-roof",
  "New roof",
  "Gutter cleaning",
  "Spouting or guttering repair",
  "Cladding",
  "Flat roof",
  "Something else",
] as const;

type Props = {
  /** Unique per page so labels and inputs pair up correctly. */
  idPrefix: string;
  defaultJob?: (typeof JOB_TYPES)[number];
  heading?: string;
  intro?: string;
  tone?: "card" | "plain";
  placeholder?: string;
};

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Quote request form, sent with Netlify Forms.
 * The form is in the pre-rendered HTML, so Netlify detects it at deploy time.
 * Submissions appear in Netlify under Forms > quote, and can be emailed to Darryl.
 */
export default function QuoteForm({ idPrefix, defaultJob, heading = "Get a free quote", intro, tone = "card", placeholder }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [job, setJob] = useState<string>(defaultJob ?? "");

  // Links like /contact?job=gutter pre-select the job type.
  useEffect(() => {
    if (defaultJob) return;
    const q = new URLSearchParams(window.location.search).get("job");
    if (q === "gutter") setJob("Gutter cleaning");
    if (q === "repair") setJob("Leak or roof repair");
  }, [defaultJob]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const id = (n: string) => `${idPrefix}-${n}`;
  const shell =
    tone === "card"
      ? "bg-paper text-body rounded-[10px] p-6 md:p-8 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.55)]"
      : "text-body";

  if (status === "sent") {
    return (
      <div className={shell} role="status">
        <h2 className="t-h3 font-semibold">Thanks, your quote request has been sent.</h2>
        <p className="mt-3 text-muted">
          Darryl will be in touch, usually within one working day. If it's urgent, call{" "}
          <a className="link-arrow text-body" href={telHref}>{SITE.phoneDisplay}</a>.
        </p>
      </div>
    );
  }

  return (
    <form
      name="quote"
      method="POST"
      action="/"
      data-netlify="true"
      netlify-honeypot="company"
      onSubmit={onSubmit}
      className={shell}
    >
      <input type="hidden" name="form-name" value="quote" />
      <p hidden>
        <label>
          Leave this empty <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      {heading && <h2 className="t-h3 font-semibold">{heading}</h2>}
      {intro && <p className="mt-2 text-muted">{intro}</p>}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="field">
          <label htmlFor={id("name")}>Your name</label>
          <input id={id("name")} name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor={id("phone")}>Phone</label>
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" required />
        </div>
        <div className="field">
          <label htmlFor={id("suburb")}>Suburb</label>
          <input id={id("suburb")} name="suburb" autoComplete="address-level2" required />
        </div>
        <div className="field">
          <label htmlFor={id("job")}>Type of job</label>
          <select id={id("job")} name="job" required value={job} onChange={(e) => setJob(e.target.value)}>
            <option value="" disabled>
              Choose one
            </option>
            {JOB_TYPES.map((j) => (
              <option key={j} value={j}>
                {j}
              </option>
            ))}
          </select>
        </div>
        <div className="field sm:col-span-2">
          <label htmlFor={id("problem")}>What's the problem?</label>
          <textarea
            id={id("problem")}
            name="problem"
            rows={3}
            required
            placeholder={placeholder ?? "For example: water coming through the ceiling in the back bedroom when it rains"}
          />
        </div>
      </div>

      {status === "error" && (
        <p className="mt-4 font-medium text-body" role="alert">
          Your request didn't send. Check your connection and try again, or call Darryl on{" "}
          <a className="link-arrow" href={telHref}>{SITE.phoneDisplay}</a>.
        </p>
      )}

      <button type="submit" className="btn btn-ink mt-5 w-full" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send quote request"}
      </button>
      <p className="mt-3 text-sm text-muted">Free and no obligation. Your details only go to Darryl.</p>
    </form>
  );
}
