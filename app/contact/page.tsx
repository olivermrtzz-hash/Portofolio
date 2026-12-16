import type { Metadata } from "next"
import EditorialContactPage from "@/components/editorial-contact-page"

export const metadata: Metadata = {
  title: "Contact | Oliver Martinez",
  description: "Hubungi Oliver Martinez melalui email dan media sosial.",
}

export default function ContactPage() {
  return <EditorialContactPage />
}
