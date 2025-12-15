import './StepViz.css'

function PoolingViz({ stepId, poolNum, data }) {
    const poolingInfo = {
        1: { before: '112×112', after: '56×56', desc: 'Reduce feature map size by half, retain most important information' },
        2: { before: '56×56', after: '28×28', desc: 'Continue reducing, focus on key features' },
        3: { before: '28×28', after: '14×14', desc: 'Final pooling, extract most abstract features' }
    }

    const info = poolingInfo[poolNum] || poolingInfo[1]

    return (
        <div className="step-viz-container glass">
            <div className="viz-header">
                <h2>⬇️ Pooling Layer {poolNum}</h2>
                <p className="viz-description">
                    Max Pooling (2×2) - Reducing feature map size
                </p>
            </div>

            <div className="viz-content">
                <div className="pooling-visualization">
                    <div className="pooling-comparison">
                        <div className="pool-box before">
                            <div className="pool-label">Before</div>
                            <div className="pool-grid large">
                                {Array(16).fill(0).map((_, i) => (
                                    <div key={i} className="pool-cell">
                                        {Math.floor(Math.random() * 10)}
                                    </div>
                                ))}
                            </div>
                            <div className="pool-size">{info.before}</div>
                        </div>

                        <div className="pool-arrow">
                            <div>Max Pool</div>
                            <div className="arrow-icon">→</div>
                            <div>2×2</div>
                        </div>

                        <div className="pool-box after">
                            <div className="pool-label">After</div>
                            <div className="pool-grid small">
                                {Array(4).fill(0).map((_, i) => (
                                    <div key={i} className="pool-cell highlighted">
                                        {Math.floor(Math.random() * 10)}
                                    </div>
                                ))}
                            </div>
                            <div className="pool-size">{info.after}</div>
                        </div>
                    </div>

                    <div className="pooling-explanation glass-inner">
                        <h3>🔧 How it works</h3>
                        <ol>
                            <li>Divide into 2×2 blocks</li>
                            <li>Take maximum value from each block</li>
                            <li>Keep strongest activations, discard weak ones</li>
                            <li>Output size becomes 1/4 of original</li>
                        </ol>
                    </div>

                    <div className="pooling-benefits glass-inner">
                        <h3>✨ Why pooling?</h3>
                        <div className="benefits-grid">
                            <div className="benefit-item">
                                <span className="benefit-icon">📉</span>
                                <div>
                                    <strong>Reduce computation</strong>
                                </div>
                            </div>
                            <div className="benefit-item">
                                <span className="benefit-icon">🎯</span>
                                <div>
                                    <strong>Extract key features</strong>
                                </div>
                            </div>
                            <div className="benefit-item">
                                <span className="benefit-icon">🛡️</span>
                                <div>
                                    <strong>Increase robustness</strong>
                                </div>
                            </div>
                            <div className="benefit-item">
                                <span className="benefit-icon">🔀</span>
                                <div>
                                    <strong>Position invariance</strong>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="explanation glass-inner">
                        <h4>💡 Key Point</h4>
                        <p>{info.desc}</p>
                        <p>
                            Pooling layers don't learn parameters, just select maximum values.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PoolingViz
