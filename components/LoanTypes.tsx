"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const loans = [
  {
    icon: "🏢",
    name: "SBA 7(a) Loan",
    subtitle: "Most popular SBA program",
    range: "$50K – $5M",
    term: "Up to 25 years",
    rate: "Prime + 2.25%–4.75%",
    timeframe: "30–90 days",
    uses: [
      "Working capital",
      "Equipment purchase",
      "Real estate",
      "Business acquisition",
      "Refinancing",
    ],
    requirements: [
      "2+ years in business",
      "650+ credit score",
      "US-based business",
      "$100K+ annual revenue",
    ],
    highlight: "Best for established businesses needing flexible capital",
    badge: "Most Popular",
    badgeColor: "bg-blue-100 text-blue-700",
    color: "from-blue-50 to-blue-50/30",
    border: "border-blue-200 hover:border-blue-400",
    accent: "#1E40AF",
  },
  {
    icon: "🏗️",
    name: "SBA 504 Loan",
    subtitle: "Fixed assets & real estate",
    range: "$125K – $20M",
    term: "10 or 20 years",
    rate: "Fixed at ~6–7%",
    timeframe: "60–120 days",
    uses: [
      "Commercial real estate",
      "Major equipment",
      "Facility renovation",
      "Construction",
      "Infrastructure",
    ],
    requirements: [
      "3+ years in business",
      "Net worth < $15M",
      "US for-profit business",
      "Job creation requirement",
    ],
    highlight: "Lowest down payment for commercial real estate",
    badge: "Best Rates",
    badgeColor: "bg-green-100 text-green-700",
    color: "from-emerald-50 to-emerald-50/30",
    border: "border-emerald-200 hover:border-emerald-400",
    accent: "#059669",
  },
  {
    icon: "🌱",
    name: "SBA Microloan",
    subtitle: "For startups & small businesses",
    range: "$500 – $50K",
    term: "Up to 6 years",
    rate: "8%–13%",
    timeframe: "2–4 weeks",
    uses: [
      "Working capital",
      "Inventory",
      "Supplies",
      "Equipment",
      "Business launch",
    ],
    requirements: [
      "All credit types considered",
      "Newer businesses welcome",
      "Nonprofit intermediaries",
      "Technical assistance",
    ],
    highlight: "Perfect for startups and businesses with limited history",
    badge: "Startup Friendly",
    badgeColor: "bg-purple-100 text-purple-700",
    color: "from-purple-50 to-purple-50/30",
    border: "border-purple-200 hover:border-purple-400",
    accent: "#7C3AED",
  },
  {
    icon: "⚙️",
    name: "Equipment Financing",
    subtitle: "Fast equipment acquisition",
    range: "$10K – $2M",
    term: "Up to 7 years",
    rate: "5%–15%",
    timeframe: "24–72 hours",
    uses: [
      "Manufacturing equipment",
      "Vehicles & fleets",
      "Technology / IT",
      "Restaurant equipment",
      "Medical devices",
    ],
    requirements: [
      "Equipment as collateral",
      "580+ credit score",
      "1+ years in business",
      "Invoice/quote required",
    ],
    highlight: "Equipment serves as collateral — easier approval",
    badge: "Fastest Approval",
    badgeColor: "bg-amber-100 text-amber-700",
    color: "from-amber-50 to-amber-50/30",
    border: "border-amber-200 hover:border-amber-400",
    accent: "#D97706",
  },
];

export default function LoanTypes() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="loans" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[#1E40AF] text-sm font-bold tracking-widest uppercase mb-3 block">
            SBA Loan Programs
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Find the Right
            <span className="gradient-text-blue"> Loan for Your Business</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            We work with all major SBA programs. Compare options and find the
            best fit for your business needs and goals.
          </p>
        </motion.div>

        {/* Tab navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {loans.map((loan, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeTab === i
                  ? "bg-[#1E40AF] text-white shadow-lg shadow-blue-900/20"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <span>{loan.icon}</span>
              {loan.name}
            </button>
          ))}
        </div>

        {/* Active loan detail */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={`bg-gradient-to-br ${loans[activeTab].color} border-2 ${loans[activeTab].border} rounded-2xl p-8 sm:p-10 mb-10`}
        >
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left: Main info */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-4xl mb-2">{loans[activeTab].icon}</div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    {loans[activeTab].name}
                  </h3>
                  <p className="text-slate-500">{loans[activeTab].subtitle}</p>
                </div>
                <span
                  className={`text-xs font-bold px-3 py-1.5 rounded-full ${loans[activeTab].badgeColor}`}
                >
                  {loans[activeTab].badge}
                </span>
              </div>

              <p
                className="text-sm font-semibold mb-5 italic"
                style={{ color: loans[activeTab].accent }}
              >
                {loans[activeTab].highlight}
              </p>

              {/* Loan parameters */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Loan Range", value: loans[activeTab].range },
                  { label: "Loan Term", value: loans[activeTab].term },
                  { label: "Interest Rate", value: loans[activeTab].rate },
                  { label: "Time to Fund", value: loans[activeTab].timeframe },
                ].map((param) => (
                  <div
                    key={param.label}
                    className="bg-white rounded-xl p-3 border border-slate-100 shadow-sm"
                  >
                    <div className="text-slate-500 text-xs mb-0.5">{param.label}</div>
                    <div
                      className="font-bold text-sm"
                      style={{ color: loans[activeTab].accent }}
                    >
                      {param.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Uses & Requirements */}
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-slate-700 text-sm uppercase tracking-wider mb-3">
                  Common Uses
                </h4>
                <div className="space-y-2">
                  {loans[activeTab].uses.map((use, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                      <span style={{ color: loans[activeTab].accent }}>✓</span>
                      {use}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-700 text-sm uppercase tracking-wider mb-3">
                  Typical Requirements
                </h4>
                <div className="space-y-2">
                  {loans[activeTab].requirements.map((req, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-slate-500">
                      <span className="text-slate-400">→</span>
                      {req}
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="#apply"
                className="btn-primary block text-center py-3.5 rounded-xl text-sm"
              >
                Apply for {loans[activeTab].name} →
              </a>
            </div>
          </div>
        </motion.div>

        {/* Grid overview of all loans */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {loans.map((loan, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              onClick={() => setActiveTab(i)}
              className={`group text-left p-4 rounded-xl border transition-all duration-200 hover:-translate-y-1 ${
                activeTab === i
                  ? "border-[#1E40AF] bg-blue-50"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <div className="text-3xl mb-2">{loan.icon}</div>
              <div className="font-bold text-slate-800 text-sm">{loan.name}</div>
              <div
                className="font-bold text-base mt-1"
                style={{ color: loan.accent }}
              >
                {loan.range}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
