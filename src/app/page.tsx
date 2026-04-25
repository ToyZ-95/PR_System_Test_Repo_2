import Image from "next/image";

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative Circles */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-10%',
        width: '40vw',
        height: '40vw',
        background: 'radial-gradient(circle, var(--accent-color) 0%, transparent 70%)',
        opacity: 0.15,
        filter: 'blur(60px)',
        zIndex: -1
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-10%',
        left: '-10%',
        width: '40vw',
        height: '40vw',
        background: 'radial-gradient(circle, #ec4899 0%, transparent 70%)',
        opacity: 0.1,
        filter: 'blur(60px)',
        zIndex: -1
      }} />

      <main className="glass-card" style={{
        maxWidth: '1000px',
        width: '100%',
        padding: '4rem 2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: '2.5rem',
        animation: 'fadeIn 0.8s ease-out'
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <div style={{
            padding: '1rem',
            background: 'var(--glass-bg)',
            borderRadius: '20px',
            border: '1px solid var(--glass-border)',
            marginBottom: '1rem'
          }}>
            <Image
              src="/next.svg"
              alt="Next.js logo"
              width={120}
              height={24}
              priority
              style={{ filter: 'var(--logo-filter)' }}
            />
          </div>
          
          <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', lineHeight: 1.1 }}>
            Modern. <span style={{ color: 'var(--accent-color)' }}>Fast.</span> Vanilla.
          </h1>
          <p style={{ 
            fontSize: '1.25rem', 
            color: 'var(--text-secondary)',
            maxWidth: '600px'
          }}>
            Welcome to your new Next.js project. Built with the App Router, 
            TypeScript, and pure Vanilla CSS for maximum performance and style.
          </p>
        </div>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '1rem'
        }}>
          <a
            className="btn btn-primary"
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore Docs
          </a>
          <a
            className="btn btn-secondary"
            href="https://vercel.com/new"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/vercel.svg"
              alt="Vercel logo"
              width={16}
              height={16}
              style={{ marginRight: '8px', filter: 'var(--logo-filter)' }}
            />
            Deploy to Vercel
          </a>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          width: '100%',
          marginTop: '2rem'
        }}>
          {[
            { title: 'App Router', desc: 'React Server Components' },
            { title: 'TypeScript', desc: 'Type-safe development' },
            { title: 'Vanilla CSS', desc: 'No extra abstractions' },
            { title: 'ESLint', desc: 'Code quality by default' }
          ].map((feature, i) => (
            <div key={i} style={{
              padding: '1.5rem',
              background: 'var(--glass-bg)',
              borderRadius: '16px',
              border: '1px solid var(--glass-border)',
              textAlign: 'left'
            }}>
              <h3 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>{feature.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer style={{ 
        marginTop: '3rem', 
        color: 'var(--text-secondary)',
        fontSize: '0.9rem'
      }}>
        Get started by editing <code>src/app/page.tsx</code>
      </footer>
    </div>
  );
}
