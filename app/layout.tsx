import { Montserrat } from 'next/font/google'
import './globals.css'
import ConvexClientProvider from './_providers/convex-client-provider'
import { NavBar } from './navbar'

const montserrat = Montserrat({ subsets: ['latin'] })

export const metadata = {
  title: 'myAssistant',
  description: 'Create your own GPT Assistant powered by OpenAI'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${montserrat.className} bg-transparent`}>
        <ConvexClientProvider>
          <NavBar />
          {children}
        </ConvexClientProvider>
      </body>
    </html>
  )
}
