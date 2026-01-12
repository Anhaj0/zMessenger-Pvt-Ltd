import { motion } from 'framer-motion';

export default function Services() {
    const services = [
        {
            title: "Digital Strategy",
            desc: "We don't guess; we plot. Our strategies are built on deep market research and consumer behavioral data.",
            features: ["Market Analysis", "Competitor Auditing", "Digital Transformation Roadmaps"]
        },
        {
            title: "Performance Marketing",
            desc: "Campaigns that pay for themselves. We optimize every cent of ad spend for maximum ROI.",
            features: ["PPC & SEM", "Social Media Advertising", "Progammatic Buying"]
        },
        {
            title: "Brand Experience",
            desc: "Creating memorable touchpoints that turn casual browsers into loyal brand advocates.",
            features: ["UI/UX Design", "Content Strategy", "Brand Identity"]
        },
        {
            title: "Tech Solutions",
            desc: "Robust, scalable, and secure development for the modern web ecosystem.",
            features: ["Web Applications", "Mobile Apps", "eCommerce Platforms"]
        }
    ];

    return (
        <div style={{ paddingTop: '8rem' }}>
            <div className="container">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h1 style={{ marginBottom: '1.5rem' }}>Our Expertise</h1>
                    <p style={{ maxWidth: '700px', fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '5rem' }}>
                        A full-service digital suite designed for the modern CMO. We handle everything from the big idea to the final click.
                    </p>
                </motion.div>

                <div style={{ display: 'grid', gap: '4rem' }}>
                    {services.map((service, i) => (
                        <motion.div
                            key={service.title}
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            style={{
                                display: 'grid',
                                gridTemplateColumns: '1fr 2fr',
                                gap: '4rem',
                                padding: '3rem 0',
                                borderTop: '1px solid rgba(255,255,255,0.1)',
                                alignItems: 'start'
                            }}
                            className="service-row"
                        >
                            <div>
                                <span style={{ color: 'var(--primary)', fontSize: '1.2rem', fontWeight: '600', display: 'block', marginBottom: '1rem' }}>0{i + 1}</span>
                                <h2 style={{ fontSize: '2.5rem' }}>{service.title}</h2>
                            </div>
                            <div>
                                <p style={{ fontSize: '1.25rem', marginBottom: '2rem', color: '#e5e5e5' }}>{service.desc}</p>
                                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                    {service.features.map(f => (
                                        <span key={f} style={{
                                            background: 'rgba(255,255,255,0.05)',
                                            padding: '0.5rem 1rem',
                                            borderRadius: '4px',
                                            fontSize: '0.9rem',
                                            color: 'var(--text-secondary)'
                                        }}>
                                            {f}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
            .service-row { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
            .service-row h2 { fontSize: 2rem !important; }
        }
      `}</style>
        </div>
    );
}
