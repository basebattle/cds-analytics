import './globals.css'

export const metadata = {
    title: 'CDS Hooks Playground',
    description: 'Smart CDS Hooks Sandbox',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className="antialiased min-h-screen">{children}</body>
        </html>
    )
}
