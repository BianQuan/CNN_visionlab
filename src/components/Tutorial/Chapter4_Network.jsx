import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

function Chapter4({ onComplete, onReturnHome }) {
    const handleComplete = () => {
        onComplete()
        // Return home after marking chapter complete
        setTimeout(() => {
            if (onReturnHome) {
                onReturnHome()
            }
        }, 1500)
    }

    return (
        <div className="chapter4" style={{ padding: 'var(--space-xl) 0', textAlign: 'center' }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1>Chapter 4: Complete CNN Network 🧠</h1>
                <p style={{ fontSize: 'var(--font-size-lg)', margin: 'var(--space-xl) 0', color: 'var(--color-text-secondary)' }}>
                    Let's connect everything and see how an image flows from input to final prediction!
                </p>

                <div className="glass" style={{ padding: 'var(--space-2xl)', margin: 'var(--space-xl) auto', maxWidth: '900px', borderRadius: 'var(--radius-lg)' }}>
                    <h2 style={{ marginBottom: 'var(--space-xl)' }}>🎬 Complete Flow</h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                        {[
                            { step: 1, title: 'Input Image', desc: '32×32 color image, 3 channels (RGB)', icon: '📷', color: '#6366f1' },
                            { step: 2, title: 'Conv Layer 1', desc: '32 filters detect edges → 32 feature maps', icon: '🔍', color: '#ef4444' },
                            { step: 3, title: 'Pooling 1', desc: 'Reduces size, keeps important info', icon: '⬇️', color: '#f59e0b' },
                            { step: 4, title: 'Conv Layer 2', desc: '64 filters detect textures → 64 feature maps', icon: '🎨', color: '#22c55e' },
                            { step: 5, title: 'Pooling 2', desc: 'Reduces size again', icon: '⬇️', color: '#f59e0b' },
                            { step: 6, title: 'Conv Layer 3', desc: '128 filters detect parts → 128 feature maps', icon: '🧩', color: '#3b82f6' },
                            { step: 7, title: 'Pooling 3', desc: 'Reduces size again', icon: '⬇️', color: '#f59e0b' },
                            { step: 8, title: 'Conv Layer 4', desc: '256 filters understand objects → 256 feature maps', icon: '🚀', color: '#a855f7' },
                            { step: 9, title: 'Fully Connected', desc: 'Combines all information', icon: '🔗', color: '#ec4899' },
                            { step: 10, title: 'Output Prediction', desc: 'Probabilities for 10 classes: Airplane 80%, Car 15%...', icon: '🎯', color: '#10b981' }
                        ].map((item, index) => (
                            <motion.div
                                key={item.step}
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--space-md)',
                                    padding: 'var(--space-md)',
                                    background: 'var(--color-bg-secondary)',
                                    borderRadius: 'var(--radius-md)',
                                    borderLeft: `4px solid ${item.color}`
                                }}
                            >
                                <div style={{ fontSize: '2rem' }}>{item.icon}</div>
                                <div style={{ flex: 1, textAlign: 'left' }}>
                                    <div style={{ fontWeight: 600, marginBottom: '4px' }}>{item.title}</div>
                                    <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)' }}>{item.desc}</div>
                                </div>
                                <div style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '50%',
                                    background: item.color,
                                    color: 'white',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 'bold',
                                    fontSize: 'var(--font-size-sm)'
                                }}>
                                    {item.step}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="glass" style={{ padding: 'var(--space-xl)', margin: 'var(--space-xl) auto', maxWidth: '700px', borderRadius: 'var(--radius-lg)', background: 'rgba(16, 185, 129, 0.1)', border: '2px solid #10b981' }}>
                    <h3 style={{ color: '#10b981', marginBottom: 'var(--space-lg)' }}>🎉 Congratulations! You understand CNNs!</h3>
                    <div style={{ textAlign: 'left', maxWidth: '500px', margin: '0 auto' }}>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ padding: 'var(--space-sm) 0', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                                <Check size={20} color="#10b981" /> Images are made of pixels (RGB values)
                            </li>
                            <li style={{ padding: 'var(--space-sm) 0', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                                <Check size={20} color="#10b981" /> Convolution uses filters to detect patterns
                            </li>
                            <li style={{ padding: 'var(--space-sm) 0', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                                <Check size={20} color="#10b981" /> Multi-layer networks learn hierarchical features
                            </li>
                            <li style={{ padding: 'var(--space-sm) 0', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                                <Check size={20} color="#10b981" /> From pixels → edges → textures → parts → objects
                            </li>
                        </ul>
                    </div>
                    <p style={{ marginTop: 'var(--space-lg)', color: 'var(--color-text-secondary)' }}>
                        Now you can go to <strong>Playground Mode</strong> to explore a real CNN model!
                    </p>
                </div>

                <div style={{ paddingTop: 'var(--space-xl)' }}>
                    <button className="button button-primary" onClick={handleComplete} style={{ fontSize: 'var(--font-size-lg)', padding: 'var(--space-md) var(--space-xl)' }}>
                        <Check size={24} /> Tutorial Complete!
                    </button>
                </div>
            </motion.div>
        </div>
    )
}

export default Chapter4
