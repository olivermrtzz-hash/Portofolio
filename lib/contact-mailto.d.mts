export type ContactMessage = {
  name: string
  email: string
  message: string
}

export function buildContactMailto(input: ContactMessage): string
