import type { ReactNode } from 'react'

type LayoutProps = {
  title: string
  rightSlot?: ReactNode
  children: ReactNode
}

export default function Layout({ title, rightSlot, children }: LayoutProps) {
  return (
    <div>
      <header className="site-header">
        <div className="container header-inner">
          <div className="row" style={{ justifyContent: 'space-between', width: '100%' }}>
            <div className="row" style={{ gap: 10, alignItems: 'baseline' }}>
              <span aria-hidden>📈</span>
              <h1 style={{ margin: 0 }}>{title}</h1>
            </div>
            <nav className="row" aria-label="Top menu" style={{ gap: 8 }}>
              {rightSlot}
            </nav>
          </div>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 12 }}>{children}</main>
    </div>
  )
}

