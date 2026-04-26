import type { ReactNode } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import './layout.css'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <>
      <Header />
      <main className="layout-main">{children}</main>
      <Footer />
    </>
  )
}
