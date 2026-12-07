import type { ReactNode } from 'react';

interface SoftwareTool {
  name: string;
  courses: string;
  icon: ReactNode;
}

const SOFTWARE_TOOLS: SoftwareTool[] = [
  {
    name: 'MS Word',
    courses: 'Course 01, 04, 12',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#1E40AF" />
        <path d="M10 11H13.2L15.4 20.5L17.8 11H20.4L22.8 20.5L25 11H28L24.2 25H21.4L19.1 16L16.8 25H14L10 11Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'MS Excel',
    courses: 'Course 01, 04, 07, 12',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#15803D" />
        <path d="M11.5 11H15L18 15.8L21 11H24.5L19.8 18L24.8 25H21.3L18 19.9L14.7 25H11.2L16.2 18L11.5 11Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'MS PowerPoint',
    courses: 'Course 01, 04, 12',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#C2410C" />
        <path d="M13 11H19.5C22.2 11 24 12.7 24 15.3C24 17.9 22.2 19.6 19.5 19.6H16V25H13V11ZM16 17.1H19.2C20.4 17.1 21.1 16.4 21.1 15.3C21.1 14.2 20.4 13.5 19.2 13.5H16V17.1Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Tally Prime',
    courses: 'Course 02, 05, 12',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#0F172A" />
        <rect x="8" y="9" width="20" height="4" rx="1" fill="#FACC15" />
        <rect x="16" y="13" width="4" height="14" rx="1" fill="#38BDF8" />
        <path d="M10 17H14V27H10V17ZM22 17H26V27H22V17Z" fill="#64748B" />
      </svg>
    ),
  },
  {
    name: 'SAP (Basic)',
    courses: 'Course 05, 12',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#0284C7" />
        <path d="M7 13H29L23 24H7V13Z" fill="#0369A1" />
        <text x="18" y="21.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="sans-serif">SAP</text>
      </svg>
    ),
  },
  {
    name: 'Marg ERP',
    courses: 'Course 05, 12',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#0F766E" />
        <path d="M9 25V11H12.5L18 19.2L23.5 11H27V25H23.8V16.4L18.8 23.6H17.2L12.2 16.4V25H9Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Busy Accounting',
    courses: 'Course 05, 12',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#1D4ED8" />
        <path d="M12 11H19C21.6 11 23.2 12.3 23.2 14.4C23.2 15.8 22.4 16.9 21 17.4C22.7 17.9 23.8 19.2 23.8 21C23.8 23.4 22 25 19.1 25H12V11ZM15 16.6H18.5C19.6 16.6 20.3 16 20.3 15C20.3 14 19.6 13.5 18.5 13.5H15V16.6ZM15 22.5H18.8C20.1 22.5 20.8 21.8 20.8 20.8C20.8 19.7 20 19 18.8 19H15V22.5Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Zoho Books',
    courses: 'Course 05, 12',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#DC2626" />
        <path d="M11 12H25V14.8L15.4 22.2H25V25H11V22.2L20.6 14.8H11V12Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'GST & Income Tax Portal',
    courses: 'Course 02, 05, 12',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#334155" />
        <path d="M10 14L18 9L26 14V16H10V14Z" fill="#F8FAFC" />
        <path d="M12 18H14V24H12V18ZM17 18H19V24H17V18ZM22 18H24V24H22V18ZM9 25H27V27H9V25Z" fill="#CBD5E1" />
      </svg>
    ),
  },
  {
    name: 'Python',
    courses: 'Course 06, 07, 12',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#1E293B" />
        <path d="M18 8C14.2 8 14.5 9.6 14.5 9.6V12H18.2V12.8H12.4C12.4 12.8 9.5 12.5 9.5 17C9.5 21.5 12 21.3 12 21.3H13.8V18.8C13.8 18.8 13.7 16.3 16.3 16.3H20.2C20.2 16.3 22.4 16.3 22.4 14.1V10.5C22.4 10.5 22.8 8 18 8ZM16 9.8C16.5 9.8 16.9 10.2 16.9 10.7C16.9 11.2 16.5 11.6 16 11.6C15.5 11.6 15.1 11.2 15.1 10.7C15.1 10.2 15.5 9.8 16 9.8Z" fill="#38BDF8" />
        <path d="M18 28C21.8 28 21.5 26.4 21.5 26.4V24H17.8V23.2H23.6C23.6 23.2 26.5 23.5 26.5 19C26.5 14.5 24 14.7 24 14.7H22.2V17.2C22.2 17.2 22.3 19.7 19.7 19.7H15.8C15.8 19.7 13.6 19.7 13.6 21.9V25.5C13.6 25.5 13.2 28 18 28ZM20 26.2C19.5 26.2 19.1 25.8 19.1 25.3C19.1 24.8 19.5 24.4 20 24.4C20.5 24.4 20.9 24.8 20.9 25.3C20.9 25.8 20.5 26.2 20 26.2Z" fill="#FACC15" />
      </svg>
    ),
  },
  {
    name: 'SQL Databases',
    courses: 'Course 07',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#0369A1" />
        <ellipse cx="18" cy="12" rx="8" ry="3" fill="#E0F2FE" />
        <path d="M10 12V18C10 19.66 13.58 21 18 21C22.42 21 26 19.66 26 18V12" stroke="#BAE6FD" strokeWidth="1.8" />
        <path d="M10 18V24C10 25.66 13.58 27 18 27C22.42 27 26 25.66 26 24V18" stroke="#BAE6FD" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    name: 'Power BI',
    courses: 'Course 07',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#1E293B" />
        <rect x="10" y="20" width="4" height="7" rx="1" fill="#FDE047" />
        <rect x="16" y="15" width="4" height="12" rx="1" fill="#FACC15" />
        <rect x="22" y="10" width="4" height="17" rx="1" fill="#EAB308" />
      </svg>
    ),
  },
  {
    name: 'ChatGPT & Copilot (50+ AI Tools)',
    courses: 'Course 01, 04, 08, 12',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#0D9488" />
        <circle cx="18" cy="18" r="7.5" stroke="#FFFFFF" strokeWidth="2" />
        <path d="M18 10.5V25.5M10.5 18H25.5" stroke="#99F6E4" strokeWidth="1.6" />
        <circle cx="18" cy="18" r="2.5" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Google Ads & SEO',
    courses: 'Course 11',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#EFF6FF" />
        <rect x="0.75" y="0.75" width="34.5" height="34.5" rx="7.25" stroke="#CBD5E1" strokeWidth="1.5" />
        <path d="M11 24L17.5 11L21 17.8L14.5 24H11Z" fill="#FACC15" />
        <path d="M17.5 11L24.5 24H20.5L15.5 14.5L17.5 11Z" fill="#2563EB" />
        <circle cx="12.5" cy="24" r="2.5" fill="#16A34A" />
      </svg>
    ),
  },
  {
    name: 'Meta Ads & Social Media',
    courses: 'Course 11',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#1D4ED8" />
        <path d="M10.5 19.5C10.5 15.8 12.6 13.5 14.8 13.5C16.8 13.5 18 15.4 18 15.4C18 15.4 19.2 13.5 21.2 13.5C23.4 13.5 25.5 15.8 25.5 19.5C25.5 21.8 24.1 23 22.4 23C20.5 23 19.3 21.2 18 18.8C16.7 21.2 15.5 23 13.6 23C11.9 23 10.5 21.8 10.5 19.5Z" stroke="#FFFFFF" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Typing Software & Website Builder',
    courses: 'Course 03, 04, 11, 12',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#475569" />
        <rect x="8" y="11" width="20" height="14" rx="2" stroke="#FFFFFF" strokeWidth="1.8" />
        <path d="M12 16H14M17 16H19M22 16H24M13 20H23" stroke="#93C5FD" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function SoftwareIconsSection() {
  return (
    <section id="software" className="py-14 lg:py-16 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-medium text-[#1D4ED8] mb-1.5">
              06. Software &amp; Platforms Covered
            </p>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Tools &amp; software taught across our courses
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            16 core tools &amp; platforms from our official brochure
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
          {SOFTWARE_TOOLS.map((tool) => (
            <div
              key={tool.name}
              className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-3.5 hover:border-slate-300 transition-colors"
            >
              <div className="shrink-0">{tool.icon}</div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-slate-900 truncate">{tool.name}</div>
                <div className="text-xs text-slate-500 font-mono tabular-nums truncate">
                  {tool.courses}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
