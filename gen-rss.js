const { promises: fs } = require('fs')
const path = require('path')
const RSS = require('rss')
const matter = require('gray-matter')

async function generate() {
  const feed = new RSS({
    title: 'Ramsha Aftab | Frontend Developer',
    description:
      'Portfolio and blog by Ramsha A – Frontend Developer specializing in Next.js, React, and Tailwind CSS.',
    site_url: 'https://yourname.vercel.app', // replace with your real domain once deployed
    feed_url: 'https://yourname.vercel.app/feed.xml', // same domain as above
    language: 'en',
    pubDate: new Date(),
    author: 'Adiba Rohilla'
  })

  const posts = await fs.readdir(path.join(__dirname, '..', 'pages', 'posts'))
  const allPosts = []

  await Promise.all(
    posts.map(async (name) => {
      if (name.startsWith('index.')) return

      const content = await fs.readFile(
        path.join(__dirname, '..', 'pages', 'posts', name)
      )
      const frontmatter = matter(content)

      allPosts.push({
        title: frontmatter.data.title,
        url: '/posts/' + name.replace(/\.mdx?/, ''),
        date: frontmatter.data.date,
        description: frontmatter.data.description,
        categories: frontmatter.data.tag?.split(', ') || [],
        author: frontmatter.data.author || 'Ramsha'
      })
    })
  )

  allPosts
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .forEach((post) => {
      feed.item(post)
    })

  await fs.writeFile('./public/feed.xml', feed.xml({ indent: true }))
}

generate()
