import { ReactNode } from 'react'
import type { Metadata } from 'next'

import './globals.css'
import Navbar from "@/component/ui/layouts/Navbar";

export const metadata: Metadata = {
  title: 'NextJS',
  description: 'NextJS'
}

const RootLayout = ({
  children
}: Readonly<{
  children: ReactNode
}>) => {
  return (
    <html lang="en">
      <body>
      <Navbar/>
        { children }
      </body>
    </html>
  )
}

export default RootLayout
