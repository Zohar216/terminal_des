import './globals.css'

export const metadata = {
  title: 'LAUNCHPAD.DEV — Landing Pages That Convert',
  description: 'We build high-converting landing pages for businesses. Modern design, blazing fast, optimized for results.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  )
}

