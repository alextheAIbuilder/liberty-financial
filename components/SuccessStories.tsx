"use client";

import { motion } from "framer-motion";

const stories = [
  {
    company: "Sunrise Bakery & Café",
    owner: "Maria G.",
    location: "Austin, TX",
    industry: "Food & Beverage",
    loanType: "SBA 7(a)",
    amount: "$850,000",
    use: "Expanded from 1 to 3 locations",
    result: "Revenue grew 340% in 18 months",
    quote:
      "Liberty Financial made the entire process seamless. They found us a lender who understood our industry and got us the capital to grow when banks kept saying no.",
    initials: "MG",
    color: "from-rose-400 to-rose-600",
    icon: "🥐",
  },
  {
    company: "TechForge Manufacturing",
    owner: "David K.",
    location: "Detroit, MI",
    industry: "Manufacturing",
    loanType: "SBA 504",
    amount: "$2,100,000",
    use: "New 15,000 sq ft facility + equipment",
    result: "Hired 28 new employees",
    quote:
      "The 504 loan gave us below-market fixed rates for our building purchase. Liberty's team guided us through every step of the process — we couldn't have done it alone.",
    initials: "DK",
    color: "from-blue-400 to-blue-600",
    icon: "🏭",
  },
  {
    company: "GreenLeaf Landscaping",
    owner: "Carlos M.",
    location: "Phoenix, AZ",
    industry: "Landscaping",
    loanType: "Equipment Financing",
    amount: "$175,000",
    use: "Fleet of 6 vehicles + equipment",
    result: "Took on $500K in commercial contracts",
    quote:
      "I needed equipment fast to win a major commercial contract. Liberty got me pre-approved in 24 hours and funded in 3 days. They saved the deal.",
    initials: "CM",
    color: "from-emerald-400 to-emerald-600",
    icon: "🌿",
  },
  {
    company: "Thrive Wellness Studio",
    owner: "Priya S.",
    location: "Chicago, IL",
    industry: "Health & Wellness",
    loanType: "SBA Microloan",
    amount: "$48,500",
    use: "Studio renovation + equipment",
    result: "Membership grew 210% in first year",
    quote:
      "As a new business, I was turned down by 3 banks. Liberty connected me with a microloan program I didn't even know existed. Now my studio is thriving.",
    initials: "PS",
    color: "from-purple-400 to-purple-600",
    icon: "🧘",
  },
];

const stats = [
  { value: "$2.8B+", label: "Total Funded", icon: "💰" },
  { value: "14,200+", label: "Businesses Funded", icon: "🏢" },
  { value: "96%", label: "Approval Rate", icon: "✅" },
  { value: "4.8★", label: "Client Rating", icon: "⭐" },
];

export default function SuccessStories() {
  return (
    <section id="success" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#1E40AF] text-sm font-bold tracking-widest uppercase mb-3 block">
            Client Success Stories
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Businesses We've
            <span className="gradient-text-gold"> Funded & Helped Grow</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Real businesses, real results. See how Liberty Financial has helped
            entrepreneurs across every industry access the capital they need.
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-14"
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="text-center bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-2xl p-5"
            >
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="font-bold text-2xl text-[#1E40AF]">{s.value}</div>
              <div className="text-slate-500 text-sm">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Story cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {stories.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white border border-slate-200 rounded-2xl p-7 hover:border-blue-300 transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/8 hover:-translate-y-1"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-md`}
                  >
                    <span className="text-2xl">{s.icon}</span>
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">{s.company}</div>
                    <div className="text-slate-500 text-sm">{s.owner} · {s.location}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[#1E40AF] font-black text-xl">{s.amount}</div>
                  <div className="text-slate-400 text-xs">{s.loanType}</div>
                </div>
              </div>

              {/* Loan details */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-blue-50 rounded-lg p-3">
                  <div className="text-slate-500 text-xs mb-0.5">Funded For</div>
                  <div className="text-slate-800 text-sm font-semibold">{s.use}</div>
                </div>
                <div className="bg-emerald-50 rounded-lg p-3">
                  <div className="text-slate-500 text-xs mb-0.5">Result</div>
                  <div className="text-emerald-700 text-sm font-bold">{s.result}</div>
                </div>
              </div>

              {/* Quote */}
              <blockquote className="border-l-3 border-[#1E40AF] pl-4" style={{ borderLeftWidth: 3 }}>
                <p className="text-slate-600 text-sm italic leading-relaxed">
                  &ldquo;{s.quote}&rdquo;
                </p>
                <footer className="mt-2 text-slate-400 text-xs">— {s.owner}, {s.company}</footer>
              </blockquote>

              {/* Industry tag */}
              <div className="mt-4 flex items-center gap-2">
                <span className="bg-slate-100 text-slate-500 text-xs px-2.5 py-1 rounded-full">
                  {s.industry}
                </span>
                <span className="bg-blue-100 text-blue-600 text-xs px-2.5 py-1 rounded-full font-medium">
                  {s.loanType}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-500 mb-4 text-lg">
            Your success story starts here.
          </p>
          <a
            href="#apply"
            className="btn-primary inline-block px-10 py-4 rounded-xl text-white text-base"
          >
            Apply for Business Funding →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
