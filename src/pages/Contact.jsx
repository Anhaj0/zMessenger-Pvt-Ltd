import { motion } from 'framer-motion';

export default function Contact() {
    return (
        <div style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
            <div className="container">
                <div className="grid-responsive" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem' }}>
                    <div>
                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            style={{ fontSize: '4rem', marginBottom: '2rem' }}
                        >
                            Let's create <br />
                            <span className="text-gradient">impact.</span>
                        </motion.h1>
                        <p style={{ fontSize: '1.25rem', marginBottom: '3rem', maxWidth: '450px' }}>
                            Whether you have a specific project in mind or just want to explore what's possible, we're ready to listen.
                        </p>

                        <div style={{ marginBottom: '3rem' }}>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Contact</h3>
                            <p>hello@zmessenger.lk</p>
                            <p>+94 11 234 5678</p>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Headquarters</h3>
                            <p>No. 123, Arcade Independence Square,</p>
                            <p>Colombo 07, Sri Lanka</p>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        style={{ background: 'var(--bg-card)', padding: '3rem', borderRadius: '16px' }}
                    >
                        <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#a1a1aa' }}>Your Name</label>
                                <input type="text" style={{ width: '100%', padding: '1rem', background: '#0a0a0a', border: '1px solid #333', color: 'white', borderRadius: '8px' }} placeholder="John Doe" />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#a1a1aa' }}>Work Email</label>
                                <input type="email" style={{ width: '100%', padding: '1rem', background: '#0a0a0a', border: '1px solid #333', color: 'white', borderRadius: '8px' }} placeholder="john@company.com" />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#a1a1aa' }}>Project Type</label>
                                <select style={{ width: '100%', padding: '1rem', background: '#0a0a0a', border: '1px solid #333', color: 'white', borderRadius: '8px' }}>
                                    <option>Digital Strategy</option>
                                    <option>Web/App Development</option>
                                    <option>Marketing Campaign</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#a1a1aa' }}>Message</label>
                                <textarea style={{ width: '100%', padding: '1rem', background: '#0a0a0a', border: '1px solid #333', color: 'white', borderRadius: '8px', minHeight: '150px' }} placeholder="Tell us about your goals..."></textarea>
                            </div>
                            <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Send Message</button>
                        </form>
                    </motion.div>
                </div>
            </div>
            <style>{`
        @media (max-width: 992px) {
            .grid-responsive { grid-template-columns: 1fr !important; gap: 3rem !important; }
            h1 { font-size: 3rem !important; }
        }
      `}</style>
        </div>
    );
}
