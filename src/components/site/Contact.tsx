import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="section-pad bg-white">
      <div className="container-x">
        <div className="max-w-3xl mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-[#666] mb-4">06 — Contact</p>
          <h2 className="h-display text-section">Get In Touch</h2>
          <p className="mt-5 text-[#444] max-w-2xl">Tell us about your roof. We'll come out, take a look, and give you an honest quote — no obligation.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-0 border border-black">
          <div className="p-8 md:p-12 bg-black text-white flex flex-col">
            <h3 className="text-2xl font-bold mb-8">Contact Details</h3>
            <ul className="space-y-6 text-white/85">
              <li className="flex gap-4">
                <Phone size={20} className="flex-shrink-0 mt-1" />
                <div>
                  <div className="text-xs tracking-widest uppercase text-white/50 mb-1">Phone</div>
                  <a href="tel:+6448033359" className="text-lg font-semibold text-white hover:underline">(04) 803 3359</a>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin size={20} className="flex-shrink-0 mt-1" />
                <div>
                  <div className="text-xs tracking-widest uppercase text-white/50 mb-1">Address</div>
                  <p className="text-white">PO Box 27573, Mount Cook,<br />Wellington 6021, New Zealand</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail size={20} className="flex-shrink-0 mt-1" />
                <div>
                  <div className="text-xs tracking-widest uppercase text-white/50 mb-1">Service Area</div>
                  <p className="text-white">Situated near the Basin Reserve — serving all of Wellington.</p>
                </div>
              </li>
            </ul>

            <div role="img" aria-label="Wellington, New Zealand location map" className="mt-10 relative bg-[#2A2A2A] h-48 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={40} className="mx-auto text-white/80" />
                <p className="mt-2 text-white/80 text-sm tracking-widest uppercase">Wellington, NZ</p>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="p-8 md:p-12 bg-white"
          >
            {sent ? (
              <div className="text-center py-12">
                <h3 className="text-2xl font-bold mb-3">Thanks — we'll be in touch.</h3>
                <p className="text-[#555]">We typically respond within one business day.</p>
              </div>
            ) : (
              <>
                <Field label="Full Name" name="name" required />
                <Field label="Phone Number" name="phone" type="tel" required />
                <Field label="Email Address" name="email" type="email" required />
                <div className="mb-5">
                  <label className="block text-xs tracking-widest uppercase font-semibold mb-2">Service Needed</label>
                  <select required className="w-full h-12 border border-black px-4 bg-white focus:outline-none focus:ring-2 focus:ring-black">
                    <option value="">Select a service</option>
                    <option>New Roof</option>
                    <option>Re-Roof</option>
                    <option>Repair</option>
                    <option>Guttering</option>
                    <option>Cladding</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="mb-6">
                  <label className="block text-xs tracking-widest uppercase font-semibold mb-2">Message / Details</label>
                  <textarea rows={5} required className="w-full border border-black px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-black resize-none" />
                </div>
                <button type="submit" className="btn btn-primary w-full">Send My Enquiry →</button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div className="mb-5">
      <label htmlFor={name} className="block text-xs tracking-widest uppercase font-semibold mb-2">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full h-12 border border-black px-4 bg-white focus:outline-none focus:ring-2 focus:ring-black"
      />
    </div>
  );
}
