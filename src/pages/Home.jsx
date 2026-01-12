import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <section style={{ height: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, opacity: 0.3, background: 'radial-gradient(circle at 50% 50%, var(--primary-glow) 0%, transparent 50%)' }}></div>

                <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 style={{ maxWidth: '900px', lineHeight: '1.1', marginBottom: '2rem' }}>
                            We build <span className="text-gradient">brands</span> that don't just survive the digital age. They <span className="text-gradient">define</span> it.
                        </h1>
                        <p style={{ maxWidth: '600px', fontSize: '1.25rem', marginBottom: '3rem', color: '#d4d4d8' }}>
                            zMessenger is a strategic digital agency. We blend creative storytelling with data-driven performance to help ambitious businesses grow.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <Link to="/contact" className="btn btn-primary">Start a Project</Link>
                            <Link to="/case-studies" className="btn btn-outline">View Our Work</Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Services Preview */}
            <section className="section" style={{ background: 'var(--bg-darker)' }}>
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', flexWrap: 'wrap', gap: '2rem' }}>
                        <h2 style={{ maxWidth: '500px' }}>Capabilities engineered for growth.</h2>
                        <Link to="/services" style={{ borderBottom: '1px solid white', paddingBottom: '2px' }}>See all services →</Link>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {['Digital Strategy', 'Brand Identity', 'Performance Marketing', 'Web & App Dev'].map((service, index) => (
                            <motion.div
                                key={service}
                                whileHover={{ y: -10 }}
                                style={{ background: 'var(--bg-card)', padding: '2.5rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}
                            >
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{service}</h3>
                                <p style={{ fontSize: '1rem', marginBottom: '2rem' }}>We craft tailored solutions that drive real business outcomes, not just vanity metrics.</p>
                                <span style={{ fontSize: '2rem', color: 'var(--primary)', opacity: 0.5 }}>0{index + 1}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Section */}
            <section className="section">
                <div className="container" style={{ textAlign: 'center' }}>
                    <p style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '3rem', opacity: 0.7 }}>Trusted by market leaders</p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap', opacity: 0.5, filter: 'grayscale(100%)' }}>
                        {/* Placeholders for logos - simplified text for now */}
                        <h3 style={{ fontSize: '1.5rem' }}>DIALOG</h3>
                        <h3 style={{ fontSize: '1.5rem' }}>MAS</h3>
                        <h3 style={{ fontSize: '1.5rem' }}>SINGER</h3>
                        <h3 style={{ fontSize: '1.5rem' }}>NESTLE</h3>
                        <h3 style={{ fontSize: '1.5rem' }}>AIA</h3>
                    </div>
                </div>
            </section>
        </>
    );
}
