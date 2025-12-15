import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

function Chapter3({ onComplete }) {
    return (
        <div className="chapter3" style={{ padding: 'var(--space-xl) 0', textAlign: 'center' }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1>Chapter 3: Building Hierarchies 🏗️</h1>
                <p style={{ fontSize: 'var(--font-size-lg)', margin: 'var(--space-xl) 0', color: 'var(--color-text-secondary)' }}>
                    Why multiple layers? Layer 1 sees edges, Layer 2 combines into textures,
                    Layer 3 recognizes parts, Layer 4 understands whole objects!
                </p>

                <div className="glass" style={{ padding: 'var(--space-xl)', margin: 'var(--space-xl) auto', maxWidth: '800px', borderRadius: 'var(--radius-lg)' }}>
                    <h2>Hierarchical Structure</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)', marginTop: 'var(--space-xl)' }}>
                        <div style={{ padding: 'var(--space-lg)', background: 'var(--color-bg-secondary)', borderRadius: 'var(--radius-md)' }}>
                            <h3>📷 Input: Original Image</h3>
                            <p style={{ color: 'var(--color-text-tertiary)' }}>32×32 pixels, 3 RGB channels</p>
                        </div>

                        <div style={{ padding: 'var(--space-lg)', background: 'rgba(239, 68, 68, 0.1)', border: '2px solid #ef4444', borderRadius: 'var(--radius-md)' }}>
                            <h3>🔴 Layer 1: Edge Detection</h3>
                            <p style={{ color: 'var(--color-text-secondary)' }}>Detects vertical edges, horizontal edges, diagonal edges, color changes</p>
                        </div>

                        <div style={{ padding: 'var(--space-lg)', background: 'rgba(34, 197, 94, 0.1)', border: '2px solid #22c55e', borderRadius: 'var(--radius-md)' }}>
                            <h3>🟢 Layer 2: Textures & Patterns</h3>
                            <p style={{ color: 'var(--color-text-secondary)' }}>Combines edges → corners, stripes, circles, gradients</p>
                        </div>

                        <div style={{ padding: 'var(--space-lg)', background: 'rgba(59, 130, 246, 0.1)', border: '2px solid #3b82f6', borderRadius: 'var(--radius-md)' }}>
                            <h3>🔵 Layer 3: Object Parts</h3>
                            <p style={{ color: 'var(--color-text-secondary)' }}>Recognizes eyes, wheels, wings, windows, etc.</p>
                        </div>

                        <div style={{ padding: 'var(--space-lg)', background: 'rgba(168, 85, 247, 0.1)', border: '2px solid #a855f7', borderRadius: 'var(--radius-md)' }}>
                            <h3>🟣 Layer 4: Complete Objects</h3>
                            <p style={{ color: 'var(--color-text-secondary)' }}>Understands "This is a cat", "This is an airplane"</p>
                        </div>
                    </div>
                </div>

                <div className="glass" style={{ padding: 'var(--space-xl)', margin: 'var(--space-xl) auto', maxWidth: '600px', borderRadius: 'var(--radius-lg)', borderLeft: '4px solid var(--color-primary)' }}>
                    <h3>💡 Key Understanding</h3>
                    <ul style={{ textAlign: 'left', listStyle: 'none', padding: 0 }}>
                        <li style={{ padding: 'var(--space-sm) 0', color: 'var(--color-text-secondary)' }}>
                            ✅ <strong style={{ color: 'var(--color-primary)' }}>Shallow Layers</strong>: Simple features (edges, colors)
                        </li>
                        <li style={{ padding: 'var(--space-sm) 0', color: 'var(--color-text-secondary)' }}>
                            ✅ <strong style={{ color: 'var(--color-primary)' }}>Deep Layers</strong>: Complex concepts (objects, scenes)
                        </li>
                        <li style={{ padding: 'var(--space-sm) 0', color: 'var(--color-text-secondary)' }}>
                            ✅ <strong style={{ color: 'var(--color-primary)' }}>Progressive</strong>: From pixels to understanding
                        </li>
                    </ul>
                </div>

                <div style={{ paddingTop: 'var(--space-xl)' }}>
                    <button className="button button-primary" onClick={onComplete}>
                        Got it! Final Chapter <ChevronRight size={20} />
                    </button>
                </div>
            </motion.div>
        </div>
    )
}

export default Chapter3
