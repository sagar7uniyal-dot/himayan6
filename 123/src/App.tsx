import { useState, FormEvent } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  MapPin,
  Phone,
  FileDown,
  ShieldCheck,
  Menu,
  X,
} from 'lucide-react';
import {
  COURSES,
  METHODOLOGY_STEPS,
  type CourseCategory,
} from './data/courses';
import { HimalayanLogoMark } from './components/Logo';
import { ResilientImage } from './components/ResilientImage';
import { CampusGallery } from './components/CampusGallery';
import { SoftwareIconsSection } from './components/SoftwareIconsSection';

const HERO_LAB_IMG = '/src/assets/images/hero_computer_lab_1796611313019.jpg';
const MARKETING_LAB_IMG = '/src/assets/images/digital_marketing_lab_1796611313585.jpg';
const MENTOR_SESSION_IMG = '/src/assets/images/mentor_coding_session_1796611313555.jpg';
const BROCHURE_PDF_PATH = '/assets/aistudio/himalyan_computer_institute_d2441267.pdf';

const FILTER_TABS: { id: CourseCategory; label: string }[] = [
  { id: 'all', label: 'All 12 Courses' },
  { id: 'computer-accounting', label: 'Computer & Accounting' },
  { id: 'tech-ai', label: 'Tech, Data & AI' },
  { id: 'career-growth', label: 'Marketing, Finance & English' },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('all');
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>('mastery-in-computer');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Admissions enquiry form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('01. Basic Computer (6 Months · Rs. 800)');
  const [batchTiming, setBatchTiming] = useState('Morning Batch');
  const [formError, setFormError] = useState('');
  const [submittedEnquiry, setSubmittedEnquiry] = useState<{
    name: string;
    course: string;
    batch: string;
    whatsappUrl: string;
  } | null>(null);

  const visibleCourses =
    activeCategory === 'all'
      ? COURSES
      : COURSES.filter((course) => course.category === activeCategory);

  const handleSelectCourseForEnquiry = (courseOptionLabel: string) => {
    setSelectedCourse(courseOptionLabel);
    setSubmittedEnquiry(null);
    const admissionsSection = document.getElementById('admissions');
    if (admissionsSection) {
      admissionsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleSyllabus = (courseId: string) => {
    setExpandedCourseId((prev) => (prev === courseId ? null : courseId));
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/\D/g, '');
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name (at least 2 characters).');
      return;
    }

    if (cleanedPhone.length < 10 || cleanedPhone.length > 12) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address or leave it blank.');
      return;
    }

    const lines = [
      'Hello Himalyan Computer Institute,',
      'I would like to enquire about admission:',
      `Name: ${trimmedName}`,
      `Mobile: ${cleanedPhone}`,
      `Course: ${selectedCourse}`,
      `Preferred Batch: ${batchTiming}`,
      ...(trimmedEmail ? [`Email: ${trimmedEmail}`] : []),
    ];
    const whatsappUrl = `https://wa.me/917895682649?text=${encodeURIComponent(lines.join('\n'))}`;

    setSubmittedEnquiry({
      name: trimmedName,
      course: selectedCourse,
      batch: batchTiming,
      whatsappUrl,
    });
    setFullName('');
    setPhone('');
    setEmail('');

    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Bar: 3-zone contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand mark + single-line wordmark */}
          <a
            href="#top"
            className="flex items-center gap-3 text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded"
          >
            <HimalayanLogoMark className="w-8 h-8 shrink-0" />
            <span>Himalyan Computer Institute</span>
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#courses"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Courses
            </a>
            <a
              href="#at-a-glance"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Fees
            </a>
            <a
              href="#gallery"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Gallery
            </a>
            <a
              href="#software"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Software
            </a>
            <a
              href="#admissions"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Admissions
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#admissions"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              Enquire Now
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
            <a
              href="#courses"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-md"
            >
              Courses
            </a>
            <a
              href="#at-a-glance"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-md"
            >
              Fees &amp; Duration
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-md"
            >
              Campus Gallery
            </a>
            <a
              href="#software"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-md"
            >
              Software Covered
            </a>
            <a
              href="#admissions"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 text-sm font-semibold text-white bg-[#1D4ED8] rounded-md text-center"
            >
              Enquire Now
            </a>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero Split + 4-Column Institute Strip */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16 lg:pb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-medium text-slate-500 tracking-wide mb-4">
                  Banjarawala, Dehradun · MSME Reg. (Govt. of India) · ISO 9001:2015 Certified
                </p>
                <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.08] text-slate-900 text-balance mb-5">
                  Get the skills of future at Himalyan Computer Institute.
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[58ch] mb-8">
                  Computer &amp; Skill Development Center offering 12 practical courses—from Basic
                  Computer, Tally with GST, and Typing to Advance Tally (+4 Software), Python, Data
                  Analysis, AI, Digital Marketing, Stock Market, and Spoken English.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#courses"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    <span>Explore All 12 Courses</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href={BROCHURE_PDF_PATH}
                    download="Himalyan_Computer_Institute_Brochure.pdf"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/70 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>Download Brochure (PDF)</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Hero Lab Photography */}
              <div className="lg:col-span-6">
                <div className="h-full min-h-[280px] sm:min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                  <ResilientImage
                    src={HERO_LAB_IMG}
                    alt="Students learning on desktop workstations inside Himalyan Computer Institute classroom in Dehradun"
                    fallbackTitle="Himalyan Computer Institute — Banjarawala, Dehradun"
                    className="w-full h-full lg:h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column summary strip directly from official brochure */}
            <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                  12 Courses
                </div>
                <p className="text-sm text-slate-500 mt-1">
                  Office, Accounting, Coding, AI, Data &amp; Marketing
                </p>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                  From Rs. 600
                </div>
                <p className="text-sm text-slate-500 mt-1">
                  Grab job-ready skills at the best price
                </p>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-slate-900">
                  MSME Reg.
                </div>
                <p className="text-sm text-slate-500 mt-1">
                  Reg. to Govt. of India under Ministry of MSME
                </p>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                  ISO 9001:2015
                </div>
                <p className="text-sm text-slate-500 mt-1">
                  Certified Computer &amp; Skill Development Center
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Our 12 Courses */}
        <section id="courses" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-sm font-medium text-[#1D4ED8] mb-2">
                  01. Official Course Catalog
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                  Courses Offered at Himalyan Computer Institute
                </h2>
                <p className="text-base text-slate-600 mt-2 max-w-[60ch]">
                  All 12 programs from our Banjarawala, Dehradun center—click any course to view
                  the complete module syllabus, eligibility, and career path.
                </p>
              </div>

              {/* Interactive Segmented Filter Controls */}
              <div
                role="tablist"
                aria-label="Filter courses by category"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start md:self-auto"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Course Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleCourses.map((course) => {
                const isFeatured = activeCategory === 'all' && course.featured;
                const isExpanded = expandedCourseId === course.id;
                const courseOptionLabel = `${course.number}. ${course.title} (${course.duration} · ${course.fee})`;

                return (
                  <article
                    key={course.id}
                    className={`bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between transition-colors duration-150 hover:border-slate-300 ${
                      isFeatured ? 'md:col-span-2 lg:col-span-3' : ''
                    }`}
                  >
                    <div>
                      {/* Clean unboxed metadata line (Zero-Pill Discipline) */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-3">
                        <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">
                          COURSE {course.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{course.duration}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-slate-800 tabular-nums">
                          {course.fee}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{course.level}</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                        {course.title}
                      </h3>
                      <p className="text-sm font-medium text-slate-500 mt-0.5 mb-3">
                        {course.tagline}
                      </p>

                      <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-4">
                        {course.about}
                      </p>

                      {/* Expandable Syllabus & Details */}
                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-slate-100 space-y-4">
                          <div>
                            <p className="text-xs font-semibold text-slate-900 mb-2">
                              What You Will Learn
                            </p>
                            <div
                              className={`grid gap-2.5 ${
                                isFeatured ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
                              }`}
                            >
                              {course.modules.map((mod) => (
                                <div key={mod.topic} className="text-sm text-slate-600">
                                  <span className="font-semibold text-slate-800">{mod.topic}:</span>{' '}
                                  {mod.detail}
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 text-xs text-slate-600">
                            <div>
                              <p className="font-semibold text-slate-900 mb-1">Who Can Join</p>
                              <ul className="space-y-1">
                                {course.whoCanJoin.map((item) => (
                                  <li key={item}>— {item}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <p className="font-semibold text-slate-900 mb-1">
                                Career Opportunities
                              </p>
                              <ul className="space-y-1">
                                {course.careerOpportunities.map((item) => (
                                  <li key={item}>— {item}</li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3">
                            <span className="font-semibold text-slate-900">After this course:</span>{' '}
                            {course.afterCourse}
                          </p>

                          {course.note && (
                            <p className="text-xs text-slate-500">{course.note}</p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => handleToggleSyllabus(course.id)}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1"
                      >
                        <span>{isExpanded ? 'Hide Syllabus' : 'View Syllabus'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectCourseForEnquiry(courseOptionLabel)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#1D4ED8] hover:text-white bg-blue-50/80 hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>Apply Now</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Our Courses at a Glance (Official Fee & Duration Table) */}
        <section id="at-a-glance" className="py-16 lg:py-20 bg-white border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[#1D4ED8] mb-2">
                  02. Fee &amp; Duration Overview
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                  Our Courses at a Glance
                </h2>
              </div>
              <p className="text-sm text-slate-500">
                Grab the Skills at the Best Price · Banjarawala, Dehradun
              </p>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white text-xs sm:text-sm">
                    <th className="py-3.5 px-4 font-semibold w-16">No.</th>
                    <th className="py-3.5 px-4 font-semibold">Course Name</th>
                    <th className="py-3.5 px-4 font-semibold">Duration</th>
                    <th className="py-3.5 px-4 font-semibold">Fee</th>
                    <th className="py-3.5 px-4 font-semibold hidden sm:table-cell">Level / Format</th>
                    <th className="py-3.5 px-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {COURSES.map((course, idx) => {
                    const optionLabel = `${course.number}. ${course.title} (${course.duration} · ${course.fee})`;
                    return (
                      <tr
                        key={course.id}
                        className={idx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}
                      >
                        <td className="py-3 px-4 font-mono text-xs text-slate-500 tabular-nums">
                          {course.number}
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-900">{course.title}</td>
                        <td className="py-3 px-4 text-slate-700 tabular-nums whitespace-nowrap">
                          {course.duration}
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                          {course.fee}
                        </td>
                        <td className="py-3 px-4 text-slate-600 hidden sm:table-cell">
                          {course.level}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleSelectCourseForEnquiry(optionLabel)}
                            className="text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer whitespace-nowrap"
                          >
                            Enquire
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section 4: Training Methodology */}
        <section id="methodology" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-medium text-[#1D4ED8] mb-2">
                  03. Practical Learning Environment
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance mb-4">
                  Built around practical lab work and real job skills.
                </h2>
                <p className="text-base text-slate-600 leading-relaxed mb-8">
                  Every course at Himalyan Computer Institute focuses on clear concepts, daily
                  computer practice, and job-oriented tasks so students, job seekers, and business
                  owners gain immediate confidence.
                </p>

                <div className="space-y-6">
                  {METHODOLOGY_STEPS.map((step) => (
                    <div
                      key={step.index}
                      className="pt-5 border-t border-slate-200 first:border-t-0 first:pt-0"
                    >
                      <h3 className="text-base sm:text-lg font-semibold text-slate-900 mb-1.5">
                        <span className="font-mono text-[#1D4ED8] mr-2 tabular-nums">
                          {step.index}
                        </span>
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dual-photo editorial stack */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[16/10]">
                  <ResilientImage
                    src={MARKETING_LAB_IMG}
                    alt="Students practicing digital marketing and business analytics on a workstation monitor"
                    fallbackTitle="Digital Marketing & Analytics Lab"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[16/10]">
                  <ResilientImage
                    src={MENTOR_SESSION_IMG}
                    alt="Instructor guiding a student on accounting and programming tasks in the computer lab"
                    fallbackTitle="Guided Practical Computer Training"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Campus Life & Certified Students */}
        <CampusGallery />

        {/* Section 5: Admissions & Campus Enquiry */}
        <section id="admissions" className="py-16 lg:py-20 bg-[#F8FAFC]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              {/* Left: Campus Details */}
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-[#1D4ED8] mb-2">
                  05. Admissions &amp; Campus Contact
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance mb-4">
                  Enroll or visit our Banjarawala, Dehradun center.
                </h2>
                <p className="text-base text-slate-600 leading-relaxed mb-8">
                  Call us directly or submit your enquiry below to confirm batch timings and reserve
                  your seat in any of our 12 courses.
                </p>

                <dl className="space-y-5 text-sm border-t border-slate-200 pt-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
                    <div>
                      <dt className="font-semibold text-slate-900">Institute Address</dt>
                      <dd className="text-slate-600 mt-0.5">
                        Himalyan Computer Institute, Banjarawala, Dehradun, Uttarakhand
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
                    <div>
                      <dt className="font-semibold text-slate-900">Call &amp; WhatsApp Admissions</dt>
                      <dd className="text-slate-700 mt-0.5 tabular-nums flex flex-wrap items-center gap-x-3 gap-y-1">
                        <a href="tel:7895682649" className="font-semibold hover:text-[#1D4ED8]">
                          7895682649
                        </a>
                        <span aria-hidden="true">·</span>
                        <a href="tel:9897715482" className="font-semibold hover:text-[#1D4ED8]">
                          9897715482
                        </a>
                        <span aria-hidden="true">·</span>
                        <a
                          href="https://wa.me/917895682649?text=Hello%20Himalyan%20Computer%20Institute%2C%20I%20would%20like%20to%20enquire%20about%20your%20courses."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-emerald-700 hover:underline"
                        >
                          WhatsApp 7895682649
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
                    <div>
                      <dt className="font-semibold text-slate-900">Registration &amp; Certification</dt>
                      <dd className="text-slate-600 mt-0.5">
                        Reg. to Govt. of India under Ministry of Micro, Small &amp; Medium Enterprises
                        (MSME) · ISO 9001:2015 Certified
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Right: Validated Lead Capture Form */}
              <div className="lg:col-span-7">
                <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-8">
                  {submittedEnquiry ? (
                    <div className="py-8 text-center max-w-md mx-auto">
                      <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto mb-3" />
                      <h3 className="text-xl font-bold text-slate-900 mb-2">
                        Ready to Send on WhatsApp
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-6">
                        Thank you,{' '}
                        <span className="font-semibold text-slate-900">{submittedEnquiry.name}</span>.
                        Your enquiry for{' '}
                        <span className="font-semibold text-slate-900">
                          {submittedEnquiry.course}
                        </span>{' '}
                        ({submittedEnquiry.batch}) is formatted for WhatsApp (+91 7895682649).
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <a
                          href={submittedEnquiry.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap"
                        >
                          Open WhatsApp (7895682649)
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmittedEnquiry(null)}
                          className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                        >
                          Edit / New Enquiry
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} noValidate className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="full-name"
                            className="block text-sm font-medium text-slate-800 mb-1.5"
                          >
                            Full Name *
                          </label>
                          <input
                            id="full-name"
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Enter your full name"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="phone-number"
                            className="block text-sm font-medium text-slate-800 mb-1.5"
                          >
                            Mobile Number *
                          </label>
                          <input
                            id="phone-number"
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="10-digit mobile number"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 tabular-nums focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="course-select"
                            className="block text-sm font-medium text-slate-800 mb-1.5"
                          >
                            Select Course
                          </label>
                          <select
                            id="course-select"
                            value={selectedCourse}
                            onChange={(e) => setSelectedCourse(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                          >
                            {COURSES.map((course) => {
                              const label = `${course.number}. ${course.title} (${course.duration} · ${course.fee})`;
                              return (
                                <option key={course.id} value={label}>
                                  {label}
                                </option>
                              );
                            })}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="batch-select"
                            className="block text-sm font-medium text-slate-800 mb-1.5"
                          >
                            Preferred Batch
                          </label>
                          <select
                            id="batch-select"
                            value={batchTiming}
                            onChange={(e) => setBatchTiming(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                          >
                            <option value="Morning Batch">Morning Batch</option>
                            <option value="Afternoon Batch">Afternoon Batch</option>
                            <option value="Evening Batch">Evening Batch</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="email-address"
                          className="block text-sm font-medium text-slate-800 mb-1.5"
                        >
                          Email Address (Optional)
                        </label>
                        <input
                          id="email-address"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                        />
                      </div>

                      {formError && (
                        <p
                          role="alert"
                          className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
                        >
                          {formError}
                        </p>
                      )}

                      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <button
                          type="submit"
                          className="px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                        >
                          Send Enquiry on WhatsApp
                        </button>
                        <span className="text-xs text-slate-500">
                          Sends directly to WhatsApp 7895682649
                        </span>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Section 6: Software & Tools Covered (at the end) */}
        <SoftwareIconsSection />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <HimalayanLogoMark className="w-9 h-9 shrink-0" />
              <div>
                <div className="text-base font-bold text-white tracking-tight">
                  Himalyan Computer Institute
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Computer &amp; Skill Development Center · Banjarawala, Dehradun
                </p>
              </div>
            </div>

            <nav className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
              <a href="#courses" className="hover:text-white transition-colors">
                Courses
              </a>
              <a href="#at-a-glance" className="hover:text-white transition-colors">
                Fees &amp; Duration
              </a>
              <a href="#gallery" className="hover:text-white transition-colors">
                Gallery
              </a>
              <a href="#software" className="hover:text-white transition-colors">
                Software
              </a>
              <a href="#admissions" className="hover:text-white transition-colors">
                Admissions
              </a>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} Himalyan Computer Institute. ISO 9001:2015 Certified · Reg. under MSME (Govt. of India).</p>
            <p className="tabular-nums">Call: 7895682649 : 9897715482</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
