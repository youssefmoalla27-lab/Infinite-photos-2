import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function HomePage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect('/dashboard');

  return (
    <main className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #818cf8)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <rect x="3" y="3" width="18" height="18" rx="3"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
          </div>
          <span className="font-semibold text-white" style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', letterSpacing: '0.02em' }}>
            Infinite Photos
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login" className="btn-ghost px-4 py-2 rounded-lg text-sm">
            Connexion
          </Link>
          <Link href="/signup" className="btn-primary px-4 py-2 rounded-lg text-sm">
            Essai gratuit
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center overflow-hidden">
        {/* Background orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div style={{
            position: 'absolute', top: '15%', left: '25%',
            width: '500px', height: '500px',
            background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}/>
          <div style={{
            position: 'absolute', bottom: '20%', right: '20%',
            width: '400px', height: '400px',
            background: 'radial-gradient(circle, rgba(200,169,110,0.1) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}/>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm"
            style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)', color: '#818cf8' }}>
            <span className="w-2 h-2 rounded-full" style={{ background: '#6366f1', boxShadow: '0 0 8px #6366f1' }}></span>
            Essai gratuit 7 jours — Aucune carte requise
          </div>

          {/* Title */}
          <h1 className="gradient-text mb-6" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            fontWeight: '300',
            lineHeight: '1.05',
            letterSpacing: '-0.02em',
          }}>
            Votre galerie<br />
            <em>infiniment</em> privée
          </h1>

          <p className="text-lg mb-10 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
            Stockez, organisez et retrouvez toutes vos photos dans un espace cloud sécurisé et élégant.
            Vos souvenirs vous appartiennent — toujours synchronisés, jamais partagés.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup" className="btn-primary px-8 py-4 rounded-xl text-base font-medium inline-flex items-center gap-2">
              Commencer gratuitement
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link href="/login" className="btn-ghost px-8 py-4 rounded-xl text-base">
              Se connecter
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6" style={{ borderTop: '1px solid var(--border-subtle)' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center mb-4" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: '300',
            color: 'var(--text-primary)',
          }}>
            Tout ce dont vous avez besoin
          </h2>
          <p className="text-center mb-16" style={{ color: 'var(--text-secondary)' }}>
            Simple, sécurisé, élégant.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/>
                    <line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                ),
                title: 'Upload illimité',
                desc: 'Importez vos photos en quelques secondes. Support multi-fichiers, drag & drop.',
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                ),
                title: 'Stockage privé',
                desc: 'Chaque photo est isolée et sécurisée. Seul vous pouvez accéder à vos fichiers.',
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polyline points="23 4 23 10 17 10"/>
                    <path d="M20.49 15a9 9 0 1 1-.18-5.16"/>
                  </svg>
                ),
                title: 'Synchronisation cloud',
                desc: 'Accédez à vos photos depuis n\'importe quel appareil, en temps réel.',
              },
            ].map((f, i) => (
              <div key={i} className="glass rounded-2xl p-8" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}>
                  {f.icon}
                </div>
                <h3 className="font-medium mb-2 text-white">{f.title}</h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center" style={{ borderTop: '1px solid var(--border-subtle)' }}>
        <div className="max-w-2xl mx-auto">
          <h2 className="mb-4" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: '300',
          }}>
            Prêt à commencer ?
          </h2>
          <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>
            7 jours gratuits, activation manuelle, support réactif.
          </p>
          <Link href="/signup" className="btn-primary px-10 py-4 rounded-xl text-base font-medium inline-flex items-center gap-2">
            Créer mon compte gratuit
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center text-sm" style={{ borderTop: '1px solid var(--border-subtle)', color: 'var(--text-secondary)' }}>
        <p>© {new Date().getFullYear()} Infinite Photos. Tous droits réservés.</p>
      </footer>
    </main>
  );
}
