"use client";

import { ArrowUpRight, ExternalLink, Folder, MapPin, MoveDownRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { experiences, profile, projects } from "@/data/portfolio";

const projectColors = ["bg-[#d7e2ce]", "bg-[#f1d8c8]", "bg-[#d7ddeb]"];

export default function Home() {
  const shouldReduceMotion = useReducedMotion();
  const technologyStack = Array.from(new Set([...experiences.flatMap((experience) => experience.technologies), ...projects.flatMap((project) => project.technologies)]));
  const reveal = (delay = 0) => shouldReduceMotion ? {} : {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.6, ease: "easeOut" as const, delay },
  };
  const heroReveal = (delay = 0) => shouldReduceMotion ? {} : {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, ease: "easeOut" as const, delay },
  };

  return (
    <main className="aesthetic-page min-h-screen overflow-hidden bg-[#f8f4ed] text-[#26332d] selection:bg-[#b8cf9e] selection:text-[#26332d]">
      <div className="aesthetic-orb aesthetic-orb-one" aria-hidden="true" />
      <div className="aesthetic-orb aesthetic-orb-two" aria-hidden="true" />
      <div className="aesthetic-grain" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <nav className="flex items-center justify-between border-b border-[#26332d]/15 py-5 text-[11px] font-semibold uppercase tracking-[0.18em]">
          <a className="rounded-sm font-serif text-base normal-case tracking-tight text-[#26332d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6d8560]" href="#home">samin<span className="text-[#6d8560]">.</span></a>
          <div className="hidden items-center gap-7 text-[#526057] sm:flex"><a className="aesthetic-nav-link" href="#experience">Experience</a><a className="aesthetic-nav-link" href="#projects">Selected work</a><a className="aesthetic-nav-link" href={`mailto:${profile.email}`}>Contact</a></div>
          <motion.a whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }} className="aesthetic-pill" href={`mailto:${profile.email}`}>Let&apos;s talk <ArrowUpRight size={14} /></motion.a>
        </nav>

        <section className="grid min-h-[43rem] items-center gap-12 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:py-28" id="home">
          <div>
            <motion.p {...heroReveal(0)} className="mb-6 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6d8560]"><Sparkles size={14} /> Based in {profile.location}</motion.p>
            <motion.h1 {...heroReveal(0.08)} className="max-w-3xl font-serif text-5xl leading-[0.95] tracking-[-0.055em] text-[#26332d] sm:text-6xl">Samin Yasar<br />Chowdhury<span className="text-[#6d8560]">.</span></motion.h1>
            <motion.p {...heroReveal(0.16)} className="mt-7 max-w-md text-lg leading-8 text-[#526057]">{profile.role}. {profile.bio}</motion.p>
            <motion.div {...heroReveal(0.24)} className="mt-10 flex flex-wrap items-center gap-4"><motion.a whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }} className="aesthetic-button" href="#projects">Explore my work <MoveDownRight size={17} /></motion.a><a className="aesthetic-text-link" href={profile.resumeUrl}>View résumé <ArrowUpRight size={15} /></a></motion.div>
            <motion.div {...heroReveal(0.32)} className="mt-10 flex gap-3"><a className="aesthetic-social" href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="Visit Samin Yasar Chowdhury's GitHub profile"><FaGithub size={18} /></a><a className="aesthetic-social" href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="Visit Samin Yasar Chowdhury's LinkedIn profile"><FaLinkedinIn size={18} /></a></motion.div>
          </div>
          <motion.aside {...heroReveal(0.16)} className="relative mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] bg-[#26332d] p-7 text-[#f8f4ed] shadow-[18px_20px_0_#d7e2ce] sm:p-9">
            <div className="absolute -right-12 -top-12 size-40 rounded-full border border-[#b8cf9e]/30" /><div className="absolute bottom-7 right-7 size-3 rounded-full bg-[#d7e2ce]" />
            <p className="relative text-[10px] uppercase tracking-[0.22em] text-[#b8cf9e]">From the studio</p>
            <p className="relative mt-5 max-w-xs font-serif text-4xl leading-[0.93] tracking-[-0.05em]">Good products begin with a clear point of view.</p>
            <div className="relative mt-9 grid grid-cols-2 gap-3"><div className="rounded-2xl bg-[#d7e2ce] p-4 text-[#26332d]"><p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#526057]">Focus</p><p className="mt-5 font-serif text-2xl leading-none">Useful<br />details</p></div><div className="overflow-hidden rounded-2xl border border-white/15 p-4"><p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#b8cf9e]">Building with</p><div className="aesthetic-tech-marquee mt-5" aria-label="Technologies I use"><div className="aesthetic-tech-track">{[...technologyStack, ...technologyStack].map((technology, index) => <span className="aesthetic-tech-chip" key={`${technology}-${index}`}>{technology}</span>)}</div></div></div></div>
            <div className="relative mt-7 border-t border-white/15 pt-5 text-sm text-[#d9e0d4]"><p className="flex items-center gap-2"><MapPin size={15} /> {profile.location}</p><p className="mt-3 text-xs uppercase tracking-[0.16em] text-[#b8cf9e]">{profile.availableForWork ? "Open to new opportunities" : "Focused on current work"}</p></div>
          </motion.aside>
        </section>

        <section className="aesthetic-section" id="experience">
          <motion.div {...reveal()} className="mb-12 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end"><div><p className="aesthetic-kicker">01 / Experience</p><h2 className="aesthetic-heading">A considered approach to building.</h2></div><p className="max-w-xs text-sm leading-6 text-[#637168]">A few places where I&apos;ve helped turn ideas into dependable software.</p></motion.div>
          <div className="divide-y divide-[#26332d]/15 border-y border-[#26332d]/15">{experiences.map((experience, index) => <motion.article {...reveal(index * 0.08)} className="group grid gap-5 py-7 transition sm:grid-cols-[3rem_1fr_auto] sm:py-9" key={experience.id}><div className="contents"><p className="font-serif text-2xl italic text-[#87a378]">0{index + 1}</p><div><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6d8560]">{experience.company}</p><h3 className="mt-2 text-2xl font-medium tracking-[-0.035em]">{experience.role}</h3><ul className="mt-4 max-w-2xl space-y-2 text-sm leading-6 text-[#526057]">{experience.description.map((item) => <li className="flex gap-3" key={item}><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#87a378]" />{item}</li>)}</ul></div><div className="flex flex-wrap content-start gap-2 sm:max-w-40 sm:justify-end"><span className="w-full text-left text-[11px] font-medium text-[#526057] sm:text-right">{experience.startDate} — {experience.endDate}</span>{experience.technologies.map((technology) => <span className="rounded-full bg-[#e7ebe2] px-2.5 py-1 text-[10px] text-[#526057]" key={technology}>{technology}</span>)}</div></div></motion.article>)}</div>
        </section>

        <section className="aesthetic-section" id="projects">
          <motion.div {...reveal()} className="mb-12 flex items-end justify-between gap-5"><div><p className="aesthetic-kicker">02 / Selected work</p><h2 className="aesthetic-heading">Work with a point of view.</h2></div><p className="hidden max-w-xs text-right text-sm leading-6 text-[#637168] sm:block">A selection of tools designed around clarity, speed, and real use.</p></motion.div>
          <div className="grid gap-5 lg:grid-cols-3">{projects.map((project, index) => <motion.article {...reveal(index * 0.1)} whileHover={shouldReduceMotion ? undefined : { y: -6 }} className="group flex min-h-[28rem] flex-col rounded-[1.75rem] border border-[#26332d]/10 bg-[#fffdf9] p-6 shadow-[0_12px_30px_rgb(38_51_45/0.06)] transition-shadow hover:shadow-[0_20px_40px_rgb(38_51_45/0.12)]" key={project.id}><div className="flex h-full flex-1 flex-col"><div className={`flex items-center justify-between rounded-2xl p-4 ${projectColors[index % projectColors.length]}`}><Folder size={25} strokeWidth={1.5} aria-hidden="true" /><div className="flex gap-1">{project.githubUrl && <a className="aesthetic-icon-button" href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} source code on GitHub`}><FaGithub size={18} /></a>}{project.projectUrl && <a className="aesthetic-icon-button" href={project.projectUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live demo`}><ExternalLink size={18} /></a>}</div></div><div className="mt-8"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6d8560]">{project.status}</p><h3 className="mt-3 text-3xl font-medium leading-none tracking-[-0.05em]">{project.title}</h3><p className="mt-4 text-sm leading-6 text-[#526057]">{project.description}</p></div><div className="mt-auto flex flex-wrap gap-2 pt-8">{project.technologies.map((technology) => <span className="rounded-full bg-[#eef1ea] px-2.5 py-1 text-[10px] text-[#526057]" key={technology}>{technology}</span>)}</div></div></motion.article>)}</div>
        </section>

        <motion.footer {...reveal()} className="flex flex-col gap-6 border-t border-[#26332d]/15 py-10 text-[11px] font-medium uppercase tracking-[0.14em] text-[#637168] sm:flex-row sm:items-center sm:justify-between"><p>© 2026 {profile.name}</p><a className="aesthetic-text-link text-xs" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={14} /></a></motion.footer>
      </div>
    </main>
  );
}
