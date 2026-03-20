export const baseUrl = 'https://alanhsiu.github.io'

export default async function sitemap() {
  let routes = ['', '/work', '/projects'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  return [...routes]
}