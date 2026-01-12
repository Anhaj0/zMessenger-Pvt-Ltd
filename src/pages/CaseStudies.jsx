import { motion } from 'framer-motion';

export default function CaseStudies() {
    const cases = [
        {
            client: "Dialog Axiata",
            title: "Redefining Mobile Data Consumption",
            result: "45% Increase in App Downloads",
            color: "#f59e0b"
        },
        {
            client: "Unilever Sri Lanka",
            title: "Dove: Real Beauty Digital Campaign",
            result: "2.5M Reach in 48 Hours",
            color: "#3b82f6"
        },
        {
            client: "Lion Brewery",
            title: "Launching a Premium Lager",
            result: "Top Trending Topic for 3 Weeks",
            color: "#ef4444"
        }
    ];

    return (
        <div style={{ paddingTop: '8rem' }}>
            <div className="container">
                <h1 style={{ marginBottom: '4rem' }}>Selected Work</h1>

                <div style={{ display: 'grid', gap: '6rem' }}>
                    {cases.map((project, i) => (
                        <motion.div
                            key={project.client}
                            className="case-study-card"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            style={{
                                background: 'var(--bg-card)',
                                borderRadius: '24px',
                                overflow: 'hidden',
                                display: 'grid',
                                gridTemplateColumns: i % 2 === 0 ? '1.2fr 0.8fr' : '0.8fr 1.2fr', // Alternating layout
                                minHeight: '400px'
                            }}
                        >
                            {i % 2 === 0 ? (
                                <>
                                    <div style={{ padding: '4rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                        <span style={{ fontSize: '1rem', color: project.color, fontWeight: '700', textTransform: 'uppercase', marginBottom: '1rem' }}>{project.client}</span>
                                        <h2 style={{ marginBottom: '1.5rem', fontSize: '2.5rem' }}>{project.title}</h2>
                                        <div style={{ marginTop: 'auto' }}>
                                            <p style={{ margin: 0, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.7 }}>Outcome</p>
                                            <p style={{ fontSize: '1.5rem', fontWeight: '700', color: 'white', margin: 0 }}>{project.result}</p>
                                        </div>
                                    </div>
                                    <div style={{ background: project.color, opacity: 0.8 }}>
                                        {/* Placeholder for Case Study Image */}
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div style={{ background: project.color, opacity: 0.8 }}>
                                        {/* Placeholder for Case Study Image */}
                                    </div>
                                    <div style={{ padding: '4rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                        <span style={{ fontSize: '1rem', color: project.color, fontWeight: '700', textTransform: 'uppercase', marginBottom: '1rem' }}>{project.client}</span>
                                        <h2 style={{ marginBottom: '1.5rem', fontSize: '2.5rem' }}>{project.title}</h2>
                                        <div style={{ marginTop: 'auto' }}>
                                            <p style={{ margin: 0, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.7 }}>Outcome</p>
                                            <p style={{ fontSize: '1.5rem', fontWeight: '700', color: 'white', margin: 0 }}>{project.result}</p>
                                        </div>
                                    </div>
                                </>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
            <style>{`
        @media (max-width: 992px) {
            .case-study-card { grid-template-columns: 1fr !important; grid-template-rows: 250px auto; }
            .case-study-card > div:nth-child(2) { order: -1; } /* Image on top */
        }
      `}</style>
        </div>
    );
}
