import type { Metadata } from 'next'
import DocsClient from './DocsClient'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Docs — Knowledge App',
  description: 'Documentation for Knowledge App Chrome Extension',
}

export default function DocsPage() {
  return (
    <>
      <Navbar />
      <DocsClient />
    </>
  )
}
