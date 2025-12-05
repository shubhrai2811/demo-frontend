import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About | Nebula",
    description: "Learn more about Nebula - a modern Next.js demo application showcasing the latest in web development.",
};

export default function AboutPage() {
    return (
        <>
            {/* Page Header */}
            <header className="page-header">
                <div className="container">
                    <h1>
                        About <span className="gradient-text">Nebula</span>
                    </h1>
                    <p className="page-subtitle">
                        A showcase of modern web development techniques, beautiful design,
                        and developer-friendly architecture.
                    </p>
                </div>
            </header>

            {/* Mission Section */}
            <section className="section">
                <div className="container">
                    <div className="about-grid">
                        <article className="glass-card about-card">
                            <div className="feature-icon">🎯</div>
                            <h3 className="feature-title">Our Mission</h3>
                            <p>
                                To demonstrate how simple yet powerful a Next.js application can be.
                                Clean code, stunning visuals, and exceptional performance.
                            </p>
                        </article>
                        <article className="glass-card about-card">
                            <div className="feature-icon">💡</div>
                            <h3 className="feature-title">Innovation</h3>
                            <p>
                                We embrace the latest technologies and best practices to create
                                experiences that feel magical and intuitive.
                            </p>
                        </article>
                        <article className="glass-card about-card">
                            <div className="feature-icon">🤝</div>
                            <h3 className="feature-title">Community</h3>
                            <p>
                                Open source at heart. Fork it, modify it, make it your own.
                                Built for developers, by developers.
                            </p>
                        </article>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="glass-card">
                        <div className="stats-grid">
                            <div>
                                <div className="stat-number">2</div>
                                <p className="stat-label">Beautiful Pages</p>
                            </div>
                            <div>
                                <div className="stat-number">100%</div>
                                <p className="stat-label">TypeScript</p>
                            </div>
                            <div>
                                <div className="stat-number">0</div>
                                <p className="stat-label">Dependencies*</p>
                            </div>
                            <div>
                                <div className="stat-number">∞</div>
                                <p className="stat-label">Possibilities</p>
                            </div>
                        </div>
                        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                            *No external UI libraries - pure CSS magic ✨
                        </p>
                    </div>
                </div>
            </section>

            {/* Tech Stack */}
            <section className="section">
                <div className="container">
                    <header className="features-header">
                        <p className="features-subtitle">Built With</p>
                        <h2>Modern <span className="gradient-text">Tech Stack</span></h2>
                    </header>
                    <div className="features-grid">
                        <article className="glass-card">
                            <div className="feature-icon">⚛️</div>
                            <h3 className="feature-title">Next.js 14+</h3>
                            <p>
                                The React framework for production. App Router, Server Components,
                                and all the latest features.
                            </p>
                        </article>
                        <article className="glass-card">
                            <div className="feature-icon">🔷</div>
                            <h3 className="feature-title">TypeScript</h3>
                            <p>
                                Type safety throughout the entire codebase for better
                                developer experience and fewer bugs.
                            </p>
                        </article>
                        <article className="glass-card">
                            <div className="feature-icon">🐳</div>
                            <h3 className="feature-title">Docker</h3>
                            <p>
                                Containerized and ready to deploy. Consistent environments
                                from development to production.
                            </p>
                        </article>
                    </div>
                </div>
            </section>
        </>
    );
}
