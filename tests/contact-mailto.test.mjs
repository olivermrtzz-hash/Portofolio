import assert from "node:assert/strict"
import test from "node:test"
import { buildContactMailto } from "../lib/contact-mailto.mjs"

test("builds a mailto URL with the recipient, sender identity, and message", () => {
  const url = new URL(buildContactMailto({
    name: "Ayu Putri",
    email: "ayu@example.com",
    message: "Halo, saya ingin berdiskusi.\nTerima kasih!",
  }))

  assert.equal(url.protocol, "mailto:")
  assert.equal(url.pathname, "olivermrtzz@gmail.com")
  assert.equal(url.searchParams.get("subject"), "Pesan portofolio dari Ayu Putri")
  assert.match(url.searchParams.get("body"), /Nama: Ayu Putri/)
  assert.match(url.searchParams.get("body"), /Email: ayu@example\.com/)
  assert.match(url.searchParams.get("body"), /Halo, saya ingin berdiskusi\.\nTerima kasih!/)
})

test("encodes reserved characters without losing the message", () => {
  const url = new URL(buildContactMailto({
    name: "Ayu & Bima",
    email: "ayu+bima@example.com",
    message: "A/B? C&D = yes",
  }))

  assert.equal(url.searchParams.get("subject"), "Pesan portofolio dari Ayu & Bima")
  assert.match(url.searchParams.get("body"), /ayu\+bima@example\.com/)
  assert.match(url.searchParams.get("body"), /A\/B\? C&D = yes/)
})
