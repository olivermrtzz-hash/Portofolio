import type { Metadata } from "next"
import EditorialAboutPage from "@/components/editorial-about-page"

export const metadata: Metadata = {
  title: "About Me | Oliver Martinez",
  description: "Profil Oliver Martinez, mahasiswa Bina Nusantara University di Jakarta.",
}

export default function AboutPage() {
  return <EditorialAboutPage />
}
