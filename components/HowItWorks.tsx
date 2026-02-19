"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    icon: "📋",
    title: "Apply in 10 Minutes",
    desc: "Fill out our simple online application. No lengthy paperwork. Tell us about your business, how much you need, and what it's for.",
    time: "~10 minutes",
    color: "#1E40AF",
    bg: "from-blue-50 to-blue-50",
  },
  {
    number: "02",
    icon: "🔍",
    title: "We Match You",
    desc: "Our team reviews your application and matches you with the best SBA lenders from our network of 200+ approved partners for your specific needs.",
    time: "Within 24 hours",
    color: "#7C3AED",
    bg: "from-purple-50 to-purple-50",
  },
  {
    number: "03",
    icon: "🤝",
    title: "Get Pre-Approved",
    desc: "Receive loan offers from multiple lenders. Compare rates, terms, and conditions. Our advisors help you choose the right option.",
    time: "24–48 hours",
    color: "#059669",
    bg: "from-emerald-50 to-emerald-50",
  },
  {
    number: "04",
    icon: "💰",
    title: "Receive Funding",
    desc: "Complete final documentation with your chosen lender and receive funds. Equipment loans can fund in 24 hours. SBA loans in 30–90 days.",
    time: "1 day – 90 days",
    color: "#D97706",
    bg: "from-amber-50 to-amber-50",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-[#F8FAFF] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-200/30 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#1E40AF] text-sm font-bold tracking-widest uppercase mb-3 block">
            Simple Process
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            How It Works
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Getting funded shouldn't be complicated. Our streamlined process
            gets you from application to funding faster than any bank.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-20 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-200 via-blue-300 to-amber-200 z-0" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="relative z-10"
              >
                {/* Step number circle */}
                <div className="flex justify-center mb-6">
                  <div
                    className="w-16 h-16 rounded-full border-4 flex items-center justify-center shadow-lg bg-white"
                    style={{ borderColor: step.color }}
                  >
                    <span className="text-2xl">{step.icon}</span>
                  </div>
                </div>

                <div
                  className={`bg-gradient-to-b ${step.bg} border border-slate-200 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow`}
                >
                  <div
                    className="text-xs font-bold tracking-widest uppercase mb-2"
                    style={{ color: step.color }}
                  >
                    Step {step.number}
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">
                    {step.desc}
                  </p>
                  <div
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
                    style={{
                      backgroundColor: step.color + "15",
                      color: step.color,
                    }}
                  >
                    <span>⏱</span>
                    {step.time}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 text-center"
        >
          <div className="bg-gradient-to-r from-[#1E40AF] to-[#2563EB] rounded-2xl p-8 sm:p-10 text-white inline-block w-full max-w-2xl mx-auto">
            <h3 className="font-bold text-2xl mb-2">Ready to get started?</h3>
            <p className="text-blue-200 mb-6">
              Pre-qualify in 2 minutes. No credit check required.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="#apply"
                className="btn-gold px-8 py-3.5 rounded-xl text-white text-sm"
              >
                Start My Application →
              </a>
              <a
                href="#qualify"
                className="bg-white/15 hover:bg-white/25 px-8 py-3.5 rounded-xl text-white text-sm font-semibold transition-colors"
              >
                Check If I Qualify
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
