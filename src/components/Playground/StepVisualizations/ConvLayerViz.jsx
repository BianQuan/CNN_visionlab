import { useState } from 'react'
import StatsPanel from './StatsPanel'
import './StepViz.css'

function ConvLayerViz({ data, layerName, layerNameEn, description }) {
    const [selectedMap, setSelectedMap] = useState(0)

    if (!data || !data.featureMaps) return null

    const currentMap = data.featureMaps[selectedMap]

    return (
        <div className="step-viz-container glass">
            <div className="viz-header">
                <h2>🔍 {layerName}</h2>
                <p className="viz-description">
                    {description}
                </p>
            </div>

            <div className="viz-content">
                <div className="layer-stats glass-inner">
                    <h3>Layer Info</h3>
                    <div className="stat-grid">
                        <div className="stat-item">
                            <span className="stat-label">Filters:</span>
                            <span className="stat-value">{data.filterCount}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">Output:</span>
                            <span className="stat-value">
                                {data.outputSize[0]}×{data.outputSize[1]}×{data.outputSize[2]}
                            </span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">Showing:</span>
                            <span className="stat-value">{data.featureMaps.length} / {data.filterCount}</span>
                        </div>
                    </div>
                </div>

                <div className="feature-maps-section">
                    <h3>📊 Feature Maps</h3>
                    <p className="section-hint">Click to view details</p>

                    <div className="feature-maps-grid-large">
                        {data.featureMaps.map((map, index) => (
                            <div
                                key={map.id}
                                className={`feature-map-card ${selectedMap === index ? 'selected' : ''}`}
                                onClick={() => setSelectedMap(index)}
                                style={{
                                    background: `linear-gradient(135deg, 
                                        rgba(102, 126, 234, ${map.intensity}) 0%, 
                                        rgba(118, 75, 162, ${map.intensity * 0.8}) 100%)`
                                }}
                            >
                                <span className="map-number">{index + 1}</span>
                                <div className="intensity-bar">
                                    <div
                                        className="intensity-fill"
                                        style={{ width: `${map.intensity * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="selected-map-detail glass-inner">
                    <h3>🔎 Feature Map #{selectedMap + 1} Details</h3>
                    <div className="map-detail-content">
                        <div className="map-visualization">
                            <canvas
                                width={currentMap.size}
                                height={currentMap.size}
                                ref={canvas => {
                                    if (canvas && currentMap.data) {
                                        renderFeatureMap(canvas, currentMap.data, currentMap.size)
                                    }
                                }}
                            />
                        </div>
                        <div className="map-info">
                            <div className="info-row">
                                <span>Intensity:</span>
                                <strong>{(currentMap.intensity * 100).toFixed(1)}%</strong>
                            </div>
                            <div className="info-row">
                                <span>Size:</span>
                                <strong>{currentMap.size}×{currentMap.size}</strong>
                            </div>
                            <p className="map-explanation">
                                {currentMap.intensity > 0.7 ?
                                    '🔥 High activation: Strong feature detected' :
                                    currentMap.intensity > 0.3 ?
                                        '⚡ Medium: Partial feature' :
                                        '💤 Low: Weak feature'
                                }
                            </p>
                        </div>
                    </div>
                </div>

                {/* Statistical Analysis Panel */}
                <StatsPanel featureMaps={data.featureMaps} layerName={layerName} />

                <div className="explanation glass-inner">
                    <h4>💡 What's happening here?</h4>
                    <p>
                        Each feature map is produced by a filter that detects a specific pattern (like edges, textures).<br />
                        Each feature map is produced by one filter, detecting specific patterns (edges, textures).
                    </p>
                    <p>
                        Stronger activation (brighter color) means the filter found the pattern it's "looking for".<br />
                        Stronger activation (brighter color) means the filter found its "target" pattern in the image.
                    </p>
                </div>
            </div>
        </div>
    )
}

function renderFeatureMap(canvas, data, size) {
    const ctx = canvas.getContext('2d')
    const imageData = ctx.createImageData(size, size)

    for (let i = 0; i < data.length; i++) {
        const value = Math.floor(data[i] * 255)
        const index = i * 4
        imageData.data[index] = value      // R
        imageData.data[index + 1] = value  // G
        imageData.data[index + 2] = value  // B
        imageData.data[index + 3] = 255    // A
    }

    ctx.putImageData(imageData, 0, 0)
}

export default ConvLayerViz
