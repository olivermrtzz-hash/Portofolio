import { Briefcase, GraduationCap, Monitor, Search } from "lucide-react"
import { EditorialPageFrame } from "@/components/editorial-page-frame"

const highlights = [
  { icon: GraduationCap, value: "BINUS", label: "Mahasiswa Bina Nusantara University" },
  { icon: Briefcase, value: "7 tahun", label: "Pengalaman layanan pelanggan" },
  { icon: Monitor, value: "Mobile + web", label: "Fokus pengembangan aplikasi" },
  { icon: Search, value: "QA + UX", label: "Pengujian dan riset pengguna" },
]

const aboutSkills = ["Flutter", "NestJS", "Node.js", "Express", "MySQL", "QA Testing", "UX Research", "Public Speaking"]

export default function EditorialAboutPage() {
  return (
    <EditorialPageFrame
      eyebrow="About Me"
      title="Tentang saya"
      description="Mahasiswa BINUS yang tertarik pada pengembangan aplikasi, riset pengguna, dan quality assurance."
    >
      <div className="about-bento">
        <article className="about-story" style={{ backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)" }}>
          <div>
            <p className="about-story-label">Oliver Martinez · Jakarta, Indonesia</p>
            <h2>Aplikasi, riset, dan kerja bersama tim.</h2>
          </div>
          <p>
            Aku adalah mahasiswa yang suka bikin aplikasi, mulai dari mobile, frontend, backend.
            Aku senang belajar hal baru dan ngerjain proyek bareng teman. Selain ngoding, aku juga
            punya pengalaman di riset, QA, public speaking, dan customer service. Harapan ku untuk
            bisa bekerja bersama perusahaan demi mendapat pengalaman baru.
          </p>
        </article>

        <figure className="about-photo-card">
          <img
            src="/mukagwe2.jpeg"
            alt="Foto profil Oliver Martinez"
            width={640}
            height={800}
            loading="eager"
            decoding="async"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </figure>

        <section className="about-highlights" aria-label="Sorotan profil">
          {highlights.map(({ icon: Icon, value, label }) => (
            <article className="about-highlight" key={value}>
              <Icon className="about-highlight-icon" size={22} strokeWidth={1.8} aria-hidden="true" />
              <div>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            </article>
          ))}
        </section>

        <section className="about-toolbox" aria-labelledby="about-toolbox-title">
          <div>
            <h2 id="about-toolbox-title">Teknologi dan kemampuan</h2>
            <p>Area yang juga saya gunakan dalam proyek dan kegiatan saya.</p>
          </div>
          <ul aria-label="Daftar teknologi dan kemampuan">
            {aboutSkills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </section>
      </div>
    </EditorialPageFrame>
  )
}
