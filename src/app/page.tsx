export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="hero-badge">🚀 Welcome to the Future</span>
            <h1 className="hero-title">
              Build Something{" "}
              <span className="gradient-text">Beautiful</span>
            </h1>
            <p className="hero-description">
              Experience the next generation of web development with stunning
              visuals, smooth animations, and blazing-fast performance powered by Next.js.
            </p>
            <div className="hero-buttons">
              <a href="/about" className="btn btn-primary">
                Explore More →
              </a>
              <a
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Documentation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <header className="features-header">
            <p className="features-subtitle">Why Choose Us</p>
            <h2>Powerful <span className="gradient-text">Features</span></h2>
          </header>
          <div className="features-grid">
            <article className="glass-card">
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">Lightning Fast</h3>
              <p>
                Optimized for performance with server-side rendering and
                automatic code splitting for the best user experience.
              </p>
            </article>
            <article className="glass-card">
              <div className="feature-icon">🎨</div>
              <h3 className="feature-title">Modern Design</h3>
              <p>
                Beautiful glassmorphism effects, smooth animations, and a
                carefully crafted dark theme that looks stunning.
              </p>
            </article>
            <article className="glass-card">
              <div className="feature-icon">🐳</div>
              <h3 className="feature-title">Docker Ready</h3>
              <p>
                Deploy anywhere with our production-ready Docker configuration.
                Simple setup, consistent environments.
              </p>
            </article>
            <article className="glass-card">
              <div className="feature-icon">📱</div>
              <h3 className="feature-title">Fully Responsive</h3>
              <p>
                Looks perfect on every device, from mobile phones to
                ultra-wide desktop monitors.
              </p>
            </article>
            <article className="glass-card">
              <div className="feature-icon">🔒</div>
              <h3 className="feature-title">Type Safe</h3>
              <p>
                Built with TypeScript for enhanced developer experience
                and fewer runtime errors.
              </p>
            </article>
            <article className="glass-card">
              <div className="feature-icon">🌐</div>
              <h3 className="feature-title">SEO Optimized</h3>
              <p>
                Built-in SEO best practices with proper meta tags,
                semantic HTML, and fast loading times.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
