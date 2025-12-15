import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp, Activity, Zap } from 'lucide-react'
import './StatsPanel.css'

function StatsPanel({ featureMaps, layerName }) {
    // Calculate statistics from feature maps
    const stats = useMemo(() => {
        if (!featureMaps || featureMaps.length === 0) return null

        // Collect all activation values
        const allValues = []
        featureMaps.forEach(fm => {
            allValues.push(...fm.data)
        })

        // Calculate basic statistics
        const min = Math.min(...allValues)
        const max = Math.max(...allValues)
        const mean = allValues.reduce((a, b) => a + b, 0) / allValues.length
        const variance = allValues.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / allValues.length
        const std = Math.sqrt(variance)

        // Calculate histogram (10 bins)
        const bins = 10
        const binSize = (max - min) / bins
        const histogram = Array(bins).fill(0)
        allValues.forEach(val => {
            const binIndex = Math.min(Math.floor((val - min) / binSize), bins - 1)
            histogram[binIndex]++
        })

        // Prepare histogram data for chart
        const histogramData = histogram.map((count, i) => ({
            range: `${(min + i * binSize).toFixed(2)}`,
            count: count,
            percentage: ((count / allValues.length) * 100).toFixed(1)
        }))

        // Sort feature maps by intensity to get Top-K
        const sortedMaps = [...featureMaps]
            .sort((a, b) => b.intensity - a.intensity)
            .slice(0, 5)

        return {
            min: min.toFixed(4),
            max: max.toFixed(4),
            mean: mean.toFixed(4),
            std: std.toFixed(4),
            totalValues: allValues.length,
            histogramData,
            topK: sortedMaps
        }
    }, [featureMaps])

    if (!stats) return null

    return (
        <div className="stats-panel glass">
            <h3 className="stats-title">
                <Activity size={20} />
                📊 Activation Statistics
            </h3>

            {/* Basic Statistics */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-label">Min</div>
                    <div className="stat-value">{stats.min}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Max</div>
                    <div className="stat-value">{stats.max}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Mean</div>
                    <div className="stat-value">{stats.mean}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Std Dev</div>
                    <div className="stat-value">{stats.std}</div>
                </div>
            </div>

            {/* Histogram */}
            <div className="histogram-section">
                <h4 className="section-title">
                    <TrendingUp size={16} />
                    Activation Distribution
                </h4>
                <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={stats.histogramData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis
                            dataKey="range"
                            stroke="rgba(255,255,255,0.6)"
                            style={{ fontSize: '10px' }}
                        />
                        <YAxis
                            stroke="rgba(255,255,255,0.6)"
                            style={{ fontSize: '10px' }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(20, 20, 40, 0.9)',
                                border: '1px solid rgba(255,255,255,0.2)',
                                borderRadius: '8px',
                                color: '#fff'
                            }}
                            formatter={(value, name) => {
                                if (name === 'count') return [value, 'Count']
                                return [value, name]
                            }}
                        />
                        <Bar
                            dataKey="count"
                            fill="url(#colorGradient)"
                            radius={[4, 4, 0, 0]}
                        />
                        <defs>
                            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.8} />
                                <stop offset="100%" stopColor="#7b2cbf" stopOpacity={0.6} />
                            </linearGradient>
                        </defs>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Top-K Feature Maps */}
            <div className="topk-section">
                <h4 className="section-title">
                    <Zap size={16} />
                    Top-5 Highest Activations
                </h4>
                <div className="topk-list">
                    {stats.topK.map((fm, idx) => (
                        <div key={fm.id} className="topk-item">
                            <div className="topk-rank">#{idx + 1}</div>
                            <div className="topk-info">
                                <div className="topk-name">Filter {fm.id}</div>
                                <div className="topk-intensity">
                                    Intensity {(fm.intensity * 100).toFixed(1)}%
                                </div>
                            </div>
                            <div className="topk-bar">
                                <div
                                    className="topk-fill"
                                    style={{ width: `${fm.intensity * 100}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="stats-footer">
                <span className="stats-meta">
                    📈 Analyzed {stats.totalValues.toLocaleString()} activation values
                </span>
            </div>
        </div>
    )
}

export default StatsPanel
