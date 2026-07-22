/* ============================================================
   Footer — Server Component
   Multi-column layout with links, social icons, and gradient
   top border. No client-side interactivity needed.
   ============================================================ */

import {
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineMapPin,
} from "react-icons/hi2";

const footerLinks = {
  Programs: [
    "AI & Machine Learning",
    "Data Science",
    "Product Management",
    "Cloud Architecture",
    "Gen-AI Mastery",
  ],
  Company: [
    "About Us",
    "Careers",
    "Blog",
    "Press",
    "Partners",
  ],
  Resources: [
    "Case Studies",
    "Whitepapers",
    "Webinars",
    "Documentation",
    "API Reference",
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-navy-700/30">
      {/* Gradient top border accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-cyan/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-blue flex items-center justify-center">
                <span className="text-navy-950 font-bold text-sm">A</span>
              </div>
              <span className="text-lg font-bold text-slate-100 tracking-tight">
                Accredian
                <span className="text-accent-cyan ml-1 font-normal text-sm opacity-70">
                  Enterprise
                </span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              Cultivating high-performance teams through strategic, tailored
              upskilling programs that deliver measurable business impact.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <HiOutlineEnvelope className="w-4 h-4 text-accent-cyan flex-shrink-0" />
                <span>enterprise@accredian.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <HiOutlinePhone className="w-4 h-4 text-accent-cyan flex-shrink-0" />
                <span>+91 (80) 4567-8900</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <HiOutlineMapPin className="w-4 h-4 text-accent-cyan flex-shrink-0" />
                <span>Bangalore, India</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-slate-100 uppercase tracking-wider mb-4">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <span className="text-sm text-slate-400 hover:text-accent-cyan transition-colors duration-200 cursor-pointer">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-navy-700/30">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} Accredian. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-sm text-slate-500 hover:text-slate-300 transition-colors cursor-pointer">
                Privacy Policy
              </span>
              <span className="text-sm text-slate-500 hover:text-slate-300 transition-colors cursor-pointer">
                Terms of Service
              </span>
              <span className="text-sm text-slate-500 hover:text-slate-300 transition-colors cursor-pointer">
                Cookie Policy
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
