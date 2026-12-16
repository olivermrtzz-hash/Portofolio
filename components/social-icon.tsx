type SocialIconName = "github" | "linkedin" | "instagram" | "line"

export function SocialIcon({ name }: { name: SocialIconName }) {
  if (name === "github") {
    return (
      <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.04c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.76 2.52 3.65 1.79.1-.72.4-1.22.7-1.5-2.48-.28-5.08-1.24-5.08-5.53 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.55.23 2.69.12 2.98.72.78 1.15 1.78 1.15 3 0 4.3-2.61 5.24-5.1 5.52.4.34.75 1.02.75 2.06V22c0 .29.2.64.76.53A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    )
  }

  if (name === "linkedin") {
    return (
      <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V8.99h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.3ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V8.99h3.57v11.46Z" />
      </svg>
    )
  }

  if (name === "instagram") {
    return (
      <svg className="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.7" r=".8" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  return (
    <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 5.91 2 10.74c0 2.76 1.55 5.2 3.96 6.8L5 22l4.66-2.44c.76.17 1.54.26 2.34.26 5.52 0 10-3.91 10-8.74S17.52 2 12 2Zm-4.1 5.5h1.3l2.83 3.82V7.5h1.25v6h-1.22l-2.9-3.9v3.9H7.9v-6Zm6.55 0h3.7v1.18h-2.4v1.2h2.23v1.15h-2.23v1.3h2.48v1.17h-3.78v-6Z" />
    </svg>
  )
}
