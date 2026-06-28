import Link from 'next/link'

export default function NotFound() {
  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      background: "#000319",
      backgroundColor: "linear-gradient(90deg, #000319 0%, #0c0e23 100%)", color: 'white'
    }}>
      <div style={{ textAlign: 'center', maxWidth: 680 }}>
        <h1 style={{ fontSize: 'clamp(2rem,6vw,4rem)', margin: 0 }}>404 — Page not found</h1>
        <p style={{ marginTop: '1rem', opacity: 0.85 }}>
          The page you are looking for doesn’t exist or has been moved.
        </p>
        <div style={{ marginTop: '1.5rem' }}>
          <Link href="/" style={{
            display: 'inline-block',
            padding: '0.6rem 1rem',
            background: '#2563eb',
            color: 'white',
            borderRadius: 8,
            textDecoration: 'none'
          }}>
            Go back home
          </Link>
        </div>
      </div>
    </main>
  )
}
