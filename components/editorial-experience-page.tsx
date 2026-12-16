import { ExternalLink } from "lucide-react"
import { EditorialPageFrame } from "@/components/editorial-page-frame"

type ExperienceEntry = {
  kind: string
  title: string
  role: string
  period: string
  achievements: string[]
  tags: string[]
  tagLabel?: string
  href?: string
  featured?: boolean
}

const entries: ExperienceEntry[] = [
  {
    kind: "Proyek akademik",
    title: "Electus ATS",
    role: "Front-end developer",
    period: "Periode tidak dicantumkan",
    achievements: [
      "Mengerjakan antarmuka frontend Applicant Tracking System menggunakan Flutter.",
      "Membuat layar untuk mengelola dan meninjau kandidat.",
    ],
    tags: ["Flutter"],
    href: "https://github.com/OlanIsm/Electus-PROJECT",
    featured: true,
  },
  {
    kind: "Proyek personal",
    title: "Nerdius RPG Quiz Game",
    role: "Pengembangan game kuis bergaya RPG",
    period: "Dalam pengembangan",
    achievements: [
      "Mengembangkan permainan kuis dengan format RPG.",
      "Menghubungkan jawaban dengan alur permainan.",
    ],
    tags: [],
    href: "https://github.com/OlanIsm/Nerdius",
  },
  {
    kind: "Proyek",
    title: "V - Phone",
    role: "Project",
    period: "Coming soon",
    achievements: [
      "Details and repository link for this project will be available soon.",
    ],
    tags: [],
  },
  {
    kind: "Quality assurance",
    title: "Genshin Import",
    role: "Proyek akademik",
    period: "Periode tidak dicantumkan",
    achievements: [
      "Memeriksa kecocokan kode dengan persyaratan tugas.",
      "Membersihkan kode yang keliru dan memperbaiki bug.",
    ],
    tags: ["Pemeriksaan kebutuhan", "Perbaikan bug"],
    tagLabel: "Aktivitas",
    href: "https://github.com/olivermrtzz-hash/Genshin-Import",
  },
  {
    kind: "Pengalaman kerja",
    title: "Customer service, laundry",
    role: "Layanan pelanggan dan penanganan pesanan",
    period: "7 tahun",
    achievements: [
      "Menerima dan menangani pesanan pelanggan.",
      "Berkomunikasi langsung dengan pelanggan setiap hari.",
    ],
    tags: ["Layanan pelanggan", "Penanganan pesanan"],
    tagLabel: "Fokus kerja",
  },
  {
    kind: "Riset akademik",
    title: "The Effect of the Number of Hierarchical Elements in an LMS Interface in Task Completion Time and User Cognitive Load",
    role: "Research Methodology",
    period: "Periode tidak dicantumkan",
    achievements: [
      "Membangun LMS dengan dua varian antarmuka untuk A/B testing.",
      "Mengukur usability memakai SUS dan beban kognitif memakai NASA-TLX.",
      "Mencatat waktu penyelesaian tugas dengan timer.",
    ],
    tags: ["A/B testing", "SUS", "NASA-TLX"],
    tagLabel: "Metode",
    href: "https://docs.google.com/document/d/1pTSe92D4kLMHsbKOmHNz-xAHdV1i4IVVQH_EsrShKe4/edit?usp=sharing",
  },
  {
    kind: "Kegiatan",
    title: "Sesi public speaking",
    role: "Teach For Indonesia · SMA Budhi Dharma",
    period: "Periode tidak dicantumkan",
    achievements: [
      "Menyampaikan sesi di SMA Budhi Dharma bersama Teach For Indonesia.",
      "Membahas public speaking dan cara belajar efektif.",
    ],
    tags: ["Public speaking", "Cara belajar efektif"],
    tagLabel: "Topik",
  },
]

export default function EditorialExperiencePage() {
  return (
    <EditorialPageFrame
      eyebrow="Pengalaman"
      title="Proyek dan pengalaman"
      description="Catatan proyek, riset, dan pekerjaan yang pernah saya jalani. Periode yang tidak tercantum saya tandai apa adanya."
    >
      <ol className="experience-timeline" aria-label="Daftar pengalaman dan proyek">
        {entries.map((entry) => (
          <li className="experience-item" key={entry.title}>
            <span className="experience-marker" aria-hidden="true" />
            <article
              className={`experience-card${entry.featured ? " experience-card-featured" : ""}`}
              style={entry.featured ? { backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)" } : undefined}
            >
              <div className="experience-meta">
                <p className="experience-kind">{entry.kind}</p>
                <p className="experience-period">{entry.period}</p>
              </div>
              <div className="experience-main">
                <h2>
                  {entry.href ? (
                    <a href={entry.href} target="_blank" rel="noopener noreferrer">
                      <span>{entry.title}</span>
                      <ExternalLink size={16} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0, color: "var(--portfolio-coral)" }} />
                    </a>
                  ) : entry.title}
                </h2>
                <p className="experience-role">{entry.role}</p>
                <ul className="achievement-list">
                  {entry.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
                </ul>
                <div className="experience-tags" aria-label={entry.tagLabel ?? "Tech stack"}>
                  <span className="experience-tag-label">{entry.tagLabel ?? "Tech stack"}</span>
                  {entry.tags.length > 0 ? entry.tags.map((tag) => (
                    <span className="experience-tag" key={tag}>{tag}</span>
                  )) : <span className="experience-tag-muted">Belum dicantumkan</span>}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </EditorialPageFrame>
  )
}
