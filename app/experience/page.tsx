import type { Metadata } from "next"
import EditorialExperiencePage from "@/components/editorial-experience-page"

export const metadata: Metadata = {
  title: "Pengalaman | Oliver Martinez",
  description: "Proyek, riset, dan pengalaman kerja Oliver Martinez.",
}

export default function Page() {
  return <EditorialExperiencePage />
}
