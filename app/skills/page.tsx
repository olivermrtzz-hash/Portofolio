import type { Metadata } from "next"
import EditorialSkillsPage from "@/components/editorial-skills-page"

export const metadata: Metadata = {
  title: "Skills | Oliver Martinez",
  description: "Keahlian Oliver Martinez dalam pemrograman, web, mobile, quality assurance, dan riset pengguna.",
}

export default function Page() {
  return <EditorialSkillsPage />
}
