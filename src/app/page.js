"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  FaGithub,
  FaLinkedinIn,
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiPostman,
  SiVercel,
} from "react-icons/si";


const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
];

const skills = [
  "Next.js",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "TypeScript",
  "Tailwind CSS",
];

const skillCategories = [
  {
    title: "Frontend Development",
    items: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React.js", icon: FaReact },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiJavascript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "HTML5 & CSS3", icon: FaHtml5 },
    ],
  },
  {
    title: "Backend & Databases",
    items: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express.js", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
      { name: "REST APIs", icon: SiPostman },
    ],
  },
  {
    title: "Tools & Deployment",
    items: [
      { name: "Git & GitHub", icon: FaGitAlt },
      { name: "Vercel", icon: SiVercel },
    ],
  },
];
const softSkills = [
  "Problem Solving",
  "Clear Communication",
  "Client & Stakeholder Handling",
  "Team Collaboration",
  "Time Management",
  "Adaptability & Fast Learning",
];

const MY_GITHUB = ["https:", "", "github.com", "AtiqaBano"].join("/");
const MY_LINKEDIN = ["https:", "", "linkedin.com", "in", "atiqa-bano-23a315387"].join("/");


const featuredProjects = [
  {
    title: "Sahulat — Everyday Services Platform",
    tag: "Full-Stack • Final Hackathon",
    image: "/projects/sahulat.png",
    description:
      "Multi-role service booking platform for customers, providers, and admins with real-time Socket.IO notifications and wallet management.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
    github: `${MY_GITHUB}/Final-Hackathon-2026`,
    live: ["https:", "", "final-hackathon-2026-fqw9.vercel.app"].join("/"),
  },
  {
    title: "Resume Builder",
    tag: "Full-Stack • Next.js",
    image: "/projects/resume.png",
    description:
      "Interactive resume generator with customizable templates, cloud photo uploads via Vercel Blob, live preview, and instant PDF download.",
    tech: ["Next.js", "MongoDB", "Vercel Blob", "Tailwind CSS"],
    github: `${MY_GITHUB}/Resume-builder`,
    live: ["https:", "", "resume-builder-five-virid.vercel.app"].join("/"),
  },
  {
    title: "Invento — Smart Stock & Business System",
    tag: "Full-Stack • MERN",
    image: "/projects/invento.png",
    description:
      "Inventory and business management dashboard with role-based access, stock IN/OUT tracking, low-stock alerts, and CSV exports.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: `${MY_GITHUB}/NexBuild_Invento`,
    live: ["https:", "", "nex-build-invento.vercel.app", "login"].join("/"),
  },
  {
    title: "NOIRÉ — Library Management System",
    tag: "Full-Stack • Next.js",
    image: "/projects/noire.png",
    description:
      "Modern library system to organize books, track member directories, and manage issue/return workflows with MongoDB.",
    tech: ["Next.js", "JavaScript", "MongoDB", "Mongoose"],
    github: `${MY_GITHUB}/Library-management`,
    live: ["https:", "", "library-management-ten-gules.vercel.app"].join("/"),
  },
  {
    title: "Midnight Cravings",
    tag: "Frontend • React.js",
    image: "/projects/midnight.png",
    description:
      "Dark-themed restaurant web application featuring interactive menu browsing, item detail views, and a responsive shopping cart.",
    tech: ["React.js", "JavaScript", "HTML5", "CSS3"],
    github: `${MY_GITHUB}/React-Presentation`,
    live: ["https:", "", "react-presentation-d5ej.vercel.app"].join("/"),
  },
  {
    title: "SkillNest",
    tag: "Full-Stack • MERN",
    image: "/projects/skillnest.png",
    description:
      "Full-stack authentication and service management platform with secure registration, login workflows, and user dashboards.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: `${MY_GITHUB}/MongoDb-Assignment`,
    live: ["https:", "", "skillnest-frontend-lac.vercel.app"].join("/"),
  },
  {
    title: "QuickServe",
    tag: "Frontend • Hackathon",
    image: "/projects/quickserve.png",
    description:
      "Fast, component-based service web application built during a hackathon using React and Vite.",
    tech: ["React.js", "Vite", "JavaScript", "CSS3"],
    github: `${MY_GITHUB}/Mid-hackathon`,
    live: ["https:", "", "mid-hackathon-amber.vercel.app"].join("/"),
  },
];

const additionalProjects = [
  {
    title: "Ludo Game",
    image: "/projects/ludo.png",
    description:
      "Interactive browser Ludo game with dice rolling, safe zones, token capture logic, and animations.",
    tech: ["JavaScript", "HTML5", "CSS3", "Bootstrap"],
    github: `${MY_GITHUB}/Ludo-game`,
    live: ["https:", "", "atiqabano.github.io", "Ludo-game"].join("/"),
  },
  {
    title: "Daraz Clone",
    image: "/projects/daraz.png",
    description:
      "Responsive e-commerce storefront featuring product grids, mega deals banner, and clean navigation.",
    tech: ["HTML5", "CSS3"],
    github: `${MY_GITHUB}/Daraz-clone`,
    live: ["https:", "", "atiqabano.github.io", "Daraz-clone"].join("/"),
  },
  {
    title: "Saylani Campus Portal",
    image: "/projects/saylani.png",
    description:
      "Student and admin portal interface for managing campus reports, complaints, and events.",
    tech: ["HTML5", "CSS3"],
    github: `${MY_GITHUB}/Hackathon`,
    live: ["https:", "", "atiqabano.github.io", "Hackathon"].join("/"),
  },
  {
    title: "First Hackathon Task",
    image: "/projects/hackathon-task.png",
    description:
      "Foundational responsive web layout built during my early hackathon challenge using semantic HTML & CSS.",
    tech: ["HTML5", "CSS3"],
    github: `${MY_GITHUB}/Hackathon-Task`,
    live: ["https:", "", "atiqabano.github.io", "Hackathon-Task"].join("/"),
  },
];

const experience = [
  {
    role: "Web Development Intern",
    company: "NexBuild",
    period: "2026",
    detail:
      "Developed full-stack inventory management workflows (Invento) using React, Node.js, Express, and MongoDB.",
  },
  {
    role: "Small Business Owner",
    company: "Twist & Shine",
    period: "Entrepreneurial Experience",
    detail:
      "Managed end-to-end operations, customer relations, product handling, and digital presence for an independent small business.",
  },
];

const certifications = [
  {
    title: "Web Development Internship",
    issuer: "NexBuild",
    year: "2026",
  },
  {
    title: "Modern Web & App Development",
    issuer: "Saylani IT (SMIT)",
    year: "2026",
  },
  {
    title: "Hackathon Achievements (4x)",
    issuer: "AI FemHack-2026 & SMIT",
    year: "2026",
  },
  {
    title: "Git & GitHub Essentials",
    issuer: "Tech IT Community",
    year: "2026",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Academy",
    year: "2026",
  },
];

const education = [
  {
    degree: "Modern Web & App Development",
    school: "Saylani IT (SMIT)",
    year: "2025 – 2026",
    note: "Full-stack training covering MERN stack, Next.js, and deployment.",
  },
  {
    degree: "Intermediate (Pre-Medical)",
    school: "Board of Intermediate Education",
    year: "2020 – 2022",
    note: "Built strong analytical and structured problem-solving skills.",
  },
  {
    degree: "Matriculation (Science)",
    school: "Board of Secondary Education",
    year: "2018 – 2020",
    note: "Completed secondary school education with science subjects.",
  },
];


export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        const navbarOffset = href === "#skills" ? 88 : 40;
        const elementPosition = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: elementPosition - navbarOffset,
          behavior: "smooth",
        });
      }
    }, 100);
  };


  return (
    <main id="home" className="min-h-screen overflow-x-clip bg-[#171426] bg-dev-grid text-[#F8F3FC]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-[#D5B4F0]/10 bg-[#171426]/85 backdrop-blur-md">
        <nav className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6 md:px-10 lg:px-14">
          <a href="#home" className="font-mono text-[21px] font-bold text-[#F8F3FC] sm:text-[23px]">
            <span className="text-[#C58DEB]">&lt;</span>Atiqa<span className="text-[#C58DEB]">.dev /&gt;</span>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {navigation.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={index === 0 ? "font-semibold text-[#D8B5F2]" : "text-[#D0C7DA] hover:text-[#E6CFF7]"}
              >
                {item.label}
              </a>
            ))}
          </div>


          <div className="flex items-center gap-3">
            <a
              href={MY_LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full border border-[#D8B5F2]/30 bg-[#704B8C] px-5 py-2 text-[14px] font-semibold text-white hover:bg-[#895DA9] lg:inline-flex"
            >
              Let&apos;s Connect ↗
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-lg border border-[#C092E2]/30 bg-[#221D36] px-3 py-1.5 text-[#E8D5F5] lg:hidden"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="flex flex-col gap-2 border-t border-[#D5B4F0]/10 bg-[#1B172C] px-6 py-4 lg:hidden">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="py-1.5 text-[#D0C7DA] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}

      </header>
      {/* HERO SECTION */}
      <section className="relative flex min-h-[calc(100svh-72px)] items-center">
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-8 px-4 py-8 sm:px-6 md:grid-cols-[1.12fr_0.88fr] md:px-10 lg:gap-12 lg:px-14">
          {/* LEFT TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1"
          >
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C092E2]/30 bg-[#231E38] px-4 py-1.5 text-[12.5px] text-[#E8D5F5]">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              Available for Freelance &amp; Remote Roles
            </p>

            <p className="mb-2 text-[19px] font-medium text-[#D5B4F0] sm:text-[22px]">
              Hello, I&apos;m <span className="font-bold text-[#F8F3FC]">Atiqa Bano.</span>
            </p>

            <h1 className="text-[clamp(2.5rem,6vw,4.7rem)] font-extrabold leading-[1.06] tracking-tight text-[#F8F3FC]">
              Full Stack
              <span className="mt-1 block text-[#C58DEB]">Developer.</span>
            </h1>

            <p className="mt-4 max-w-[560px] text-[15.5px] leading-[1.75] text-[#CFC6D9] sm:text-[17px]">
              I build scalable full-stack web applications with responsive interfaces, secure REST APIs, and structured databases—turning ideas into practical digital solutions.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[#C092E2]/25 bg-[#221D36] px-3 py-1 font-mono text-[12px] text-[#DFC5F2]"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                onClick={(e) => handleNavClick(e, "#projects")}
                className="rounded-full bg-[#C092E2] px-7 py-3 text-[14px] font-bold text-[#1D1326] transition hover:-translate-y-0.5 hover:bg-[#D3B0EF]"
              >
                Explore My Work ↗
              </a>
              <a
                href="#contact"
                className="rounded-full border border-[#C092E2]/50 bg-[#C092E2]/10 px-7 py-3 text-[14px] font-semibold text-[#E8D5F5] hover:bg-[#C092E2]/20"
              >
                Get in Touch
              </a>
              <a
                href={MY_GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C092E2]/40 bg-[#221D36] text-[#D5B4F0] transition hover:-translate-y-0.5 hover:bg-[#C092E2] hover:text-[#1D1326]"
              >
                <FaGithub className="h-5 w-5" />
              </a>
              <a
                href={MY_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C092E2]/40 bg-[#221D36] text-[#D5B4F0] transition hover:-translate-y-0.5 hover:bg-[#C092E2] hover:text-[#1D1326]"
              >
                <FaLinkedinIn className="h-5 w-5" />
              </a>

            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative order-1 mx-auto flex h-[340px] w-full max-w-[440px] items-end justify-center sm:h-[420px] md:order-2 md:h-[calc(100svh-72px)] md:max-h-[750px] md:max-w-none md:justify-end"
          >
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[10%] left-2 z-20 rounded-xl border border-[#C092E2]/30 bg-[#1E1A30]/90 px-4 py-2.5 backdrop-blur-md sm:left-6"
            >
              <p className="text-[12px] font-bold text-[#F8F3FC]">MERN &amp; Next.js</p>
              <p className="font-mono text-[11px] text-[#C58DEB]">Full-Stack Web Developer</p>
            </motion.div>


            <div className="relative h-full w-full max-w-[540px]">
              <Image
                src="/atiqa-profile.png"
                alt="Atiqa Bano"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 540px"
                className="object-contain object-bottom"
              />
            </div>
          </motion.div>
        </div>
      </section>
      {/* ABOUT & SKILLS SECTION */}
      <section id="about" className="relative scroll-mt-20 border-t border-[#D5B4F0]/10 py-12 md:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-14">
          {/* Section Heading */}

          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-[28px] font-extrabold tracking-tight text-[#F8F3FC] sm:text-[34px]">
              About <span className="text-[#C58DEB]">Me</span>
            </h2>
            <p className="mt-2 text-[15.5px] text-[#B8A8C8] sm:text-[16.5px]">
              A quick look at what I build and how I work as a full-stack developer.
            </p>
          </motion.div>


          {/* About Grid */}
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="rounded-2xl border border-[#C092E2]/25 bg-[#1E1A30]/85 p-6 backdrop-blur-md sm:p-8"
            >
              <p className="text-[16px] leading-[1.8] text-[#D0C7DA]">
                I am a <span className="font-semibold text-[#D8B5F2]">Full Stack Web Developer</span> specializing in the MERN stack and Next.js. I build production-ready web applications with clean UI architecture, secure authentication, and scalable backend APIs.
              </p>
              <p className="mt-4 text-[16px] leading-[1.8] text-[#D0C7DA]">
                Whether developing multi-role service platforms, real-time dashboards, or custom business websites, I focus on writing clean, maintainable code that delivers fast performance and a seamless user experience.
              </p>
            </motion.div>

            {/* Quick Developer Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Specialization", value: "MERN & Next.js" },
                { label: "Architecture", value: "REST APIs & Auth" },
                { label: "Frontend", value: "Responsive UI" },
                { label: "Database", value: "MongoDB & CRUD" },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4, borderColor: "rgba(197, 141, 235, 0.6)" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex flex-col justify-center rounded-2xl border border-[#C092E2]/25 bg-[#1E1A30]/85 p-5 shadow-lg"
                >
                  <p className="font-mono text-[12px] text-[#C58DEB]">{stat.label}</p>
                  <p className="mt-1.5 text-[17px] font-bold text-[#F8F3FC] sm:text-[19px]">
                    {stat.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* SKILLS GRID */}
          <div id="skills" className="mt-12 scroll-mt-24">
            <motion.h3
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[24px] font-bold text-[#F8F3FC] sm:text-[28px]"
            >
              Technical <span className="text-[#C58DEB]">Skills &amp; Stack</span>
            </motion.h3>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {skillCategories.map((category, catIdx) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: catIdx * 0.12 }}
                  className="rounded-2xl border border-[#C092E2]/25 bg-[#1E1A30]/80 p-6 backdrop-blur-md"
                >
                  <h4 className="font-mono text-[15px] font-semibold text-[#D8B5F2]">
                    {category.title}
                  </h4>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {category.items.map((skill) => {
                      const IconComponent = skill.icon;
                      return (
                        <motion.div
                          key={skill.name}
                          whileHover={{ scale: 1.06, y: -3 }}
                          transition={{ type: "spring", stiffness: 350 }}
                          className="flex items-center gap-2 rounded-lg border border-[#C092E2]/25 bg-[#26203D] px-3.5 py-2 text-[13.5px] font-medium text-[#F8F3FC] shadow-sm hover:border-[#C58DEB] hover:bg-[#31294F]"
                        >
                          <IconComponent className="h-4 w-4 text-[#C58DEB]" />
                          <span>{skill.name}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>
            {/* Soft / Professional Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 rounded-2xl border border-[#C092E2]/25 bg-[#1E1A30]/80 p-6 backdrop-blur-md"
            >
              <h4 className="font-mono text-[15px] font-semibold text-[#D8B5F2]">
                Professional &amp; Soft Skills
              </h4>

              <div className="mt-4 flex flex-wrap gap-2.5">
                {softSkills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ type: "spring", stiffness: 350 }}
                    className="rounded-lg border border-[#C58DEB]/30 bg-[#26203D] px-4 py-2 text-[13.5px] font-medium text-[#F8F3FC] shadow-sm transition-colors hover:border-[#C58DEB] hover:bg-[#31294F]"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="relative scroll-mt-20 border-t border-[#D5B4F0]/10 py-12 md:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-14">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-[28px] font-extrabold tracking-tight text-[#F8F3FC] sm:text-[34px]">
              Featured <span className="text-[#C58DEB]">Projects</span>
            </h2>
            <p className="mt-2 max-w-2xl text-[15.5px] text-[#B8A8C8] sm:text-[16.5px]">
              Full-stack platforms and interactive web applications built with Next.js, React, Node.js, and MongoDB.
            </p>
          </motion.div>

          {/* Featured Projects Grid */}
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.1 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C092E2]/25 bg-[#1E1A30]/90 shadow-lg backdrop-blur-md transition-colors hover:border-[#C58DEB]/70"
              >
                <div>
                  <div className="relative aspect-video w-full overflow-hidden border-b border-[#D5B4F0]/10 bg-[#141122]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full border border-[#C58DEB]/40 bg-[#171426]/85 px-3 py-1 font-mono text-[11px] font-medium text-[#E8D5F5] backdrop-blur-md">
                      {project.tag}
                    </span>
                  </div>

                  <div className="p-6 pb-2">
                    <h3 className="text-[19px] font-bold text-[#F8F3FC] transition-colors group-hover:text-[#D8B5F2]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[#CFC6D9]">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-[#C092E2]/20 bg-[#251F3D] px-2.5 py-0.5 font-mono text-[11px] text-[#DFC5F2]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#C092E2] px-4 py-2.5 text-[13px] font-bold text-[#1D1326] transition hover:bg-[#D3B0EF]"
                    >
                      <span>Live Demo</span>
                      <span>↗</span>
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C092E2]/45 bg-[#251F3D] px-4 py-2.5 text-[13px] font-semibold text-[#F8F3FC] transition hover:border-[#D5B4F0] hover:bg-[#31294F]"
                    >
                      <FaGithub className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ADDITIONAL PROJECTS */}
          <div className="mt-16">
            <motion.h3
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[22px] font-bold text-[#F8F3FC] sm:text-[26px]"
            >
              More <span className="text-[#C58DEB]">Projects &amp; Foundations</span>
            </motion.h3>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {additionalProjects.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#C092E2]/20 bg-[#1E1A30]/80 shadow-md transition-colors hover:border-[#C58DEB]/60"
                >
                  <div>
                    <div className="relative aspect-video w-full overflow-hidden border-b border-[#D5B4F0]/10 bg-[#141122]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-4 pb-2">
                      <h4 className="text-[17px] font-bold text-[#F8F3FC]">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-[13px] leading-[1.6] text-[#CFC6D9]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded bg-[#26203D] px-2 py-0.5 font-mono text-[10.5px] text-[#D8B5F2]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center gap-2.5">
                      <a
                        href={item.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 rounded-lg bg-[#C092E2]/20 py-2 text-center text-[12.5px] font-semibold text-[#E8D5F5] transition hover:bg-[#C092E2] hover:text-[#1D1326]"
                      >
                        Live ↗
                      </a>
                      <a
                        href={item.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#C092E2]/30 px-3 py-2 text-[12.5px] font-medium text-[#D0C7DA] transition hover:border-[#C58DEB] hover:text-white"
                      >
                        <FaGithub className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION SECTION */}
      <section id="experience" className="relative scroll-mt-20 border-t border-[#D5B4F0]/10 py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-14">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Left: Work Experience */}
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[26px] font-extrabold tracking-tight text-[#F8F3FC] sm:text-[32px]"
              >
                Work <span className="text-[#C58DEB]">Experience</span>
              </motion.h2>

              <div className="mt-6 space-y-4 border-l-2 border-[#C58DEB]/30 pl-5">
                {experience.map((item, idx) => (
                  <motion.div
                    key={item.role}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="relative rounded-xl border border-[#C092E2]/25 bg-[#1E1A30]/85 p-5"
                  >
                    <span className="absolute -left-[27px] top-6 h-3 w-3 rounded-full bg-[#C58DEB]" />
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[17px] font-bold text-[#F8F3FC]">{item.role}</h3>
                      <span className="font-mono text-[12px] text-[#C58DEB]">{item.period}</span>
                    </div>
                    <p className="mt-0.5 text-[14px] font-medium text-[#D8B5F2]">{item.company}</p>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#CFC6D9]">{item.detail}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Academic Education */}
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[26px] font-extrabold tracking-tight text-[#F8F3FC] sm:text-[32px]"
              >
                Academic <span className="text-[#C58DEB]">Education</span>
              </motion.h2>

              <div className="mt-6 space-y-4 border-l-2 border-[#C58DEB]/30 pl-5">
                {education.map((edu, idx) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="relative rounded-xl border border-[#C092E2]/25 bg-[#1E1A30]/85 p-5"
                  >
                    <span className="absolute -left-[27px] top-6 h-3 w-3 rounded-full bg-[#C58DEB]" />
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[17px] font-bold text-[#F8F3FC]">{edu.degree}</h3>
                      <span className="font-mono text-[12px] text-[#C58DEB]">{edu.year}</span>
                    </div>
                    <p className="mt-0.5 text-[14px] font-medium text-[#D8B5F2]">{edu.school}</p>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#CFC6D9]">{edu.note}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS SECTION */}
      <section id="certifications" className="relative scroll-mt-20 border-t border-[#D5B4F0]/10 py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-[26px] font-extrabold tracking-tight text-[#F8F3FC] sm:text-[32px]">
              Licenses &amp; <span className="text-[#C58DEB]">Certifications</span>
            </h2>
            <p className="mt-2 text-[15px] text-[#B8A8C8]">
              Verified technical courses, hackathons, and professional certifications.
            </p>
          </motion.div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="flex flex-col justify-between rounded-xl border border-[#C092E2]/25 bg-[#1E1A30]/85 p-5 transition-colors hover:border-[#C58DEB]/65"
              >
                <div>
                  <span className="inline-block rounded bg-[#282240] px-2.5 py-0.5 font-mono text-[11px] text-[#D8B5F2]">
                    {cert.year}
                  </span>
                  <h3 className="mt-3 text-[17px] font-bold text-[#F8F3FC]">{cert.title}</h3>
                </div>
                <p className="mt-3 font-mono text-[13px] text-[#C58DEB]">{cert.issuer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT & FOOTER SECTION */}
      • <section id="contact" className="relative scroll-mt-20 border-t border-[#D5B4F0]/10 py-12 md:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-[#C092E2]/30 bg-gradient-to-br from-[#231D3A] via-[#1B172C] to-[#171426] p-8 text-center shadow-xl sm:p-12"
          >
            <h2 className="text-[28px] font-extrabold tracking-tight text-[#F8F3FC] sm:text-[38px]">
              Let&apos;s Build Something <span className="text-[#C58DEB]">Together.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15.5px] leading-relaxed text-[#CFC6D9] sm:text-[17px]">
              Open for freelance web projects, full-stack collaborations, and remote developer opportunities.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:atiqabano39@gmail.com"
                className="rounded-full bg-[#C092E2] px-7 py-3.5 text-[14px] font-bold text-[#1D1326] transition hover:-translate-y-0.5 hover:bg-[#D3B0EF]"
              >
                atiqabano39@gmail.com ↗
              </a>
              <a
                href={MY_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#C092E2]/50 bg-[#251F3D] px-7 py-3.5 text-[14px] font-semibold text-[#F8F3FC] transition hover:border-[#D5B4F0] hover:bg-[#31294F]"
              >
                <FaLinkedinIn className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={MY_GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#C092E2]/50 bg-[#251F3D] px-7 py-3.5 text-[14px] font-semibold text-[#F8F3FC] transition hover:border-[#D5B4F0] hover:bg-[#31294F]"
              >
                <FaGithub className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          {/* Footer */}
          <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#D5B4F0]/10 pt-6 text-[13.5px] text-[#A89BB5] sm:flex-row">
            <p className="font-mono">
              &lt;Atiqa.dev /&gt; — Built with Next.js &amp; Tailwind CSS
            </p>
            <p>© 2026 Atiqa Bano. All rights reserved.</p>
          </footer>
        </div>
      </section>


    </main>
  );
}
