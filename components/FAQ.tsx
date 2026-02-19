"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What is an SBA loan and how does it differ from a regular business loan?",
    a: "SBA (Small Business Administration) loans are government-backed loans that reduce risk for lenders, enabling them to offer lower interest rates and longer repayment terms than conventional loans. The SBA doesn't lend money directly — it guarantees a portion (up to 85%) of loans made by approved lenders. This results in better terms for small businesses that might not qualify for conventional financing.",
  },
  {
    q: "How long does the SBA loan process take?",
    a: "Timeline varies by loan type: SBA 7(a) loans typically take 30–90 days from application to funding. SBA 504 loans take 60–120 days. Equipment financing can fund in as little as 24–72 hours. Microloans take 2–4 weeks. Liberty Financial streamlines this process by pre-matching you with the right lenders and guiding you through documentation.",
  },
  {
    q: "What credit score do I need for an SBA loan?",
    a: "Most SBA 7(a) lenders require a minimum personal credit score of 650, with stronger rates above 680. SBA 504 loans typically require 680+. Microloans are more flexible and can work with scores as low as 580. Equipment financing uses the equipment as collateral, making it possible to qualify with lower credit scores. We work with borrowers at every credit level.",
  },
  {
    q: "What documents do I need to apply?",
    a: "Typical documentation includes: 2 years of business tax returns, 2 years of personal tax returns, current business and personal bank statements (3 months), business financial statements (P&L, balance sheet), business plan (for newer businesses), business licenses, and a list of any existing business debt. For equipment loans, you'll also need an invoice or purchase agreement.",
  },
  {
    q: "Does Liberty Financial charge any upfront fees?",
    a: "No. We do not charge any upfront fees for our matching service. We earn a small referral fee from lenders only when a loan successfully closes. This means our interests are aligned with yours — we only succeed when you get funded with terms that work for your business.",
  },
  {
    q: "Can I get an SBA loan as a startup or new business?",
    a: "SBA 7(a) loans typically require 2+ years in business, but SBA Microloans are specifically designed for startups and newer businesses. We also work with alternative lenders who specialize in newer businesses with strong revenue potential. Even if you've been in business for less than a year, contact us — there may be options available.",
  },
  {
    q: "What industries do you work with?",
    a: "We work with businesses across virtually all industries including retail, restaurants, healthcare, manufacturing, construction, technology, professional services, real estate, transportation, and more. The SBA does restrict loans for certain businesses (gambling, certain financial services, etc.). Contact us to confirm eligibility for your specific industry.",
  },
  {
    q: "Will applying hurt my credit score?",
    a: "Our initial pre-qualification process is a soft pull only — it does NOT affect your credit score. Only when you choose to move forward with a specific lender's application will a hard credit inquiry occur. We recommend getting pre-qualified before any hard pulls so you can compare options confidently.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#1E40AF] text-sm font-bold tracking-widest uppercase mb-3 block">
            Common Questions
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-lg">
            Everything you need to know about SBA loans and our process.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className={`rounded-xl border-2 transition-all duration-300 overflow-hidden ${
                open === i
                  ? "border-[#1E40AF] shadow-lg shadow-blue-900/8"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <button
                className="w-full flex items-start justify-between gap-4 p-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span
                  className={`font-semibold text-base leading-snug ${
                    open === i ? "text-[#1E40AF]" : "text-slate-800"
                  }`}
                >
                  {faq.q}
                </span>
                <span
                  className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                    open === i
                      ? "bg-[#1E40AF] text-white rotate-45"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  +
                </span>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5">
                      <div className="h-px bg-blue-100 mb-4" />
                      <p className="text-slate-600 leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-2xl p-8 text-center"
        >
          <h3 className="font-bold text-slate-900 text-xl mb-2">
            Still have questions?
          </h3>
          <p className="text-slate-500 mb-6">
            Our SBA loan advisors are available Monday–Friday 8am–7pm ET.
            No obligation, no hard sell — just expert guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:18005559876"
              className="btn-primary px-6 py-3 rounded-lg text-white text-sm flex items-center justify-center gap-2"
            >
              📞 Call 1-800-555-9876
            </a>
            <a
              href="#apply"
              className="btn-gold px-6 py-3 rounded-lg text-white text-sm flex items-center justify-center gap-2"
            >
              Apply for Funding →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
