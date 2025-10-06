import 'nextra-theme-blog/style.css'
import Head from 'next/head'
import '../styles/main.css'

export default function Nextra({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Ramsha Aftab | Frontend Developer</title>
        <meta
          name="description"
          content="Ramsha Aftab – Frontend Developer specializing in Next.js, React, and Tailwind CSS. Building modern, responsive, and high-performance web applications."
        />
        <meta
          name="keywords"
          content="Ramsha Aftab, Frontend Developer, React, Next.js, Tailwind CSS, Web Developer, Portfolio"
        />
        <meta name="author" content="Ramsha Aftab" />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="RSS"
          href="/feed.xml"
        />
        <link
          rel="preload"
          href="/fonts/Inter-roman.latin.var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </Head>
      <Component {...pageProps} />
    </>
  )
}
