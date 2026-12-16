import assert from "node:assert/strict"
import test from "node:test"

const routes = [
  ["/skills", "Skills | Oliver Martinez"],
  ["/experience", "Pengalaman | Oliver Martinez"],
  ["/about", "About Me | Oliver Martinez"],
  ["/contact", "Contact | Oliver Martinez"],
]

test("portfolio routes expose distinct page titles and the ocean theme color", async () => {
  const pages = await Promise.all(routes.map(async ([path, expectedTitle]) => {
    const response = await fetch(`http://localhost:3000${path}`)
    const html = await response.text()
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1]
    const themeColor = html.match(/<meta name="theme-color" content="([^"]+)"/)?.[1]

    assert.equal(response.status, 200, `${path} should render`)
    assert.equal(title, expectedTitle, `${path} should have its own title`)
    assert.equal(themeColor?.toLowerCase(), "#06111c", `${path} should use the portfolio theme color`)
    return title
  }))

  assert.equal(new Set(pages).size, routes.length)
})
