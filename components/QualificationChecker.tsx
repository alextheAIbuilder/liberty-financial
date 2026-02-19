"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Answers = Record<string, string>;

const questions = [
  {
    id: "business_age",
    question: "How long has your business been operating?",
    options: [
      { value: "new", label: "Pre-revenue / Just started", score: 1 },
      { value: "less1", label: "Less than 1 year", score: 2 },
      { value: "1to2", label: "1–2 years", score: 3 },
      { value: "2plus", label: "2+ years", score: 5 },
    ],
  },
  {
    id: "annual_revenue",
    question: "What is your annual revenue?",
    options: [
      { value: "under50k", label: "Under $50K", score: 1 },
      { value: "50to100", label: "$50K – $100K", score: 2 },
      { value: "100to500", label: "$100K – $500K", score: 3 },
      { value: "500plus", label: "$500K+", score: 5 },
    ],
  },
  {
    id: "credit_score",
    question: "What is your personal credit score?",
    options: [
      { value: "under580", label: "Below 580", score: 1 },
      { value: "580to620", label: "580–620", score: 2 },
      { value: "620to680", label: "620–680", score: 3 },
      { value: "680plus", label: "680+", score: 5 },
    ],
  },
  {
    id: "loan_purpose",
    question: "What do you need the funding for?",
    options: [
      { value: "working_capital", label: "Working capital / Cash flow", score: 4 },
      { value: "equipment", label: "Equipment purchase", score: 5 },
      { value: "real_estate", label: "Real estate / Facilities", score: 4 },
      { value: "expansion", label: "Business expansion", score: 4 },
    ],
  },
  {
    id: "loan_amount",
    question: "How much funding do you need?",
    options: [
      { value: "under100", label: "Under $100K", score: 4 },
      { value: "100to500", label: "$100K – $500K", score: 5 },
      { value: "500to2m", label: "$500K – $2M", score: 5 },
      { value: "2mplus", label: "$2M+", score: 4 },
    ],
  },
];

function getResult(score: number, total: number): {
  level: string;
  color: string;
  bg: string;
  icon: string;
  title: string;
  desc: string;
  loans: string[];
} {
  const pct = score / total;
  if (pct >= 0.85)
    return {
      level: "Excellent",
      color: "#059669",
      bg: "bg-emerald-50 border-emerald-200",
      icon: "🟢",
      title: "Excellent Candidate!",
      desc: "You're very likely to qualify for multiple SBA loan programs with competitive rates. Let's get you funded.",
      loans: ["SBA 7(a)", "SBA 504", "Equipment Financing"],
    };
  if (pct >= 0.65)
    return {
      level: "Good",
      color: "#1E40AF",
      bg: "bg-blue-50 border-blue-200",
      icon: "🔵",
      title: "Strong Candidate",
      desc: "You qualify for most SBA programs. A few details may affect your rate, but approval is very achievable.",
      loans: ["SBA 7(a)", "Equipment Financing", "SBA Microloan"],
    };
  if (pct >= 0.45)
    return {
      level: "Fair",
      color: "#D97706",
      bg: "bg-amber-50 border-amber-200",
      icon: "🟡",
      title: "Some Programs Available",
      desc: "You may qualify for specific SBA programs. Our advisors can work with you to strengthen your application.",
      loans: ["SBA Microloan", "Equipment Financing", "Alternative Lending"],
    };
  return {
    level: "Emerging",
    color: "#DC2626",
    bg: "bg-red-50 border-red-200",
    icon: "🔴",
    title: "Let's Build Your Profile",
    desc: "While traditional SBA loans may be challenging now, we have alternative programs and can help you prepare.",
    loans: ["SBA Microloan", "Alternative Lenders", "Credit Building Programs"],
  };
}

export default function QualificationChecker() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [complete, setComplete] = useState(false);

  const currentQ = questions[step];
  const totalQuestions = questions.length;

  const handleAnswer = (value: string) => {
    const newAnswers = { ...answers, [currentQ.id]: value };
    setAnswers(newAnswers);

    if (step < totalQuestions - 1) {
      setStep(step + 1);
    } else {
      setComplete(true);
    }
  };

  const score = questions.reduce((sum, q) => {
    const selected = q.options.find((o) => o.value === answers[q.id]);
    return sum + (selected?.score ?? 0);
  }, 0);
  const maxScore = questions.length * 5;
  const result = getResult(score, maxScore);

  const reset = () => {
    setStep(0);
    setAnswers({});
    setComplete(false);
  };

  return (
    <section id="qualify" className="py-24 bg-[#F8FAFF] relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#1E40AF] text-sm font-bold tracking-widest uppercase mb-3 block">
            Instant Pre-Qualification
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Do You Qualify?
          </h2>
          <p className="text-slate-500 text-lg">
            Answer 5 quick questions. No credit check required. Get your result
            instantly.
          </p>
        </motion.div>

        {/* Checker card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-blue-900/8 p-8 sm:p-10">
          <AnimatePresence mode="wait">
            {!complete ? (
              <motion.div
                key={`question-${step}`}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                {/* Progress */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[#1E40AF] text-sm font-semibold">
                      Question {step + 1} of {totalQuestions}
                    </span>
                    <span className="text-slate-400 text-sm">
                      {Math.round(((step) / totalQuestions) * 100)}% complete
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#1E40AF] to-[#3B82F6] rounded-full"
                      initial={{ width: `${(step / totalQuestions) * 100}%` }}
                      animate={{ width: `${((step + 1) / totalQuestions) * 100}%` }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                </div>

                {/* Question */}
                <h3 className="text-xl font-bold text-slate-900 mb-6">
                  {currentQ.question}
                </h3>

                {/* Options */}
                <div className="grid sm:grid-cols-2 gap-3">
                  {currentQ.options.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => handleAnswer(opt.value)}
                      className="group text-left p-4 rounded-xl border-2 border-slate-200 hover:border-[#1E40AF] hover:bg-blue-50 transition-all duration-200 hover:shadow-md"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full border-2 border-slate-300 group-hover:border-[#1E40AF] flex-shrink-0 transition-colors" />
                        <span className="text-slate-700 group-hover:text-[#1E40AF] font-medium text-sm transition-colors">
                          {opt.label}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                {step > 0 && (
                  <button
                    onClick={() => setStep(step - 1)}
                    className="mt-6 text-slate-400 hover:text-slate-600 text-sm flex items-center gap-1 transition-colors"
                  >
                    ← Back
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: "spring" }}
              >
                {/* Result */}
                <div className={`rounded-xl border-2 p-6 mb-6 ${result.bg}`}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{result.icon}</span>
                    <div>
                      <div
                        className="font-black text-xl"
                        style={{ color: result.color }}
                      >
                        {result.title}
                      </div>
                      <div
                        className="text-sm font-semibold"
                        style={{ color: result.color + "99" }}
                      >
                        Qualification Score:{" "}
                        {Math.round((score / maxScore) * 100)}%
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-600">{result.desc}</p>
                </div>

                {/* Recommended loans */}
                <div className="mb-6">
                  <h4 className="font-bold text-slate-700 mb-3">
                    Recommended Programs for You:
                  </h4>
                  <div className="space-y-2">
                    {result.loans.map((loan) => (
                      <div
                        key={loan}
                        className="flex items-center gap-2 text-sm"
                      >
                        <span
                          className="font-bold"
                          style={{ color: result.color }}
                        >
                          ✓
                        </span>
                        <span className="text-slate-700">{loan}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Score bar */}
                <div className="mb-8">
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Qualification Strength</span>
                    <span>{Math.round((score / maxScore) * 100)}%</span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: result.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${(score / maxScore) * 100}%` }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="#apply"
                    className="btn-primary flex-1 text-center py-3.5 rounded-xl text-sm text-white"
                  >
                    Apply for Funding Now →
                  </a>
                  <button
                    onClick={reset}
                    className="flex-1 border-2 border-slate-200 hover:border-slate-300 text-slate-600 py-3.5 rounded-xl text-sm font-semibold transition-colors"
                  >
                    Retake Quiz
                  </button>
                </div>

                <p className="text-slate-400 text-xs text-center mt-4">
                  No credit check. No obligation. Speak with an advisor at 1-800-555-9876.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
