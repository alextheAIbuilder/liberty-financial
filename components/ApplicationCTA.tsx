"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ApplicationCTA() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    businessName: "",
    contactName: "",
    phone: "",
    email: "",
    loanAmount: "",
    loanPurpose: "",
    timeInBusiness: "",
    annualRevenue: "",
    creditScore: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="apply" className="py-24 bg-gradient-to-br from-[#0F2040] to-[#1E40AF] relative">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-12"
          >
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="font-bold text-3xl text-white mb-4">
              Application Received!
            </h2>
            <p className="text-blue-200 text-lg mb-2">
              An SBA loan advisor will contact you within{" "}
              <strong className="text-white">2 business hours</strong>.
            </p>
            <p className="text-blue-300 mb-6">
              In the meantime, check your email for next steps.
            </p>
            <a
              href="tel:18005559876"
              className="inline-block btn-gold px-8 py-4 rounded-xl text-white text-xl font-black"
            >
              📞 1-800-555-9876
            </a>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="apply"
      className="py-24 bg-gradient-to-br from-[#0A1628] via-[#0F2040] to-[#1E3A8A] relative overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[80px]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-gold-500/20 border border-gold-500/40 rounded-full px-4 py-1.5 text-gold-400 text-sm font-semibold mb-5">
            <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
            No Upfront Fees · No Obligation · Soft Credit Pull Only
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Start Your
            <span className="shimmer-text"> Application</span>
          </h2>
          <p className="text-blue-300 text-lg max-w-xl mx-auto">
            Get pre-approved in 48 hours. Our advisors will match you with the
            best SBA lender for your specific business needs.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-white/5 backdrop-blur-sm border border-white/15 rounded-2xl p-8 sm:p-10"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Business & Contact */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-blue-200 text-sm font-medium mb-1.5">
                  Business Name <span className="text-gold-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.businessName}
                  onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                  placeholder="Acme Corp LLC"
                  className="w-full bg-white/8 border border-white/20 focus:border-gold-400 rounded-lg px-4 py-3 text-white placeholder-slate-500 text-sm transition-colors outline-none"
                />
              </div>
              <div>
                <label className="block text-blue-200 text-sm font-medium mb-1.5">
                  Your Name <span className="text-gold-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.contactName}
                  onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                  placeholder="John Smith"
                  className="w-full bg-white/8 border border-white/20 focus:border-gold-400 rounded-lg px-4 py-3 text-white placeholder-slate-500 text-sm transition-colors outline-none"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-blue-200 text-sm font-medium mb-1.5">
                  Phone Number <span className="text-gold-400">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="(555) 000-0000"
                  className="w-full bg-white/8 border border-white/20 focus:border-gold-400 rounded-lg px-4 py-3 text-white placeholder-slate-500 text-sm transition-colors outline-none"
                />
              </div>
              <div>
                <label className="block text-blue-200 text-sm font-medium mb-1.5">
                  Email Address <span className="text-gold-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="john@business.com"
                  className="w-full bg-white/8 border border-white/20 focus:border-gold-400 rounded-lg px-4 py-3 text-white placeholder-slate-500 text-sm transition-colors outline-none"
                />
              </div>
            </div>

            {/* Loan details */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-blue-200 text-sm font-medium mb-1.5">
                  Loan Amount Needed <span className="text-gold-400">*</span>
                </label>
                <select
                  required
                  value={form.loanAmount}
                  onChange={(e) => setForm({ ...form, loanAmount: e.target.value })}
                  className="w-full bg-[#0F2040] border border-white/20 focus:border-gold-400 rounded-lg px-4 py-3 text-white text-sm transition-colors outline-none"
                >
                  <option value="">Select amount...</option>
                  <option>$10K – $50K (Microloan)</option>
                  <option>$50K – $250K</option>
                  <option>$250K – $500K</option>
                  <option>$500K – $1M</option>
                  <option>$1M – $2M</option>
                  <option>$2M – $5M</option>
                  <option>$5M+</option>
                </select>
              </div>
              <div>
                <label className="block text-blue-200 text-sm font-medium mb-1.5">
                  Loan Purpose <span className="text-gold-400">*</span>
                </label>
                <select
                  required
                  value={form.loanPurpose}
                  onChange={(e) => setForm({ ...form, loanPurpose: e.target.value })}
                  className="w-full bg-[#0F2040] border border-white/20 focus:border-gold-400 rounded-lg px-4 py-3 text-white text-sm transition-colors outline-none"
                >
                  <option value="">Select purpose...</option>
                  <option>Working Capital</option>
                  <option>Equipment Purchase</option>
                  <option>Real Estate / Expansion</option>
                  <option>Business Acquisition</option>
                  <option>Refinancing Existing Debt</option>
                  <option>Startup Funding</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-blue-200 text-sm font-medium mb-1.5">
                  Time in Business
                </label>
                <select
                  value={form.timeInBusiness}
                  onChange={(e) => setForm({ ...form, timeInBusiness: e.target.value })}
                  className="w-full bg-[#0F2040] border border-white/20 focus:border-gold-400 rounded-lg px-4 py-3 text-white text-sm transition-colors outline-none"
                >
                  <option value="">Select...</option>
                  <option>Pre-launch</option>
                  <option>Under 1 year</option>
                  <option>1–2 years</option>
                  <option>2–5 years</option>
                  <option>5+ years</option>
                </select>
              </div>
              <div>
                <label className="block text-blue-200 text-sm font-medium mb-1.5">
                  Annual Revenue
                </label>
                <select
                  value={form.annualRevenue}
                  onChange={(e) => setForm({ ...form, annualRevenue: e.target.value })}
                  className="w-full bg-[#0F2040] border border-white/20 focus:border-gold-400 rounded-lg px-4 py-3 text-white text-sm transition-colors outline-none"
                >
                  <option value="">Select...</option>
                  <option>Pre-revenue</option>
                  <option>Under $100K</option>
                  <option>$100K–$500K</option>
                  <option>$500K–$1M</option>
                  <option>$1M+</option>
                </select>
              </div>
              <div>
                <label className="block text-blue-200 text-sm font-medium mb-1.5">
                  Credit Score Range
                </label>
                <select
                  value={form.creditScore}
                  onChange={(e) => setForm({ ...form, creditScore: e.target.value })}
                  className="w-full bg-[#0F2040] border border-white/20 focus:border-gold-400 rounded-lg px-4 py-3 text-white text-sm transition-colors outline-none"
                >
                  <option value="">Select...</option>
                  <option>Below 580</option>
                  <option>580–620</option>
                  <option>620–660</option>
                  <option>660–700</option>
                  <option>700–750</option>
                  <option>750+</option>
                </select>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full btn-gold py-4 rounded-xl text-lg text-white"
              >
                Submit My Application →
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center pt-2">
              {[
                { icon: "🔒", text: "Bank-Level Security" },
                { icon: "👁️", text: "Soft Pull Only" },
                { icon: "🚫", text: "No Upfront Fees" },
              ].map((t) => (
                <div key={t.text} className="text-blue-400 text-xs">
                  <div className="text-base mb-0.5">{t.icon}</div>
                  {t.text}
                </div>
              ))}
            </div>
          </form>
        </motion.div>

        {/* Phone CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 text-center"
        >
          <p className="text-blue-400 text-sm mb-3">
            Prefer to speak with an advisor?
          </p>
          <a
            href="tel:18005559876"
            className="text-white font-black text-3xl hover:text-gold-400 transition-colors"
          >
            1-800-555-9876
          </a>
          <p className="text-blue-500 text-xs mt-1">
            Mon–Fri 8am–7pm ET · No hard sell, just expert guidance
          </p>
        </motion.div>
      </div>
    </section>
  );
}
