import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { SOCIALS } from "../lib/data";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill every field.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Signal received. Talk soon.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      toast.error("Transmission failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" data-testid="contact-section" className="px-6 md:px-10 py-28 md:py-40 border-t border-[var(--line-strong)]">
      <div className="grid grid-cols-12 gap-6 md:gap-10">
        <div className="col-span-12 md:col-span-5">
          <p className="eyebrow">(05) Contact</p>
          <h2 className="mt-6 text-white text-5xl md:text-7xl leading-[0.9] tracking-tight">
            Have a
            <br />
            project?
            <br />
            <span className="text-white/60 italic">write me.</span>
          </h2>

          <div className="mt-14 space-y-4">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between border-b border-white/10 py-4 text-white group"
                data-testid={`social-${s.label.replace(/\s|\//g, "-").toLowerCase()}`}
              >
                <span className="text-[11px] tracking-[0.3em] uppercase text-white/50">
                  {s.label}
                </span>
                <span className="text-lg md:text-xl transition-transform duration-500 group-hover:-translate-x-2">
                  {s.handle}
                </span>
                <span className="transition-transform duration-500 group-hover:translate-x-2">↗</span>
              </a>
            ))}
          </div>
        </div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-12 md:col-span-6 md:col-start-7 md:pl-10"
          data-testid="contact-form"
        >
          <div className="space-y-8">
            <label className="block">
              <span className="eyebrow">Name</span>
              <input
                data-testid="contact-input-name"
                value={form.name}
                onChange={update("name")}
                type="text"
                placeholder="Your name"
                className="mt-3 w-full bg-transparent border-b border-white/20 focus:border-white text-white text-xl md:text-2xl py-3 placeholder:text-white/25 transition-colors"
              />
            </label>
            <label className="block">
              <span className="eyebrow">Email</span>
              <input
                data-testid="contact-input-email"
                value={form.email}
                onChange={update("email")}
                type="email"
                placeholder="you@somewhere.io"
                className="mt-3 w-full bg-transparent border-b border-white/20 focus:border-white text-white text-xl md:text-2xl py-3 placeholder:text-white/25 transition-colors"
              />
            </label>
            <label className="block">
              <span className="eyebrow">Message</span>
              <textarea
                data-testid="contact-input-message"
                value={form.message}
                onChange={update("message")}
                rows={4}
                placeholder="Tell me what you're building."
                className="mt-3 w-full bg-transparent border-b border-white/20 focus:border-white text-white text-xl md:text-2xl py-3 placeholder:text-white/25 resize-none transition-colors"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              data-testid="contact-submit"
              className="btn-sharp disabled:opacity-50"
            >
              {loading ? "Sending…" : "Send transmission"}
              <span className="arrow">→</span>
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
