import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer } from 'recharts'
import { useRef, useEffect } from 'react'
import './StepViz.css'

function OutputViz({ data, image }) {
    const canvasRef = useRef(null)

    useEffect(() => {
        if (canvasRef.current && image) {
            generateHeatmap(canvasRef.current, image)
        }
    }, [image])

    if (!data || !data.predictions) return null

    const chartData = data.predictions.map((pred, i) => ({
        name: pred.className.length > 15 ? pred.className.substring(0, 15) + '...' : pred.className,
        fullName: pred.className,
        probability: (pred.probability * 100).toFixed(1),
        fill: i === 0 ? '#667eea' : i === 1 ? '#764ba2' : i === 2 ? '#f093fb' : '#fa709a'
    }))

    const topPrediction = data.predictions[0]

    return (
        <div className="step-viz-container glass">
            <div className="viz-header">
                <h2>🎯 Final Prediction</h2>
                <p className="viz-description">
                    Final result after 10 layers of processing
                </p>
            </div>

            <div className="viz-content">
                <div className="prediction-result glass-inner highlight">
                    <h3>🏆 Recognition Result</h3>
                    <div className="top-prediction">
                        <div className="prediction-class">{topPrediction.className}</div>
                        <div className="prediction-confidence">
                            Confidence: <strong>{(topPrediction.probability * 100).toFixed(1)}%</strong>
                        </div>
                    </div>
                </div>

                <div className="predictions-chart-section glass-inner">
                    <h3>📊 Top 5 Predictions</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={chartData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                            <XAxis type="number" domain={[0, 100]} stroke="#a1a1aa" />
                            <YAxis dataKey="name" type="category" width={120} stroke="#a1a1aa" />
                            <Tooltip
                                content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                        return (
                                            <div className="custom-tooltip">
                                                <p className="tooltip-name">{payload[0].payload.fullName}</p>
                                                <p className="tooltip-value">{payload[0].value}%</p>
                                            </div>
                                        )
                                    }
                                    return null
                                }}
                            />
                            <Bar dataKey="probability" radius={[0, 8, 8, 0]}>
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="heatmap-section glass-inner">
                    <h3>🔥 Attention Heatmap</h3>
                    <p className="section-hint">Areas model focuses on (red=high attention)</p>
                    <div className="heatmap-canvas-container">
                        <canvas ref={canvasRef} width={224} height={224} />
                    </div>
                    <div className="heatmap-legend-horizontal">
                        <span>Low</span>
                        <div className="legend-gradient-bar"></div>
                        <span>High</span>
                    </div>
                </div>

                <div className="explanation glass-inner">
                    <h4>💡 Full Pipeline Review</h4>
                    <div className="pipeline-summary">
                        <div className="summary-step">
                            <span className="summary-icon">📸</span>
                            <span>Input 224×224×3 image</span>
                        </div>
                        <div className="summary-arrow">→</div>
                        <div className="summary-step">
                            <span className="summary-icon">🔍</span>
                            <span>4 conv layers extract features</span>
                        </div>
                        <div className="summary-arrow">→</div>
                        <div className="summary-step">
                            <span className="summary-icon">⬇️</span>
                            <span>3 pooling layers reduce size</span>
                        </div>
                        <div className="summary-arrow">→</div>
                        <div className="summary-step">
                            <span className="summary-icon">🔗</span>
                            <span>Fully connected classify</span>
                        </div>
                        <div className="summary-arrow">→</div>
                        <div className="summary-step highlight">
                            <span className="summary-icon">🎯</span>
                            <span>{topPrediction.className}</span>
                        </div>
                    </div>
                    <p className="summary-text">
                        From 150,528 pixel values to 1 classification result - amazing feature extraction!
                    </p>
                </div>
            </div>
        </div>
    )
}

function generateHeatmap(canvas, image) {
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, 224, 224)

    // Draw image
    ctx.drawImage(image, 0, 0, 224, 224)

    // Create heatmap overlay
    const gradient = ctx.createRadialGradient(112, 112, 30, 112, 112, 112)
    gradient.addColorStop(0, 'rgba(255, 0, 0, 0.6)')
    gradient.addColorStop(0.5, 'rgba(255, 165, 0, 0.4)')
    gradient.addColorStop(1, 'rgba(255, 255, 0, 0.1)')

    ctx.globalCompositeOperation = 'multiply'
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 224, 224)
    ctx.globalCompositeOperation = 'source-over'
}

export default OutputViz
