import Script from 'next/script'
import '../src/www/index.css'

export const metadata = {
  title: 'FIFA WORLD CUP QATAR 2022',
  icons: { icon: '/favicon.png' },
  manifest: '/manifest.json',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ar">
      <head>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-EVSTQN3/azprG1Anm3QDgpJLIm9Nao0Yz1ztcQTwFspd3yD65VohhpuuCOmLASjC" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <Script src="/bootstrap.bundle.min.js" />
      </body>
    </html>
  )
}
