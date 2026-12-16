import Image from "next/image"
import { Bug, Code2, Database, MessageCircle, Mic, Search, Server, Smartphone, type LucideIcon } from "lucide-react"
import { EditorialPageFrame } from "@/components/editorial-page-frame"

type Skill = {
  name: string
  description: string
  status?: string
  logo?: string
  Icon: LucideIcon
  project?: string
}

type SkillGroup = {
  title: string
  className: string
  featured?: boolean
  skills: Skill[]
}

const groups: SkillGroup[] = [
  {
    title: "Bahasa pemrograman",
    className: "skill-category-programming",
    featured: true,
    skills: [
      {
        name: "C",
        description: "Fondasi lewat tugas kuliah dan latihan problem-solving.",
        status: "Academic foundation",
        logo: "/logos/c.png",
        Icon: Code2,
      },
      {
        name: "Java",
        description: "Class, object, constructor, reference, dan ArrayList.",
        status: "Currently learning",
        logo: "/logos/java.jpg",
        Icon: Code2,
      },
      {
        name: "JavaScript",
        description: "Variabel, fungsi, kondisi, array, object, loop, callback, map, filter, dan find.",
        status: "Fundamentals practiced",
        logo: "/logos/javascript.png",
        Icon: Code2,
      },
      {
        name: "Python",
        description: "Pemrograman umum dan scripting yang terus saya kembangkan.",
        status: "Learning",
        logo: "/logos/python.png",
        Icon: Code2,
      },
      {
        name: "TypeScript",
        description: "Node.js dan Selenium: async/await, try/finally, waits, dan assertion.",
        status: "Applied in practice",
        logo: "/logos/typescript.png",
        Icon: Code2,
      },
    ],
  },
  {
    title: "Web dan backend",
    className: "skill-category-web",
    skills: [
      {
        name: "HTML",
        description: "Struktur halaman, form, ID, class, atribut, dan nested element.",
        status: "Practiced",
        logo: "/logos/html.jpg",
        Icon: Code2,
      },
      { name: "Node.js", description: "Runtime untuk TypeScript dan Selenium WebDriver.", Icon: Server },
      { name: "Express", description: "Framework backend dalam area belajar saya.", Icon: Server },
      { name: "NestJS", description: "Framework backend dalam area belajar saya.", Icon: Server },
    ],
  },
  {
    title: "Mobile dan data",
    className: "skill-category-mobile",
    skills: [
      { name: "Flutter", description: "Frontend untuk proyek Electus ATS.", Icon: Smartphone, project: "Electus ATS" },
      {
        name: "MySQL",
        description: "Query dan perancangan database yang terus saya perkuat.",
        status: "Academic foundation",
        logo: "/logos/mysql.png",
        Icon: Database,
      },
    ],
  },
  {
    title: "Quality dan riset",
    className: "skill-category-quality",
    skills: [
      {
        name: "Selenium",
        description: "WebDriver: selektor, waits, membaca teks, dan assertion login.",
        status: "Hands-on practice",
        logo: "/logos/selenium.png",
        Icon: Bug,
      },
      { name: "QA Testing", description: "Cek syarat, rapikan kode, dan perbaiki bug.", Icon: Bug, project: "Genshin Import" },
      { name: "UX Research", description: "A/B test LMS dengan SUS dan NASA-TLX.", Icon: Search, project: "Riset LMS" },
    ],
  },
  {
    title: "People dan komunikasi",
    className: "skill-category-communication",
    skills: [
      { name: "Public Speaking", description: "Sesi di SMA Budhi Dharma bersama TFI.", Icon: Mic, project: "Teach For Indonesia" },
      { name: "Customer Service", description: "7 tahun menangani pesanan dan pelanggan.", Icon: MessageCircle, project: "Laundry service" },
    ],
  },
]

function SkillItem({ skill }: { skill: Skill }) {
  const Icon = skill.Icon

  return (
    <li className="skill-entry">
      <span className="skill-glyph" aria-hidden="true">
        {skill.logo ? (
          <Image className="skill-logo" src={skill.logo} alt="" width={32} height={32} />
        ) : (
          <Icon size={22} strokeWidth={1.8} />
        )}
      </span>
      <div className="skill-entry-copy">
        <div className="skill-entry-top">
          <h3>{skill.name}</h3>
          <div className="skill-entry-labels">
            {skill.status ? <span className="skill-entry-status">{skill.status}</span> : null}
            {skill.project ? <span className="skill-project-badge">{skill.project}</span> : null}
          </div>
        </div>
        <p>{skill.description}</p>
      </div>
    </li>
  )
}

export default function EditorialSkillsPage() {
  return (
    <EditorialPageFrame
      eyebrow="Skills"
      title="Kemampuan"
      description="Teknologi, quality assurance, dan riset yang saya pelajari lewat perkuliahan serta proyek."
    >
      <div className="skill-bento">
        {groups.map((group) => (
          <section
            className={`skill-category ${group.className}${group.featured ? " skill-category-featured" : ""}`}
            style={group.featured ? { backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)" } : undefined}
            key={group.title}
          >
            <header className="skill-category-head">
              <h2>{group.title}</h2>
              <span className="skill-category-count" aria-label={`${group.skills.length} kemampuan`}>
                {String(group.skills.length).padStart(2, "0")}
              </span>
            </header>
            <ul className="skill-list">
              {group.skills.map((skill) => <SkillItem key={skill.name} skill={skill} />)}
            </ul>
          </section>
        ))}
      </div>
      <blockquote className="skill-quote">
        <p>&quot;It does not matter how slowly you go as long as you do not stop.&quot;</p>
        <cite>Confucius</cite>
      </blockquote>
    </EditorialPageFrame>
  )
}
