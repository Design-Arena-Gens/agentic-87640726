import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'OOUI設計システム - 請求管理SaaS',
  description: 'Object-Oriented User Interface設計プロセスの体系的実行ツール',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
