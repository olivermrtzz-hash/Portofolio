import type { ReactNode } from "react"
import { OceanWave } from "@/components/ocean-wave"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"

type PageFrameProps = {
  eyebrow: string
  title: string
  description: string
  children: ReactNode
}

export function PageFrame({ eyebrow, title, description, children }: PageFrameProps) {
  return (
    <main id="top" className="editorial-page">
      <div className="editorial-water" aria-hidden="true" />
      <SiteNav />
      <div className="page-content">
        <header className="page-heading">
          <p className="page-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="page-intro">{description}</p>
        </header>
        <div className="page-body">{children}</div>
      </div>
      <SiteFooter />
      <OceanWave />
    </main>
  )
}
