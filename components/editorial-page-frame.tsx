import { EditorialFooter } from "@/components/editorial-footer"
import { EditorialNav } from "@/components/editorial-nav"
import type { ReactNode } from "react"

type PageFrameProps = { eyebrow: string; title: string; description: string; children: ReactNode }

export function EditorialPageFrame({ eyebrow, title, description, children }: PageFrameProps) {
  return (
    <div className="editorial-page">
      <div className="editorial-water" aria-hidden="true" />
      <EditorialNav />
      <main id="top" className="page-content" aria-labelledby="page-title">
        <header className="page-heading">
          <p className="page-eyebrow">{eyebrow}</p>
          <h1 id="page-title">{title}</h1>
          <p className="page-intro">{description}</p>
        </header>
        <div className="page-body">{children}</div>
      </main>
      <EditorialFooter />
    </div>
  )
}
