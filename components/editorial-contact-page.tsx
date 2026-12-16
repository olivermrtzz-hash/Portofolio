"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { Copy, Mail, Send } from "lucide-react"
import { EditorialPageFrame } from "@/components/editorial-page-frame"
import { SocialIcon } from "@/components/social-icon"
import { buildContactMailto } from "@/lib/contact-mailto.mjs"

const emails = [
  { label: "Personal Email", value: "olivermrtzz@gmail.com" },
  { label: "BINUS Email", value: "oliver.martinez@binus.ac.id" },
]

const socials = [
  { name: "GitHub", value: "olivermrtzz-hash", href: "https://github.com/olivermrtzz-hash", icon: "github" as const },
  { name: "LinkedIn", value: "Oliver Martinez", icon: "linkedin" as const },
  { name: "Instagram", value: "@olivermrtz_", href: "https://instagram.com/olivermrtz_", icon: "instagram" as const },
  { name: "LINE", value: "@ikonikfriendly", href: "https://line.me/R/ti/p/@ikonikfriendly", icon: "line" as const },
]

type FormStatus = "idle" | "error" | "ready"

export default function EditorialContactPage() {
  const [copied, setCopied] = useState<string | null>(null)
  const [formNotice, setFormNotice] = useState("")
  const [formStatus, setFormStatus] = useState<FormStatus>("idle")
  const timer = useRef<number | null>(null)

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current)
  }, [])

  const copyEmail = async (address: string) => {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(address)
      if (timer.current) window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(null), 1800)
    } catch {
      window.location.href = `mailto:${address}`
    }
  }

  const submitMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get("name") ?? "").trim()
    const senderEmail = String(form.get("email") ?? "").trim()
    const message = String(form.get("message") ?? "").trim()

    if (!name || !senderEmail || !message) {
      setFormStatus("error")
      setFormNotice("Please complete your name, email, and message before opening a draft.")
      return
    }

    setFormStatus("ready")
    setFormNotice("Your email app will open a draft. Review it there before sending.")
    window.location.href = buildContactMailto({ name, email: senderEmail, message })
  }

  return (
    <EditorialPageFrame
      eyebrow="Contact"
      title="Hubungi saya"
      description="Punya pertanyaan atau ingin berdiskusi tentang proyek? Kirim pesan lewat form atau hubungi saya langsung."
    >
      <div className="contact-grid">
        <section className="contact-brief" aria-labelledby="contact-invite">
          <h2 id="contact-invite">Mari bicarakan proyekmu.</h2>
          <p>
            Punya pertanyaan, ide proyek, atau sekadar mau ngobrol? Saya terbuka untuk diskusi
            seputar pengembangan aplikasi, riset pengguna, quality assurance, atau kerja sama proyek.
          </p>

          <div className="contact-email-list" aria-label="Alamat email">
            {emails.map((item, index) => (
              <div className="contact-email-item" key={item.value}>
                <div className="contact-email-copy">
                  <span className="contact-channel-label">{item.label}</span>
                  <a className="contact-email-link" href={`mailto:${item.value}`}>{item.value}</a>
                </div>
                <button
                  className={`contact-copy-button${index > 0 ? " contact-copy-secondary" : ""}`}
                  type="button"
                  aria-label={`Copy ${item.label}`}
                  onClick={() => copyEmail(item.value)}
                >
                  <Copy size={16} aria-hidden="true" />
                  {copied === item.value ? "Email Copied" : "Copy Email"}
                </button>
              </div>
            ))}
          </div>

          <ul className="contact-socials" aria-label="Media sosial">
            {socials.map((social) => {
              const content = (
                <>
                  <span className="contact-social-name">
                    <SocialIcon name={social.icon} />
                    <span>{social.name}</span>
                  </span>
                  <span className="contact-social-value">{social.value}</span>
                </>
              )

              return (
                <li key={social.name}>
                  {social.href ? (
                    <a className="contact-social-entry" href={social.href} target="_blank" rel="noopener noreferrer">
                      {content}
                    </a>
                  ) : (
                    <div className="contact-social-entry contact-social-static">{content}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </section>

        <form
          className="contact-form"
          onSubmit={submitMessage}
          style={{ backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)" }}
        >
          <h2 className="contact-form-heading">Kirim pesan</h2>
          <div className="contact-field">
            <label htmlFor="contact-name">Nama</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Nama kamu" required />
          </div>
          <div className="contact-field">
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="nama@contoh.com" required />
          </div>
          <div className="contact-field">
            <label htmlFor="contact-message">Pesan</label>
            <textarea id="contact-message" name="message" rows={5} placeholder="Ceritakan singkat tentang pesanmu" required />
          </div>
          <p className="contact-form-note">Form ini membuka draf di aplikasi email. Pesan tidak dikirim langsung dari situs.</p>
          <p className="contact-form-status" data-state={formStatus} aria-live="polite">{formNotice}</p>
          <button className="contact-submit" type="submit">
            <Mail size={17} aria-hidden="true" />
            Open Email Draft
            <Send size={15} aria-hidden="true" />
          </button>
        </form>
      </div>
    </EditorialPageFrame>
  )
}
