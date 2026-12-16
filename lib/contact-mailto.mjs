const recipient = "olivermrtzz@gmail.com"

export function buildContactMailto({ name, email, message }) {
  const subject = `Pesan portofolio dari ${name}`
  const body = `Nama: ${name}\nEmail: ${email}\n\n${message}`

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
