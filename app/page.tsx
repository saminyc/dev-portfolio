import { ArrowUpRight, Code2, MapPin, Terminal } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { experiences, profile, projects } from "@/data/portfolio";

const projectColors = [
  "from-fuchsia-600 via-pink-500 to-orange-400",
  "from-violet-700 via-fuchsia-500 to-rose-400",
  "from-cyan-500 via-blue-500 to-violet-600",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#140d2b] text-[#fff3de] selection:bg-[#ffda53] selection:text-[#25134d]">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[38rem] bg-[radial-gradient(ellipse_at_top,#ff6595_0%,#a83c97_28%,#352367_56%,transparent_74%)]" />
      <div className="pointer-events-none absolute left-[7%] top-[30rem] text-[18rem] leading-none text-[#ffb238]/[0.08] sm:text-[30rem]">✦</div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <nav className="flex items-center justify-between border-b border-[#ffd5cf]/30 py-5 font-mono text-xs uppercase tracking-[0.18em]">
          <a className="font-black tracking-[0.08em]" href="#home">SY<span className="text-[#ffbd45]">{"//"}</span>DEV</a>
          <div className="hidden gap-7 text-[#ffe8c3]/80 sm:flex"><a className="hover:text-[#ffbd45]" href="#experience">Career</a><a className="hover:text-[#ffbd45]" href="#projects">Projects</a><a className="hover:text-[#ffbd45]" href={`mailto:${profile.email}`}>Contact</a></div>
          <a className="rounded-full border border-[#ffcf55]/70 px-3 py-2 text-[#ffdc80] transition hover:bg-[#ffcf55] hover:text-[#25134d]" href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
        </nav>

        <section className="relative grid min-h-[690px] items-end gap-10 py-20 md:grid-cols-[1fr_17rem] md:py-28" id="home">
          <div>
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.26em] text-[#ffdb82]">Queens, New York · Full stack mode</p>
            <h1 className="max-w-5xl font-serif text-6xl font-black italic leading-[0.82] tracking-[-0.075em] text-[#fff1d7] sm:text-8xl lg:text-9xl">
              Samin Yasar<br />
              <span className="text-[#ffcb52]">Chowdhury.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-[#f8d7d1] sm:text-xl">Full-stack software engineer from Queens, NY. {profile.bio}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a className="inline-flex items-center gap-2 bg-[#ffcc50] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#291249] shadow-[6px_6px_0_#ed4d8e] transition hover:-translate-y-1 hover:shadow-[9px_9px_0_#ed4d8e]" href="#projects">View the builds <ArrowUpRight size={16} /></a>
              <a className="inline-flex items-center gap-2 border border-[#ffe0b1]/50 bg-[#2b164e]/30 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#fff0d6] backdrop-blur-sm transition hover:border-[#ffcc50]" href={`mailto:${profile.email}`}>Let&apos;s talk <ArrowUpRight size={16} /></a>
            </div>
          </div>

          <aside className="relative overflow-hidden border border-[#ffd5cf]/35 bg-[#241441]/75 p-5 shadow-[10px_10px_0_rgba(255,90,151,0.35)] backdrop-blur-md">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#ffca4d] via-[#ff668d] to-[#a75cff]" />
            <Terminal className="mb-7 text-[#ffcc50]" size={24} />
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f6a9b5]">Player profile</p>
            <dl className="mt-7 space-y-4 font-mono text-[11px]"><div><dt className="text-[#f6a9b5]">CLASS</dt><dd className="mt-1 text-[#fff0d6]">{profile.role}</dd></div><div><dt className="text-[#f6a9b5]">LOCATION</dt><dd className="mt-1 flex items-center gap-1 text-[#fff0d6]"><MapPin size={12} />{profile.location}</dd></div><div><dt className="text-[#f6a9b5]">STATUS</dt><dd className="mt-1 text-[#a7f1a8]">{profile.availableForWork ? "AVAILABLE_FOR_MISSIONS" : "IN_DEEP_WORK"}</dd></div></dl>
          </aside>
        </section>

        <section className="border-t border-[#ffd5cf]/25 py-20" id="experience">
          <div className="mb-10 flex items-end justify-between"><div><p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#ffcc50]">01 — Career campaign</p><h2 className="mt-2 font-serif text-5xl font-black italic tracking-[-0.06em]">Experience</h2></div><span className="font-mono text-sm text-[#f6a9b5]">XP +{experiences.length * 1000}</span></div>
          <div className="space-y-5">
            {experiences.map((experience, index) => (
              <article className="group grid gap-5 border-l-2 border-[#ff6595] bg-[#21123c]/70 p-5 transition hover:translate-x-2 hover:border-[#ffcc50] hover:bg-[#2b174d] sm:grid-cols-[4rem_1fr_auto] sm:p-7" key={experience.id}>
                <span className="font-serif text-4xl font-black italic text-[#ffcc50]">0{index + 1}</span>
                <div><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#f6a9b5]">{experience.company}</p><h3 className="mt-2 text-2xl font-bold">{experience.role}</h3><ul className="mt-4 space-y-2 text-sm leading-6 text-[#ebcbd0]">{experience.description.map((item) => <li className="flex gap-2" key={item}><span className="mt-2 size-1.5 shrink-0 rotate-45 bg-[#ffcc50]" />{item}</li>)}</ul></div>
                <div className="flex flex-row flex-wrap content-start gap-2 sm:max-w-40 sm:flex-col sm:items-end"><span className="font-mono text-[10px] text-[#ffdb82]">{experience.startDate} — {experience.endDate}</span>{experience.technologies.map((technology) => <span className="border border-[#ffd5cf]/20 px-2 py-1 font-mono text-[9px] text-[#f8d7d1]" key={technology}>{technology}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-[#ffd5cf]/25 py-20" id="projects">
          <div className="mb-10 flex items-end justify-between"><div><p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#ffcc50]">02 — Featured missions</p><h2 className="mt-2 font-serif text-5xl font-black italic tracking-[-0.06em]">Projects</h2></div><Code2 className="text-[#ffcc50]" size={30} /></div>
          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map((project, index) => (
              <article className="group relative min-h-[27rem] overflow-hidden bg-[#271546] p-6 shadow-[7px_7px_0_rgba(255,101,149,0.35)] transition hover:-translate-y-2 hover:shadow-[11px_11px_0_rgba(255,204,80,0.75)]" key={project.id}>
                <div className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-br ${projectColors[index % projectColors.length]} opacity-90`} />
                <div className="absolute right-5 top-5 grid size-11 place-items-center rounded-full border border-white/40 bg-[#251148]/40 font-serif text-xl font-black italic backdrop-blur-sm">0{index + 1}</div>
                <div className="relative mt-20"><span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#ffdb82]">{project.status}</span><h3 className="mt-3 text-3xl font-black leading-none tracking-[-0.045em]">{project.title}</h3><p className="mt-4 text-sm leading-6 text-[#ebcbd0]">{project.description}</p></div>
                <div className="absolute inset-x-6 bottom-6"><div className="mb-5 flex flex-wrap gap-2">{project.technologies.map((technology) => <span className="font-mono text-[9px] text-[#f6a9b5]" key={technology}>#{technology.replaceAll(" ", "_")}</span>)}</div><a className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#ffcc50] hover:text-[#fff0d6]" href={project.githubUrl ?? profile.githubUrl} target="_blank" rel="noreferrer">Open source <ArrowUpRight size={15} /></a></div>
              </article>
            ))}
          </div>
        </section>

        <footer className="flex flex-col gap-5 border-t border-[#ffd5cf]/25 py-9 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f6a9b5] sm:flex-row sm:items-center sm:justify-between"><p>© 2026 {profile.name} · Engineered in New York</p><div className="flex gap-4"><a className="hover:text-[#ffcc50]" href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub size={19} /></a><a className="hover:text-[#ffcc50]" href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn size={19} /></a></div></footer>
      </div>
    </main>
  );
}
