"use client"

import { useState, useEffect } from "react"
import { playP3RHover, playP3RSelect } from "@/lib/p3r-audio"

const navLinks = [
  { href: "/about", label: "Status", code: "01" },
  { href: "/skills", label: "Skills", code: "02" },
  { href: "/experience", label: "Pengalaman", code: "03" },
  { href: "/contact", label: "Kontak", code: "04" },
]

export function SiteNav() {
  const [time, setTime] = useState("")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()

      setTime(
        now.toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      )
    }

    updateTime()

    const interval = setInterval(updateTime, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <header className="fixed left-0 right-0 top-0 z-50 w-full px-2 py-2 md:left-auto md:right-0 md:w-[63.3%] md:px-4 md:py-3.5">
      <div className="ml-auto flex w-full items-center justify-between gap-1 border border-[#00e5ff]/35 bg-[#030816]/85 px-2 py-2 shadow-[0_0_18px_rgba(0,229,255,0.12)] backdrop-blur-xl md:w-[92%] md:rounded-full md:px-5">
        <a
          href="#top"
          onMouseEnter={() => playP3RHover()}
          onClick={() => playP3RSelect()}
          className="inline-flex min-h-11 shrink-0 items-center text-[11px] font-bold tracking-wide text-white transition-colors duration-200 hover:text-[#00e5ff] max-[380px]:text-[9px] sm:text-[13px]"
        >
          Oliver Martinez
        </a>

        <div className="hidden text-[11px] font-medium tracking-[0.08em] text-white/65 lg:block">
          {time}
        </div>

        <nav aria-label="Navigasi utama" className="flex items-center gap-0 sm:gap-1">
          {navLinks.map((link) => (
            <a
              key={link.code}
              href={link.href}
              onMouseEnter={() => playP3RHover()}
              onClick={() => playP3RSelect()}
              className="group relative flex min-h-11 min-w-11 items-center justify-center gap-1 px-1.5 text-[8px] font-bold uppercase tracking-wide text-white/75 transition-colors duration-200 hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e5ff] max-[380px]:gap-0 max-[380px]:px-0.5 sm:gap-1.5 sm:px-2.5 sm:text-[10px] md:rounded-full"
            >
              <span className="text-[7px] font-bold text-[#00e5ff] transition-colors duration-200 group-hover:text-black max-[380px]:hidden sm:text-[8px]">
                #{link.code}
              </span>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}