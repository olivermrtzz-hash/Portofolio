"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Bebas_Neue } from "next/font/google";
import { playP3RHover, playP3RSelect } from "@/lib/p3r-audio";

const bebas = Bebas_Neue({ subsets: ["latin"], weight: "400" });
const bb = bebas.className;

const profile = {
  firstName: "OLIVER",
  lastName: "MARTINEZ",
  role: "Mahasiswa",
  university: "Bina Nusantara University",
  location: "Jakarta, Indonesia",
  focus: "Mobile & Web Development",
  image: "/mukagwe2.jpeg",
  descriptions: [
    "Aku adalah mahasiswa yang suka bikin aplikasi, mulai dari mobile, frontend, backend. Aku senang belajar hal baru dan ngerjain proyek bareng teman. Selain ngoding, aku juga punya pengalaman di riset, QA, public speaking, dan customer service. Harapan ku untuk bisa bekerja bersama perusahaan demi mendapat pengalaman baru",
  ],
};

const skills = ["Flutter", "NestJS", "Node.js", "Express", "MySQL", "QA Testing", "UX Research", "Public Speaking"];


const infoRows = [
  ["Status", profile.role],
  ["University", profile.university],
  ["Location", profile.location],
  ["Focus", profile.focus],
];


const W_TOP1 = "M0,60 C150,100 350,20 600,60 C850,100 1050,20 1200,60 C1350,100 1550,20 1800,60 C2050,100 2250,20 2400,60 L2400,0 L0,0 Z";
const W_TOP2 = "M0,50 C200,10 400,90 600,50 C800,10 1000,90 1200,50 C1400,10 1600,90 1800,50 C2000,10 2200,90 2400,50 L2400,0 L0,0 Z";

const v = (s: Record<string, string | number>) => s as CSSProperties;
const rv = (d: number, o: Record<string, string | number> = {}) => v({ "--d": `${d}s`, ...o });

function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}


function Wave({ d, h, fill, className }: { d: string; h: number; fill: string; className: string }) {
  return (
    <svg aria-hidden="true" viewBox={`0 0 2400 ${h}`} preserveAspectRatio="none" className={className}>
      <path d={d} fill={fill} />
    </svg>
  );
}


export default function AboutSection() {
  const { ref, inView } = useInView<HTMLElement>();
  const tilt = useRef<HTMLDivElement | null>(null);
  const show = inView;

  const tiltTo = (x: number, y: number) => {
    if (tilt.current) tilt.current.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };

  return (
    <section
      ref={ref}
      id="about"
      className={`ab-sec relative min-h-screen overflow-hidden bg-[#030816] text-[#e0f2fe] selection:bg-[#00e5ff] selection:text-[#030816] ${show ? "ab-in" : ""}`}
    >
      <style>{`

        /* Reveal serbaguna (atur lewat --x --y --sx --sy --b --d) */
        @keyframes abIn {
          from {
            opacity: 0;
            filter: blur(var(--b, 10px));
            transform: translate(var(--x, 0), var(--y, 40px)) scale(var(--sx, 1), var(--sy, 1));
          }
        }
        @keyframes abClip { from { clip-path: inset(0 100% 0 0); } }


        .ab-r { opacity: 0; }
        .ab-in .ab-r {
          opacity: 1;
          animation: abIn 0.9s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0s) backwards;
        }
        .ab-photo { clip-path: inset(0 100% 0 0); }
        .ab-in .ab-photo {
          clip-path: inset(-60px);
          animation: abClip 1.2s cubic-bezier(0.76, 0, 0.24, 1) 0.2s backwards;
        }



        @media (prefers-reduced-motion: reduce) {
          .ab-sec * { animation: none !important; }
        }
      `}</style>


      <div
        className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/laut_gerak.gif')" }}
      />
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#04204f]/50 via-[#030816]/65 to-[#02060f]/85" />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-20 overflow-hidden sm:h-28">
        <Wave d={W_TOP1} h={120} fill="#06265d" className="absolute left-0 top-0 h-full w-[200%] opacity-40" />
        <Wave d={W_TOP2} h={120} fill="#030816" className="absolute left-0 top-0 h-[80%] w-[200%] opacity-80" />
      </div>

      <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55)_100%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-12 lg:pt-36">
        <div className="relative mx-auto w-full max-w-[420px]" style={{ perspective: "1200px" }}>

          <div>
            <div
              ref={tilt}
              onMouseEnter={() => playP3RHover()}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                tiltTo((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
              }}
              onMouseLeave={() => tiltTo(0, 0)}
              className="relative transition-transform duration-300 ease-out"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="ab-r absolute -bottom-4 -right-4 h-full w-full border border-cyan-300/50" />

              <div className="ab-photo relative aspect-[3/4] w-full overflow-hidden border border-white/30 bg-[#041d4c]/70 shadow-[0_0_50px_rgba(103,232,249,0.2)]">
                <Image
                  src={profile.image}
                  alt={`${profile.firstName} ${profile.lastName}`}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 80vw, 420px"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030816]/80 via-transparent to-cyan-300/10" />
                <span className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-cyan-300" />
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div
            className={`${bb} pointer-events-none absolute -top-10 right-0 select-none text-[clamp(7rem,16vw,14rem)] leading-none text-transparent opacity-[0.07] [-webkit-text-stroke:1px_white]`}
          >
            01
          </div>

          <h1
            className={`${bb} relative text-[clamp(3.5rem,9vw,7.5rem)] uppercase leading-[0.85] tracking-[-0.02] text-white [text-shadow:0_5px_24px_rgba(0,0,0,0.4)] [-webkit-text-stroke:1px_black]`}
          >
            <span className="block overflow-hidden">
              <span className="ab-r block" style={rv(0.2, { "--y": "110%", "--b": "0px" })}>
                {profile.firstName}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="ab-r block text-cyan-200 [text-shadow:0_0_30px_rgba(103,232,249,0.45)]"
                style={rv(0.35, { "--y": "110%", "--b": "0px" })}
              >
                {profile.lastName}
              </span>
            </span>
          </h1>

          <div className="ab-r mt-3 w-40 origin-left" style={rv(0.7, { "--sx": 0, "--y": 0, "--b": "0px" })}>
            <div className="h-[5px] w-full -skew-x-12 bg-[#ff304f]/90 shadow-[0_0_14px_rgba(255,48,79,0.6)]" />
          </div>

          <p className={`${bb} ab-r mt-6 text-2xl tracking-[0.2em] text-white/85`} style={rv(0.6)}>
            {profile.role} <span className="text-cyan-200">/</span> {profile.university}
          </p>

          <div className="ab-r mt-5 flex max-w-xl items-start gap-3" style={rv(0.75)}>
            <span className="mt-1 h-full min-h-[3rem] w-1 shrink-0 bg-[#ff304f] shadow-[0_0_12px_rgba(255,48,79,0.7)]" />
            <div className="space-y-3 text-sm leading-6 text-white/80 sm:text-base">
              {profile.descriptions.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
          </div>

          <div className="mt-8 max-w-xl border-t border-white/15">
            {infoRows.map(([label, value], i) => (
              <div
                key={label}
                style={rv(0.9 + i * 0.1, { "--x": "50px", "--y": 0, "--b": "0px" })}
                onMouseEnter={() => playP3RHover()}
                className="ab-r group flex items-center justify-between gap-4 border-b border-white/15 py-3 transition-all duration-300 hover:border-cyan-200/60 hover:bg-white/[0.03] hover:pl-2"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-200/70">{label}</span>
                <span className="text-right text-sm text-white/85 transition group-hover:text-white">{value}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex max-w-xl flex-wrap gap-2">
            {skills.map((s, i) => (
              <span key={s} className="ab-r" style={rv(1.3 + i * 0.07, { "--y": "16px", "--sx": 0.9, "--sy": 0.9, "--b": "0px" })}>
                <span
                  onMouseEnter={() => playP3RHover()}
                  className="block cursor-default border border-cyan-200/30 bg-[#041d4c] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-100 transition duration-300 hover:border-cyan-200 hover:bg-cyan-200 hover:text-[#030816]"
                >
                  {s}
                </span>
              </span>
            ))}
          </div>


          <div className="ab-r mt-9 flex flex-wrap items-center gap-4" style={rv(2)}>
            <Link
              href="/experience"
              onMouseEnter={() => playP3RHover()}
              onClick={() => playP3RSelect()}
              className="group relative inline-flex min-h-11 items-center overflow-hidden border border-cyan-200 bg-cyan-200 px-6 py-3 font-mono text-[11px] uppercase tracking-widest text-[#030816] transition hover:text-cyan-100"
            >
              <span className="absolute inset-0 -translate-x-full bg-[#030816] transition-transform duration-300 group-hover:translate-x-0" />
              <span className="relative">View Experience →</span>
            </Link>

            <Link
              href="/"
              onMouseEnter={() => playP3RHover()}
              onClick={() => playP3RSelect()}
              className="group relative inline-flex min-h-11 items-center overflow-hidden border border-white/30 px-6 py-3 font-mono text-[11px] uppercase tracking-widest text-white/80 transition hover:border-cyan-200 hover:text-[#030816]"
            >
              <span className="absolute inset-0 -translate-x-full bg-cyan-200 transition-transform duration-300 group-hover:translate-x-0" />
              <span className="relative">← Main Menu</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}