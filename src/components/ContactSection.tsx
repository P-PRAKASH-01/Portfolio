"use client";

import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, useReducedMotion } from "motion/react";
import { Phone, Mail, Send, Check, AlertCircle, Loader2 } from "lucide-react";
import { EMAILJS_CONFIG, PERSONAL_INFO } from "@/data/portfolio";

export function ContactSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    message: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.from_name.trim()) {
      newErrors.from_name = "Name identification required";
    }
    if (!formData.from_email.trim()) {
      newErrors.from_email = "Valid return email required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.from_email.trim())) {
      newErrors.from_email = "Email format invalid";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message transmission body cannot be empty";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");

    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          from_name: formData.from_name.trim(),
          from_email: formData.from_email.trim(),
          message: formData.message.trim(),
        },
        EMAILJS_CONFIG.publicKey
      );

      setStatus("success");
      setStatusMessage("Transmission delivered successfully. Response guaranteed within 24–48 hours.");
      setFormData({ from_name: "", from_email: "", message: "" });
      setErrors({});
      setTimeout(() => setStatus("idle"), 8000);
    } catch (err) {
      console.error("EmailJS transmission error:", err);
      setStatus("error");
      setStatusMessage(`Transmission failure. Please initiate direct transmission to ${PERSONAL_INFO.email}.`);
      setTimeout(() => setStatus("idle"), 8000);
    }
  };

  return (
    <motion.section
      id="contact"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="py-24 border-t border-[#14161F]/10 dark:border-white/10 bg-transparent"
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Coordinates (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#EA580C] dark:text-[#FF7018]">
              <span>06</span>
              <span className="h-px w-8 bg-[#FF7018]/70" />
              <span>Contact</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#14161F] dark:text-white mb-4 font-serif">
              Let&apos;s build something remarkable.
            </h2>
            <p className="text-sm sm:text-base text-[#474B59] dark:text-[#B5B5BE] mb-8 leading-relaxed">
              Open for design-engineering roles, technical internships, and creative collaborations.
            </p>

            <div className="space-y-4 mb-8">
              {/* Phone Channel */}
              <motion.div
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="p-4 rounded-xl bg-[#FFFDF9]/90 dark:bg-[#15161D] backdrop-blur-md border border-[#14161F]/10 dark:border-white/10 hover:border-[#FF7018]/40 flex items-center gap-4 cursor-default shadow-xs transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F3EFE6] dark:bg-[#101116] border border-[#14161F]/10 dark:border-white/5 flex items-center justify-center text-[#FF7018] flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#6B7080] dark:text-[#777984]">
                    Direct Line
                  </p>
                  <p className="text-sm font-bold font-mono text-[#14161F] dark:text-white">
                    {PERSONAL_INFO.phone}
                  </p>
                </div>
              </motion.div>

              {/* Email Channel */}
              <motion.div
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="p-4 rounded-xl bg-[#FFFDF9]/90 dark:bg-[#15161D] backdrop-blur-md border border-[#14161F]/10 dark:border-white/10 hover:border-[#FF7018]/40 flex items-center gap-4 cursor-default shadow-xs transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F3EFE6] dark:bg-[#101116] border border-[#14161F]/10 dark:border-white/5 flex items-center justify-center text-[#FF7018] flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#6B7080] dark:text-[#777984]">
                    Electronic Mail
                  </p>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-sm font-bold font-mono text-[#14161F] dark:text-white hover:text-[#FF7018] transition-colors"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Social Signal Buttons */}
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#6B7080] dark:text-[#777984] mb-3">
                Connect
              </p>
              <div className="flex flex-wrap gap-2.5">
                <motion.a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#14161F]/15 dark:border-white/10 hover:border-[#FF7018] bg-[#FFFDF9]/90 dark:bg-[#15161D] font-mono text-xs font-medium text-[#474B59] dark:text-[#B5B5BE] hover:text-[#14161F] dark:hover:text-white transition-colors shadow-sm"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#0A66C2] dark:text-[#38BDF8]" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                  <span>LinkedIn</span>
                </motion.a>
                <motion.a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#14161F]/15 dark:border-white/10 hover:border-[#FF7018] bg-[#FFFDF9]/90 dark:bg-[#15161D] font-mono text-xs font-medium text-[#474B59] dark:text-[#B5B5BE] hover:text-[#14161F] dark:hover:text-white transition-colors shadow-sm"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                  <span>GitHub</span>
                </motion.a>
                <motion.a
                  href={PERSONAL_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Profile"
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#14161F]/15 dark:border-white/10 hover:border-[#FF7018] bg-[#FFFDF9]/90 dark:bg-[#15161D] font-mono text-xs font-medium text-[#474B59] dark:text-[#B5B5BE] hover:text-[#14161F] dark:hover:text-white transition-colors shadow-sm"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#E1306C]" aria-hidden="true">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                  </svg>
                  <span>Instagram</span>
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Dispatch Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="bg-[#FFFDF9]/92 dark:bg-[#15161D] backdrop-blur-md border border-[#14161F]/10 dark:border-white/10 rounded-xl p-6 sm:p-8 shadow-technical-elevated">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#14161F]/10 dark:border-white/10 text-xs text-[#6B7080] dark:text-[#777984]">
                <span className="font-serif italic text-base text-[#14161F] dark:text-white">
                  Send a note
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7080] dark:text-[#777984]">
                  Response &lt; 24h
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {status === "success" && (
                  <div className="p-4 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 rounded-lg border border-emerald-500/20 text-xs font-mono flex items-center gap-3">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {status === "error" && (
                  <div className="p-4 bg-red-500/10 text-red-600 dark:text-red-400 rounded-lg border border-red-500/20 text-xs font-mono flex items-center gap-3">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="from_name" className="text-xs font-medium text-[#474B59] dark:text-[#B5B5BE]">
                      Name
                    </label>
                    <input
                      type="text"
                      id="from_name"
                      name="from_name"
                      value={formData.from_name}
                      onChange={(e) => setFormData({ ...formData, from_name: e.target.value })}
                      placeholder="Alex Mercer"
                      className={`w-full bg-[#F3EFE6] dark:bg-[#101116] border ${
                        errors.from_name ? "border-[#EF4444]" : "border-[#14161F]/12 dark:border-white/10"
                      } rounded-md px-3.5 py-2.5 text-sm text-[#14161F] dark:text-white placeholder-[#6B7080] dark:placeholder-[#777984] focus:outline-none focus:border-[#FF7018] transition-colors`}
                    />
                    {errors.from_name && (
                      <p className="text-[#EF4444] text-[11px] font-mono mt-1">{errors.from_name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="from_email" className="text-xs font-medium text-[#474B59] dark:text-[#B5B5BE]">
                      Email
                    </label>
                    <input
                      type="email"
                      id="from_email"
                      name="from_email"
                      value={formData.from_email}
                      onChange={(e) => setFormData({ ...formData, from_email: e.target.value })}
                      placeholder="alex@company.com"
                      className={`w-full bg-[#F3EFE6] dark:bg-[#101116] border ${
                        errors.from_email ? "border-[#EF4444]" : "border-[#14161F]/12 dark:border-white/10"
                      } rounded-md px-3.5 py-2.5 text-sm text-[#14161F] dark:text-white placeholder-[#6B7080] dark:placeholder-[#777984] focus:outline-none focus:border-[#FF7018] transition-colors`}
                    />
                    {errors.from_email && (
                      <p className="text-[#EF4444] text-[11px] font-mono mt-1">{errors.from_email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-medium text-[#474B59] dark:text-[#B5B5BE]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project, role, or idea..."
                    className={`w-full bg-[#F3EFE6] dark:bg-[#101116] border ${
                      errors.message ? "border-[#EF4444]" : "border-[#14161F]/12 dark:border-white/10"
                    } rounded-md px-3.5 py-2.5 text-sm text-[#14161F] dark:text-white placeholder-[#6B7080] dark:placeholder-[#777984] focus:outline-none focus:border-[#FF7018] transition-colors`}
                  />
                  {errors.message && (
                    <p className="text-[#EF4444] text-[11px] font-mono mt-1">{errors.message}</p>
                  )}
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full py-3.5 px-6 rounded-md bg-[#FF7018] hover:bg-[#EA5E08] text-white text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,112,24,0.35)] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-white" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
