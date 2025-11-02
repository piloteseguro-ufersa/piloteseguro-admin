import './globals.css'
import { fontSans } from '@/lib/fonts'
import { cn } from '@/lib/utils'

interface RootLayoutProps {
  children: React.ReactNode
}

export default function IndexLayout({ children }: RootLayoutProps) {
  return (
    <>
      <html lang="en" suppressHydrationWarning>
        <head />
        <body
          className={cn(
            'h-full min-h-screen w-full p-0 font-sans antialiased',
            fontSans.variable
          )}
        >
          <div className="flex">{children}</div>
        </body>
      </html>
    </>
  )
}
