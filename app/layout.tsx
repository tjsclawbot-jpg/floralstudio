import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Petal & Glass - Floral Design & Wine Workshops',
  description: 'Join intimate floral arrangement workshops paired with natural wine tastings in Washington DC.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="container py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-primary">Petal & Glass</h1>
                <p className="text-sm text-gray-600">Floral Design + Natural Wine</p>
              </div>
              <nav className="hidden md:flex gap-8 text-sm">
                <a href="#workshops" className="hover:text-primary transition">Workshops</a>
                <a href="#pairings" className="hover:text-primary transition">Wine Pairings</a>
                <a href="#about" className="hover:text-primary transition">About</a>
              </nav>
            </div>
          </div>
        </header>

        <main className="min-h-screen">
          {children}
        </main>

        <footer className="bg-primary text-white mt-16 py-12">
          <div className="container">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="font-bold mb-3">Petal & Glass</h3>
                <p className="text-sm text-opacity-90">
                  Intimate workshops combining floral design with natural wine appreciation.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-3">Location</h3>
                <p className="text-sm text-opacity-90">
                  Workhorse Art Studio<br />
                  320 3rd St NE<br />
                  Washington, DC
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-3">Partnership</h3>
                <p className="text-sm text-opacity-90">
                  Natural wines curated by<br />
                  <strong>Plant Wine</strong><br />
                  DC's premium natural wine importer
                </p>
              </div>
            </div>
            <div className="border-t border-white border-opacity-20 pt-8 text-center text-sm text-opacity-75">
              <p>&copy; 2025 Petal & Glass. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
