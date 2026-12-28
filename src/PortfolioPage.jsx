import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  MapPin,
  Menu,
  X,
  Check,
  Copy,
} from "lucide-react";

const navLinks = [
  { name: "Work", href: "#work" },
  { name: "About", href: "#about" },
  { name: "Stack", href: "#stack" },
  { name: "Contact", href: "#contact" },
];

const featuredProjects = [
  {
    id: "01",
    title: "ShareBills — Shared Expense & Split App",
    category: "Full-Stack Web & Android App",
    year: "2026",
    summary:
      "Real-time roommate and group expense tracker with automated balance settlement, cloud sync, and a native Android build.",
    stack: ["React", "Tailwind CSS", "Firebase", "Cloudflare Workers", "Capacitor"],
    liveUrl: "https://sharebills.in",
  },
  {
    id: "02",
    title: "Personal Portfolio & AI Knowledge Assistant",
    category: "RAG AI & Edge Architecture",
    year: "2026",
    summary:
      "Minimalist portfolio featuring an embedded Retrieval-Augmented Generation assistant and admin dashboard running on edge vector search.",
    stack: ["React", "Cloudflare Workers", "Vectorize", "D1", "Workers AI"],
    liveUrl: "https://taranveer.in",
  },
  {
    id: "03",
    title: "FlexAlarm — Alternate-Saturday Schedule App",
    category: "Productivity Web App",
    year: "2026",
    summary:
      "Smart work-schedule alarm utility built specifically around alternate Saturday office rules and custom shift reminders.",
    stack: ["React", "Vite", "Tailwind CSS", "PWA"],
    liveUrl: "https://taranveer.in",
  },
  {
    id: "04",
    title: "Raagify — Ad-Free Punjabi & Indian Music Player",
    category: "Media Streaming UI",
    year: "2026",
    summary:
      "Clean, distraction-free audio streaming interface designed with instant queue management and responsive playback controls.",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://taranveer.in",
  },
];

const techGroups = [
  {
    number: "01",
    label: "Frontend & UI",
    items: ["React", "JavaScript (ES6+)", "Tailwind CSS", "Bootstrap", "HTML5 & CSS3"],
  },
  {
    number: "02",
    label: "Backend & Databases",
    items: ["PHP (Core & OOP)", "Laravel", "MySQL", "Firebase / Firestore", "Supabase"],
  },
  {
    number: "03",
    label: "CMS & E-Commerce",
    items: ["Shopify Liquid", "WordPress & WooCommerce", "Webflow", "Framer", "Wix"],
  },
  {
    number: "04",
    label: "Cloud, Edge & DevOps",
    items: ["Cloudflare Pages & Workers", "Cloudflare D1 & DNS", "Vercel", "Git & GitHub", "cPanel & SSL"],
  },
];

const framerEase = [0.22, 1, 0.36, 1];

export default function PortfolioPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("staranveer178@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#181A19] selection:bg-[#3B6E6C] selection:text-white">
      {/* =====================================================================
          1. LIGHT GLASS HEADER
      ===================================================================== */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || mobileMenuOpen
            ? "bg-[#FAFAFA]/90 backdrop-blur-md border-b border-[#E4E7E6] py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10 flex items-center justify-between">
          {/* Minimalist Wordmark */}
          <a href="#" className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#3B6E6C]" />
            <span className="text-[15px] font-semibold tracking-[-0.01em] text-[#181A19]">
              Taranveer Singh
            </span>
          </a>

          {/* Center Nav */}
          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[14px] font-medium text-[#5F6662] hover:text-[#181A19] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Resume / Contact Link */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://github.com/Taranveer178"
              target="_blank"
              rel="noreferrer"
              className="text-[13.5px] font-medium text-[#5F6662] hover:text-[#181A19] px-3 py-2 transition-colors"
            >
              GitHub
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#181A19] hover:bg-[#3B6E6C] text-white text-[13.5px] font-medium px-4 py-2.5 rounded-[4px] transition-colors"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 text-[#181A19]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FAFAFA] border-b border-[#E4E7E6] px-6 pt-3 pb-6 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-[15px] font-medium text-[#181A19] border-b border-[#E4E7E6]/60"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-[#181A19] text-white text-[14px] font-medium py-3 rounded-[4px]"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </header>

      {/* =====================================================================
          2. SPACIOUS LIGHT HERO SECTION
      ===================================================================== */}
      <section className="pt-36 pb-24 md:pt-48 md:pb-32 border-b border-[#E4E7E6]">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: framerEase }}
            className="max-w-[780px]"
          >
            {/* Numbered Eyebrow Badge */}
            <div className="inline-flex items-center bg-[#F2F4F3] border border-[#E4E7E6] rounded-[4px] p-1 pr-3.5 mb-8">
              <span className="bg-[#3B6E6C] text-white text-[11px] font-semibold px-2 py-0.5 rounded-[2px]">
                01
              </span>
              <span className="text-[#5F6662] text-[12.5px] font-medium ml-2.5">
                Jr. Web Developer · Binary Data Pvt. Ltd., Mohali
              </span>
            </div>

            {/* Editorial Serif + Clean Sans Display Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-[68px] font-normal leading-[1.06] tracking-[-0.02em] text-[#181A19] mb-7">
              Building{" "}
              <span className="font-editorial italic text-[#3B6E6C] text-[1.08em]">
                thoughtful, fast
              </span>{" "}
              web experiences &amp; modern applications.
            </h1>

            <p className="text-[16px] md:text-[18px] text-[#5F6662] leading-[1.7] max-w-[600px] mb-10">
              I’m Taranveer Singh, a full-stack web developer based in Mohali.
              I craft responsive React interfaces, scalable PHP &amp; Laravel
              backends, and custom Shopify &amp; WordPress storefronts.
            </p>

            {/* Clean Action Row */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2.5 bg-[#181A19] hover:bg-[#3B6E6C] text-white text-[14px] font-medium px-6 py-3.5 rounded-[4px] transition-colors"
              >
                <span>View selected work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="https://www.linkedin.com/in/taranveer-singh-2445871b6/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#F2F4F3] border border-[#E4E7E6] text-[#181A19] text-[14px] font-medium px-6 py-3.5 rounded-[4px] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4 text-[#5F6662]" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          3. SELECTED WORK (2-COLUMN AIRY GRID — ZERO VISUAL CLUTTER)
      ===================================================================== */}
      <section id="work" className="py-24 md:py-32 border-b border-[#E4E7E6]">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="inline-flex items-center bg-[#F2F4F3] border border-[#E4E7E6] rounded-[4px] p-1 pr-3.5 mb-5">
                <span className="bg-[#181A19] text-white text-[11px] font-semibold px-2 py-0.5 rounded-[2px]">
                  02
                </span>
                <span className="text-[#5F6662] text-[12.5px] font-medium ml-2.5">
                  Selected Projects
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-[44px] font-normal tracking-[-0.02em] text-[#181A19] leading-[1.15]">
                Things I’ve{" "}
                <span className="font-editorial italic text-[#3B6E6C] text-[1.08em]">
                  designed &amp; shipped.
                </span>
              </h2>
            </div>

            <p className="text-[14.5px] text-[#5F6662] max-w-[340px] leading-[1.65]">
              A focused selection of personal web applications, edge AI tools,
              and product interfaces.
            </p>
          </div>

          {/* 2-Column Spacious Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, idx) => (
              <motion.a
                key={project.id}
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: (idx % 2) * 0.08,
                  ease: framerEase,
                }}
                className="group bg-white border border-[#E4E7E6] hover:border-[#3B6E6C]/50 rounded-[6px] p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(24,26,25,0.08)]"
              >
                <div>
                  {/* Top Row: Index + Category + Arrow */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-2.5 text-[12px] font-medium text-[#5F6662]">
                      <span className="text-[#3B6E6C] font-semibold">
                        {project.id}
                      </span>
                      <span>·</span>
                      <span>{project.category}</span>
                    </div>

                    <span className="w-8 h-8 rounded-full bg-[#F2F4F3] group-hover:bg-[#3B6E6C] text-[#181A19] group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-[21px] sm:text-[23px] font-medium text-[#181A19] group-hover:text-[#3B6E6C] transition-colors leading-snug mb-3">
                    {project.title}
                  </h3>

                  {/* Concise Description */}
                  <p className="text-[14.5px] text-[#5F6662] leading-[1.7] mb-7">
                    {project.summary}
                  </p>
                </div>

                {/* Minimal Tech Pills */}
                <div className="flex flex-wrap items-center gap-2 pt-5 border-t border-[#E4E7E6]/80">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[12px] font-medium text-[#5F6662] bg-[#F2F4F3] px-2.5 py-1 rounded-[3px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. EXPERIENCE & BACKGROUND (SOFT MIST BAND #F2F4F3)
      ===================================================================== */}
      <section
        id="about"
        className="py-24 md:py-32 bg-[#F2F4F3] border-b border-[#E4E7E6]"
      >
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Heading */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center bg-white border border-[#E4E7E6] rounded-[4px] p-1 pr-3.5 mb-5">
                <span className="bg-[#181A19] text-white text-[11px] font-semibold px-2 py-0.5 rounded-[2px]">
                  03
                </span>
                <span className="text-[#5F6662] text-[12.5px] font-medium ml-2.5">
                  Experience &amp; Education
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-[42px] font-normal tracking-[-0.02em] text-[#181A19] leading-[1.15] mb-4">
                Focused on clean code &amp;{" "}
                <span className="font-editorial italic text-[#3B6E6C] text-[1.08em]">
                  reliable delivery.
                </span>
              </h2>

              <p className="text-[15px] text-[#5F6662] leading-[1.7]">
                From custom e-commerce themes to full-stack web apps, I enjoy
                turning complex requirements into simple, fast user interfaces.
              </p>
            </div>

            {/* Right Clean Timeline List */}
            <div className="lg:col-span-7 bg-white border border-[#E4E7E6] rounded-[6px] divide-y divide-[#E4E7E6]">
              {/* Primary Role */}
              <div className="p-7 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-[#3B6E6C]">
                    Sep 2025 — Present
                  </span>
                  <span className="text-[12.5px] text-[#5F6662]">
                    Mohali, Punjab
                  </span>
                </div>
                <h3 className="text-[19px] font-medium text-[#181A19]">
                  Jr. Web Developer · Binary Data Pvt. Ltd.
                </h3>
                <p className="text-[14.5px] text-[#5F6662] leading-[1.7] mt-2.5">
                  Building and maintaining responsive web applications, custom
                  Shopify themes, WordPress &amp; WooCommerce stores, and
                  PHP/Laravel &amp; React solutions alongside DNS, SSL, and
                  Cloudflare configurations.
                </p>
              </div>

              {/* Earlier Internships */}
              <div className="p-7 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-[12px] font-medium text-[#5F6662]">
                    2024 — 2025
                  </span>
                  <span className="text-[12.5px] text-[#5F6662]">
                    Internships
                  </span>
                </div>
                <h3 className="text-[18px] font-medium text-[#181A19]">
                  PHP Development Internships · Brihaspati Infotech &amp; Inimist Technology
                </h3>
                <p className="text-[14.5px] text-[#5F6662] leading-[1.7] mt-2">
                  Developed full CRUD workflows, Learning Management System
                  modules, and relational MySQL architectures using Core PHP,
                  JavaScript, and Bootstrap.
                </p>
              </div>

              {/* Education */}
              <div className="p-7 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-[12px] font-medium text-[#5F6662]">
                    Degree
                  </span>
                  <span className="text-[12.5px] text-[#5F6662]">Mohali</span>
                </div>
                <h3 className="text-[18px] font-medium text-[#181A19]">
                  B.Tech in Computer Science &amp; Engineering
                </h3>
                <p className="text-[14.5px] text-[#5F6662] mt-1">
                  Chandigarh Group of Colleges, Mohali
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. TECHNICAL STACK (LIGHT 4-ROW INDEX — NO BULKY BADGE WALLS)
      ===================================================================== */}
      <section id="stack" className="py-24 md:py-32 border-b border-[#E4E7E6]">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
          <div className="mb-14">
            <div className="inline-flex items-center bg-[#F2F4F3] border border-[#E4E7E6] rounded-[4px] p-1 pr-3.5 mb-5">
              <span className="bg-[#181A19] text-white text-[11px] font-semibold px-2 py-0.5 rounded-[2px]">
                04
              </span>
              <span className="text-[#5F6662] text-[12.5px] font-medium ml-2.5">
                Tools &amp; Technologies
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-normal tracking-[-0.02em] text-[#181A19]">
              Core{" "}
              <span className="font-editorial italic text-[#3B6E6C] text-[1.08em]">
                technical stack.
              </span>
            </h2>
          </div>

          <div className="border-t border-[#E4E7E6]">
            {techGroups.map((group) => (
              <div
                key={group.number}
                className="py-6 sm:py-7 border-b border-[#E4E7E6] grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
              >
                <div className="md:col-span-4 flex items-center gap-3">
                  <span className="text-[12px] font-semibold text-[#3B6E6C]">
                    {group.number}
                  </span>
                  <h3 className="text-[17px] font-medium text-[#181A19]">
                    {group.label}
                  </h3>
                </div>

                <div className="md:col-span-8 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="bg-white border border-[#E4E7E6] text-[#181A19] text-[13px] font-medium px-3.5 py-1.5 rounded-[4px]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. LIGHT EDITORIAL FOOTER & DIRECT CONTACT
      ===================================================================== */}
      <footer id="contact" className="py-20 md:py-28 bg-[#FAFAFA]">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
          <div className="bg-[#F2F4F3] border border-[#E4E7E6] rounded-[6px] p-8 sm:p-12 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="max-w-[540px]">
              <div className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#3B6E6C] mb-3">
                <MapPin className="w-4 h-4" />
                <span>Mohali, Punjab, India</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-[44px] font-normal tracking-[-0.02em] text-[#181A19] leading-[1.12] mb-4">
                Let’s connect &amp;{" "}
                <span className="font-editorial italic text-[#3B6E6C] text-[1.08em]">
                  talk web.
                </span>
              </h2>

              <p className="text-[15px] text-[#5F6662] leading-[1.7]">
                Feel free to reach out via email or connect on GitHub and
                LinkedIn to discuss web development, UI architecture, or shared
                tech interests.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
              <a
                href="mailto:staranveer178@gmail.com"
                className="inline-flex items-center justify-center gap-2.5 bg-[#181A19] hover:bg-[#3B6E6C] text-white text-[14px] font-medium px-6 py-3.5 rounded-[4px] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>staranveer178@gmail.com</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FAFAFA] border border-[#E4E7E6] text-[#181A19] text-[13.5px] font-medium px-5 py-3 rounded-[4px] transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-[#3B6E6C]" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#5F6662]" />
                    <span>Copy email address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-10 mt-10 border-t border-[#E4E7E6] flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#5F6662]">
            <p>© 2026 Taranveer Singh. All rights reserved.</p>

            <div className="flex items-center gap-6">
              <a
                href="https://github.com/Taranveer178"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#181A19] transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/taranveer-singh-2445871b6/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#181A19] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/veer.sidhu_"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#181A19] transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}