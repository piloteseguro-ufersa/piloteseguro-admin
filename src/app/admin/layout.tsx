import { Providers } from '@/components/client/providers/providers'
import { StyleSwitcher } from '@/components/client/style-switcher'
import { Toaster } from '@/components/client/ui/toaster'
import { Header } from '@/components/server/header'
import { Sidebar } from '@/components/server/menu'
import { siteConfig } from '@/config/site'
import { authOptions } from '@/lib/auth'
import { Metadata } from 'next'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import '../globals.css'

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`
  },
  description: siteConfig.description,
  keywords: [],
  authors: [
    {
      name: 'SUTIC',
      url: 'https://sutic.ufersa.edu.br'
    }
  ],
  creator: 'SUTIC',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' }
  ]
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default async function RootLayout({ children }: RootLayoutProps) {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/sign-in')
  }

  return (
    <>
      <Providers>
        <div className="relative flex min-h-screen flex-1 flex-col">
          <div className="flex h-screen flex-1 flex-col md:flex">
            <Header />
            <div className="flex flex-1">
              <Sidebar className="hidden w-56 border-r md:flex" />
              <div className="flex w-full flex-1 space-y-4 p-4 pt-6">
                {children}
              </div>
            </div>
          </div>
        </div>
      </Providers>
      <StyleSwitcher />
      {/* <Analytics /> */}
      <Toaster />
    </>
  )
}
