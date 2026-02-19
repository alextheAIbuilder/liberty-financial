"use client";

import { motion } from "framer-motion";

const lenders = [
  { name: "First National Bank", initials: "FNB", color: "from-blue-600 to-blue-800" },
  { name: "Pacific Coast Capital", initials: "PCC", color: "from-teal-600 to-teal-800" },
  { name: "Meridian Business Lending", initials: "MBL", color: "from-purple-600 to-purple-800" },
  { name: "Heritage Community Bank", initials: "HCB", color: "from-amber-600 to-amber-800" },
  { name: "Summit Financial Partners", initials: "SFP", color: "from-green-600 to-green-800" },
  { name: "Atlas Capital Group", initials: "ACG", color: "from-red-600 to-red-800" },
  { name: "Cornerstone Bank", initials: "CB", color: "from-indigo-600 to-indigo-800" },
  { name: "Liberty Union Lending", initials: "LUL", color: "from-sky-600 to-sky-800" },
  { name: "Pioneer Funding Group", initials: "PFG", color: "from-emerald-600 to-emerald-800" },
  { name: "National Growth Fund", initials: "NGF", color: "from-orange-600 to-orange-800" },
];

const certifications = [
  { icon: "🏛️", name: "SBA Preferred Lender" },
  { icon: "✅", name: "FDIC Member Banks" },
  { icon: "🔒", name: "SSL Encrypted" },
  { icon: "⭐", name: "BBB A+ Rating" },
  { icon: "🏆", name: "Inc. 5000 Company" },
  { icon: "🤝", name: "NAGGL Member" },
];

export default function LenderLogos() {
  return (
    <section className="py-20 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="text-[#1E40AF] text-sm font-bold tracking-widest uppercase mb-3 block">
            Our Network
          </span>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            200+ Partner Lenders
          </h2>
          <p className="text-slate-500">
            We work with the nation's top SBA-approved lenders to find you the
            best rates and terms.
          </p>
        </motion.div>

        {/* Lender logos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-5 sm:grid-cols-10 gap-3 mb-12"
        >
          {lenders.map((lender, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="group"
            >
              <div className="aspect-square rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 flex items-center justify-center transition-all hover:shadow-md hover:-translate-y-0.5 cursor-default">
                <div
                  className={`w-8 h-8 rounded-lg bg-gradient-to-br ${lender.color} flex items-center justify-center`}
                >
                  <span className="text-white text-[10px] font-black">{lender.initials}</span>
                </div>
              </div>
              <div className="text-center text-[9px] text-slate-400 mt-1 leading-tight px-0.5">
                {lender.name.split(" ").slice(0, 2).join(" ")}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* "And 190+ more" */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-5 py-2 text-[#1E40AF] text-sm font-semibold">
            + 190 more SBA-approved lenders in our network
          </div>
        </div>

        {/* Certifications */}
        <div className="border-t border-slate-100 pt-10">
          <div className="text-center text-slate-400 text-xs font-semibold tracking-widest uppercase mb-6">
            Trusted & Certified
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full px-4 py-2.5"
              >
                <span className="text-base">{cert.icon}</span>
                <span className="text-slate-600 text-sm font-medium">{cert.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
