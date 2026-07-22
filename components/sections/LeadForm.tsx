"use client";

/* ============================================================
   LeadForm — Enterprise lead capture form
   Split layout: info panel left, form right.
   Client-side validation + async POST to /api/leads.
   ============================================================ */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import {
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineBuildingOffice2,
} from "react-icons/hi2";
import type { LeadFormData } from "@/types";

/* Simple email regex */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LeadForm() {
  const [form, setForm] = useState<LeadFormData>({
    name: "",
    email: "",
    company: "",
    role: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof LeadFormData, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMsg, setStatusMsg] = useState("");

  /* Validate all fields */
  const validate = (): boolean => {
    const errs: typeof errors = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!EMAIL_REGEX.test(form.email)) errs.email = "Invalid email address";
    if (!form.company.trim()) errs.company = "Company is required";
    if (!form.role.trim()) errs.role = "Role is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  /* Handle field change */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    /* Clear error on change */
    if (errors[name as keyof LeadFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  /* Submit form to API route */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setStatusMsg(data.message);
        setForm({ name: "", email: "", company: "", role: "", message: "" });
      } else {
        setStatus("error");
        setStatusMsg(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setStatusMsg("Network error. Please check your connection and try again.");
    }

    /* Reset status after 5 seconds */
    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900/30 to-navy-950 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Start Your Transformation"
          highlight="Transformation"
          subtitle="Let's design a training program that drives real business outcomes for your organization."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          {/* ── Info Panel ────────────────────────────────── */}
          <ScrollReveal direction="left" className="lg:col-span-2">
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-slate-100 mb-3">
                  Get in Touch
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Our enterprise team will reach out within 24 hours to
                  understand your training needs and propose a tailored program.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    icon: HiOutlineEnvelope,
                    label: "Email",
                    value: "enterprise@accredian.com",
                  },
                  {
                    icon: HiOutlinePhone,
                    label: "Phone",
                    value: "+91 (80) 4567-8900",
                  },
                  {
                    icon: HiOutlineBuildingOffice2,
                    label: "Office",
                    value: "Bangalore, Karnataka, India",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-accent-cyan/10 text-accent-cyan flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">
                          {item.label}
                        </p>
                        <p className="text-sm text-slate-200">{item.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Trust signals */}
              <div className="glass-card rounded-xl p-4">
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <HiOutlineCheckCircle className="w-5 h-5 text-accent-emerald flex-shrink-0" />
                  <span>SOC 2 Type II Certified • GDPR Compliant • SSO Ready</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* ── Form Panel ────────────────────────────────── */}
          <ScrollReveal direction="right" className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="glass-card-strong rounded-2xl p-8 relative overflow-hidden"
              noValidate
            >
              {/* Accent gradient at top */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-violet" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <InputField
                  label="Full Name"
                  name="name"
                  value={form.name}
                  error={errors.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                />
                <InputField
                  label="Work Email"
                  name="email"
                  type="email"
                  value={form.email}
                  error={errors.email}
                  onChange={handleChange}
                  placeholder="john@company.com"
                />
                <InputField
                  label="Company"
                  name="company"
                  value={form.company}
                  error={errors.company}
                  onChange={handleChange}
                  placeholder="Acme Corp"
                />
                <InputField
                  label="Role / Title"
                  name="role"
                  value={form.role}
                  error={errors.role}
                  onChange={handleChange}
                  placeholder="VP of Engineering"
                />
              </div>

              {/* Message textarea */}
              <div className="mt-5">
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Message{" "}
                  <span className="text-slate-500 font-normal">(optional)</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your training goals..."
                  className="w-full px-4 py-3 rounded-lg bg-navy-800/50 border border-navy-700/40 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/20 transition-colors duration-200 resize-none"
                />
              </div>

              {/* Submit button */}
              <div className="mt-6">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Submitting..." : "Schedule Consultation"}
                </Button>
              </div>

              {/* Status toast */}
              <AnimatePresence>
                {(status === "success" || status === "error") && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={[
                      "mt-4 flex items-center gap-3 px-4 py-3 rounded-lg text-sm",
                      status === "success"
                        ? "bg-accent-emerald/10 text-accent-emerald border border-accent-emerald/20"
                        : "bg-red-500/10 text-red-400 border border-red-500/20",
                    ].join(" ")}
                  >
                    {status === "success" ? (
                      <HiOutlineCheckCircle className="w-5 h-5 flex-shrink-0" />
                    ) : (
                      <HiOutlineXCircle className="w-5 h-5 flex-shrink-0" />
                    )}
                    {statusMsg}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

/* ── Input Field Sub-component ─────────────────────────────── */
function InputField({
  label,
  name,
  type = "text",
  value,
  error,
  onChange,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-1.5">
        {label} <span className="text-accent-cyan">*</span>
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={[
          "w-full px-4 py-3 rounded-lg bg-navy-800/50 text-slate-200 placeholder-slate-500 text-sm",
          "focus:outline-none transition-colors duration-200",
          error
            ? "border border-red-500/40 focus:border-red-500/60 focus:ring-1 focus:ring-red-500/20"
            : "border border-navy-700/40 focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/20",
        ].join(" ")}
      />
      {error && (
        <p className="mt-1 text-xs text-red-400">{error}</p>
      )}
    </div>
  );
}
