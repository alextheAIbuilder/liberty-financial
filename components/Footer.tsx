"use client";

export default function Footer() {
  return (
    <footer className="bg-[#0A1628] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top grid */}
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#1E40AF] to-[#3B82F6] rounded-xl flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <div>
                <div className="font-bold text-white text-xl">
                  Liberty Financial{" "}
                  <span className="text-blue-400 font-normal">Group</span>
                </div>
                <div className="text-blue-500 text-[10px] tracking-widest uppercase">
                  SBA Loan Specialists Since 2008
                </div>
              </div>
            </div>
            <p className="text-blue-300 text-sm leading-relaxed mb-5 max-w-sm">
              Connecting small businesses with the right SBA funding since 2008.
              $2.8B+ funded across 14,000+ businesses nationwide.
            </p>
            <div className="flex flex-wrap gap-2">
              {["SBA Preferred", "No Upfront Fees", "BBB A+", "4.8★ Rating"].map((b) => (
                <span
                  key={b}
                  className="bg-white/8 border border-white/12 text-blue-300 text-xs px-3 py-1.5 rounded-full"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Loan programs */}
          <div>
            <h4 className="font-bold text-white text-sm tracking-wider uppercase mb-4">
              Loan Programs
            </h4>
            <ul className="space-y-2.5">
              {[
                "SBA 7(a) Loans",
                "SBA 504 Loans",
                "SBA Microloans",
                "Equipment Financing",
                "Working Capital",
                "Business Acquisition",
                "Real Estate Loans",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#loans"
                    className="text-blue-400 hover:text-white text-sm transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-gold-500 text-xs">›</span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white text-sm tracking-wider uppercase mb-4">
              Contact
            </h4>
            <div className="space-y-4 text-sm text-blue-300">
              <div>
                <div className="text-white font-black text-2xl">
                  1-800-555-9876
                </div>
                <div className="text-blue-500 text-xs">
                  Mon–Fri 8am–7pm ET
                </div>
              </div>
              <div>
                <div className="font-semibold text-white mb-0.5">
                  Main Office
                </div>
                <div>500 Delaware Ave, Suite 1200</div>
                <div>Wilmington, DE 19801</div>
              </div>
              <div>
                <a
                  href="mailto:apply@libertyfinancialgroup.com"
                  className="hover:text-white transition-colors text-xs"
                >
                  apply@libertyfinancialgroup.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-blue-600/40 to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-600">
          <div>
            © 2024 Liberty Financial Group LLC. All rights reserved. NMLS #1234567
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-blue-400 transition-colors">NMLS Consumer Access</a>
          </div>
        </div>

        <p className="text-blue-800 text-[10px] mt-4 leading-relaxed">
          Liberty Financial Group is not a direct lender. We are a loan broker that connects borrowers with SBA-approved lenders. All loan terms are subject to lender approval and applicable program guidelines. Interest rates and terms vary by lender, loan type, creditworthiness, and other factors. SBA loans are subject to U.S. Small Business Administration guidelines and regulations. Results may vary. Equal opportunity lender.
        </p>
      </div>
    </footer>
  );
}
