import { EditorialNav } from "@/components/editorial-nav"
import { EditorialHome } from "@/components/editorial-home"
import { EditorialFooter } from "@/components/editorial-footer"

export default function Page() {
  return (
    <main className="home-page">
      <EditorialNav />
      <EditorialHome />
      <EditorialFooter />
    </main>
  )
}