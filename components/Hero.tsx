"use client";

import { useState } from "react";
import { motion } from "framer-motion";

function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [loanTerm, setLoanTerm] = useState(10);
  const [rate] = useState(7.5);

  // Monthly payment calculation
  const monthlyRate = rate / 100 / 12;
  const numPayments = loanTerm * 12;
  const monthlyPayment =
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
    (Math.pow(1 + monthlyRate, numPayments) - 1);

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(val);

  const formatLoanLabel = (val: number) => {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
    return `$${(val / 1000).toFixed(0)}K`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl shadow-blue-900/15 border border-slate-200 p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-[#1E40AF] to-[#3B82F6] rounded-xl flex items-center justify-center shadow-md">
          <span className="text-white text-lg">🏦</span>
        </div>
        <div>
          <h3 className="font-bold text-slate-900 text-lg">
            Loan Payment Calculator
          </h3>
          <p className="text-slate-500 text-xs">Estimate your monthly payment</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Loan Amount slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-slate-600 text-sm font-semibold">
              Loan Amount
            </label>
            <span className="text-[#1E40AF] font-bold text-lg">
              {formatLoanLabel(loanAmount)}
            </span>
          </div>
          <input
            type="range"
            min={50000}
            max={5000000}
            step={50000}
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            className="w-full"
            style={{
              background: `linear-gradient(to right, #1E40AF ${((loanAmount - 50000) / (5000000 - 50000)) * 100}%, #DBEAFE ${((loanAmount - 50000) / (5000000 - 50000)) * 100}%)`,
            }}
          />
          <div className="flex justify-between text-xs text-slate-400 mt-1">
            <span>$50K</span>
            <span>$5M</span>
          </div>
        </div>

        {/* Loan Term slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-slate-600 text-sm font-semibold">
              Loan Term
            </label>
            <span className="text-[#1E40AF] font-bold text-lg">
              {loanTerm} years
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={25}
            step={1}
            value={loanTerm}
            onChange={(e) => setLoanTerm(Number(e.target.value))}
            className="w-full"
            style={{
              background: `linear-gradient(to right, #1E40AF ${((loanTerm - 1) / 24) * 100}%, #DBEAFE ${((loanTerm - 1) / 24) * 100}%)`,
            }}
          />
          <div className="flex justify-between text-xs text-slate-400 mt-1">
            <span>1 yr</span>
            <span>25 yrs</span>
          </div>
        </div>

        {/* Rate display */}
        <div className="bg-blue-50 rounded-xl p-3 flex justify-between items-center">
          <span className="text-slate-600 text-sm font-medium">
            Est. Interest Rate (SBA)
          </span>
          <span className="text-[#1E40AF] font-bold">{rate}%</span>
        </div>
      </div>

      {/* Result */}
      <div className="mt-6 bg-gradient-to-r from-[#1E40AF] to-[#2563EB] rounded-xl p-5 text-white">
        <div className="text-center">
          <div className="text-white/70 text-sm font-medium mb-1">
            Estimated Monthly Payment
          </div>
          <div className="shimmer-text font-bold text-4xl mb-1">
            {isNaN(monthlyPayment) || !isFinite(monthlyPayment)
              ? "$0"
              : formatCurrency(monthlyPayment)}
          </div>
          <div className="text-white/60 text-xs">
            {formatLoanLabel(loanAmount)} over {loanTerm} years at {rate}%
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 text-center border-t border-white/20 pt-4">
          <div>
            <div className="text-white/60 text-xs">Total Interest</div>
            <div className="font-bold text-sm">
              {formatCurrency(
                isNaN(monthlyPayment) || !isFinite(monthlyPayment)
                  ? 0
                  : monthlyPayment * numPayments - loanAmount
              )}
            </div>
          </div>
          <div>
            <div className="text-white/60 text-xs">Total Repayment</div>
            <div className="font-bold text-sm">
              {formatCurrency(
                isNaN(monthlyPayment) || !isFinite(monthlyPayment)
                  ? 0
                  : monthlyPayment * numPayments
              )}
            </div>
          </div>
        </div>
      </div>

      <a
        href="#apply"
        className="block mt-4 btn-gold text-center py-3.5 rounded-xl text-white font-bold text-sm"
      >
        Apply for {formatLoanLabel(loanAmount)} →
      </a>

      <p className="text-slate-400 text-xs text-center mt-2">
        *Estimate only. Actual rates vary by lender and credit profile.
      </p>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0A1628] via-[#0F2040] to-[#1E3A8A] min-h-screen flex items-center">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Gold glow */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[80px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-gold-500/20 border border-gold-500/40 rounded-full px-4 py-1.5 text-gold-400 text-sm font-semibold mb-6"
            >
              <span className="text-gold-500">🏆</span>
              SBA Preferred Lender Network · Est. 2008
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6"
            >
              Fund Your
              <br />
              <span className="shimmer-text">Business</span>
              <br />
              Growth
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-blue-200 text-lg leading-relaxed mb-8 max-w-xl"
            >
              Access SBA loans from{" "}
              <strong className="text-white">$50K to $5 million</strong>. We
              match your business with the right lender from our network of 200+
              SBA-approved partners. Faster approvals, better rates.
            </motion.p>

            {/* Key metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-3 gap-4 mb-8"
            >
              {[
                { value: "$2.8B+", label: "Funded" },
                { value: "14,000+", label: "Businesses" },
                { value: "200+", label: "Lenders" },
              ].map((m) => (
                <div
                  key={m.label}
                  className="text-center bg-white/8 border border-white/12 rounded-xl py-4"
                >
                  <div className="text-white font-bold text-2xl mb-0.5">{m.value}</div>
                  <div className="text-blue-300 text-xs font-medium">{m.label}</div>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <a
                href="#apply"
                className="btn-gold px-8 py-4 rounded-xl text-lg text-center text-white"
              >
                Apply for Funding →
              </a>
              <a
                href="tel:18005559876"
                className="border-2 border-white/20 hover:border-gold-500/50 text-white px-8 py-4 rounded-xl text-base font-semibold transition-all text-center"
              >
                📞 Speak with an Advisor
              </a>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              {[
                "SBA Approved",
                "No Upfront Fees",
                "48hr Pre-approval",
                "All Industries",
              ].map((t) => (
                <div
                  key={t}
                  className="flex items-center gap-1.5 text-blue-300 text-xs"
                >
                  <span className="text-gold-400">✓</span>
                  {t}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Calculator */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <LoanCalculator />
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
