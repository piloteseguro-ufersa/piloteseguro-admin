import '../../globals.css'

// export const metadata: Metadata = {
//   title: {
//     default: siteConfig.name,
//     template: `%s - ${siteConfig.name}`
//   },
//   description: siteConfig.description,
//   keywords: [],
//   authors: [
//     {
//       name: 'SUTIC',
//       url: 'https://sutic.ufersa.edu.br'
//     }
//   ],
//   creator: 'SUTIC',
//   themeColor: [
//     { media: '(prefers-color-scheme: light)', color: 'white' },
//     { media: '(prefers-color-scheme: dark)', color: 'black' }
//   ]
//   // openGraph: {
//   //   type: 'website',
//   //   locale: 'pt_BR',
//   //   url: siteConfig.url,
//   //   title: siteConfig.name,
//   //   description: siteConfig.description,
//   //   siteName: siteConfig.name,
//   //   images: [
//   //     {
//   //       url: siteConfig.ogImage,
//   //       width: 1200,
//   //       height: 630,
//   //       alt: siteConfig.name
//   //     }
//   //   ]
//   // }
// }

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <>
      <div className="flex h-screen w-screen flex-1 flex-col md:flex">
        <div className="flex">
          <div className="h-screen w-screen flex-1 space-y-4">{children}</div>
        </div>
      </div>
    </>
  )
}
