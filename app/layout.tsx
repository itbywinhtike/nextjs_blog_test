// app/layout.tsx
import Link from 'next/link'
import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen">
        {/* Navbar */}
        <nav className="bg-white shadow-md p-4 mb-6">
          <div className="container mx-auto flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-blue-600">
              My Next Blog
            </Link>
            <Link href="/" className="text-gray-600 hover:text-blue-500">
              Home
            </Link>
          </div>
        </nav>

        {/* Page Content */}
        <main className="container mx-auto p-4">
          {children}
        </main>
      </body>
    </html>
  )
}