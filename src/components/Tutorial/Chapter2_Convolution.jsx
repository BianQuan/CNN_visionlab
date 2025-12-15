import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, Play, Pause } from 'lucide-react'
import './Chapter2.css'

function Chapter2({ onComplete }) {
    const [isAnimating, setIsAnimating] = useState(false)
    const [filterX, setFilterX] = useState(0)
    const [filterY, setFilterY] = useState(0)
    const [selectedFilter, setSelectedFilter] = useState('edge')
    const [customFilter, setCustomFilter] = useState([
        [-1, -1, -1],
        [-1, 8, -1],
        [-1, -1, -1]
    ])

    // Predefined filters
    const filters = {
        edge: {
            name: 'Edge Detection',
            matrix: [[-1, -1, -1], [-1, 8, -1], [-1, -1, -1]],
            description: 'Detects edges and outlines in the image'
        },
        blur: {
            name: 'Blur',
            matrix: [[1 / 9, 1 / 9, 1 / 9], [1 / 9, 1 / 9, 1 / 9], [1 / 9, 1 / 9, 1 / 9]],
            description: 'Makes the image blurry and soft'
        },
        sharpen: {
            name: 'Sharpen',
            matrix: [[0, -1, 0], [-1, 5, -1], [0, -1, 0]],
            description: 'Enhances image details'
        }
    }

    // Sample 5x5 image for demonstration
    const sampleImage = [
        [100, 100, 100, 100, 100],
        [100, 200, 200, 200, 100],
        [100, 200, 255, 200, 100],
        [100, 200, 200, 200, 100],
        [100, 100, 100, 100, 100]
    ]

    // Animate filter sliding
    useEffect(() => {
        if (isAnimating) {
            const interval = setInterval(() => {
                setFilterX((prev) => {
                    if (prev >= 2) {
                        setFilterY((y) => {
                            if (y >= 2) {
                                setIsAnimating(false)
                                return 0
                            }
                            return y + 1
                        })
                        return 0
                    }
                    return prev + 1
                })
            }, 800)
            return () => clearInterval(interval)
        }
    }, [isAnimating])

    // Calculate convolution result at current position
    const calculateConvolution = () => {
        let sum = 0
        const filter = filters[selectedFilter].matrix

        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                const imgValue = sampleImage[filterY + i][filterX + j]
                const filterValue = filter[i][j]
                sum += imgValue * filterValue
            }
        }
        return Math.max(0, Math.min(255, Math.round(sum)))
    }

    return (
        <div className="chapter2">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="chapter-header"
            >
                <h1>Chapter 2: Filters & Convolution 🔍</h1>
                <p className="chapter-intro">
                    What does "convolution" mean in CNNs?
                    Simply put, it's sliding a small window (filter) over the image to detect specific patterns!
                </p>
            </motion.div>

            {/* Filter Selection */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="filter-selection"
            >
                <h2>🎯 Select Filter Type</h2>
                <div className="filter-buttons">
                    {Object.entries(filters).map(([key, filter]) => (
                        <button
                            key={key}
                            className={`filter-btn ${selectedFilter === key ? 'active' : ''}`}
                            onClick={() => setSelectedFilter(key)}
                        >
                            <div className="filter-name">{filter.name}</div>
                            <div className="filter-desc">{filter.description}</div>
                        </button>
                    ))}
                </div>
            </motion.div>

            {/* Convolution Animation */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="convolution-demo glass"
            >
                <h2>🎬 Convolution Animation</h2>
                <p>Watch how the filter slides over the image and calculates output values at each position</p>

                <div className="demo-controls">
                    <button
                        className="button button-primary"
                        onClick={() => setIsAnimating(!isAnimating)}
                    >
                        {isAnimating ? <><Pause size={20} /> Pause</> : <><Play size={20} /> Play Animation</>}
                    </button>
                </div>

                <div className="convolution-container">
                    {/* Input Image */}
                    <div className="conv-section">
                        <h3>Input Image (5×5)</h3>
                        <div className="image-grid">
                            {sampleImage.map((row, y) =>
                                row.map((value, x) => (
                                    <div
                                        key={`img-${y}-${x}`}
                                        className={`grid-cell ${x >= filterX && x < filterX + 3 &&
                                            y >= filterY && y < filterY + 3
                                            ? 'highlighted'
                                            : ''
                                            }`}
                                        style={{
                                            backgroundColor: `rgb(${value}, ${value}, ${value})`,
                                            color: value > 128 ? '#000' : '#fff'
                                        }}
                                    >
                                        {value}
                                    </div>
                                ))
                            )}
                            {/* Filter Overlay */}
                            <motion.div
                                className="filter-overlay"
                                animate={{
                                    left: `${filterX * 20}%`,
                                    top: `${filterY * 20}%`
                                }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="filter-grid">
                                    {filters[selectedFilter].matrix.map((row, i) =>
                                        row.map((value, j) => (
                                            <div key={`filter-${i}-${j}`} className="filter-cell">
                                                {typeof value === 'number' ? value.toFixed(1) : value}
                                            </div>
                                        ))
                                    )}
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Calculation */}
                    <div className="conv-section calculation-section">
                        <h3>⚡ Calculation Process</h3>
                        <div className="calculation-display">
                            <div className="calc-formula">
                                {filters[selectedFilter].matrix.map((row, i) =>
                                    row.map((filterVal, j) => {
                                        const imgVal = sampleImage[filterY + i][filterX + j]
                                        const product = imgVal * filterVal
                                        return (
                                            <div key={`calc-${i}-${j}`} className="calc-step">
                                                {imgVal} × {typeof filterVal === 'number' ? filterVal.toFixed(1) : filterVal} = {typeof product === 'number' ? product.toFixed(1) : product}
                                            </div>
                                        )
                                    })
                                )}
                            </div>
                            <div className="calc-result">
                                <strong>Sum: {calculateConvolution()}</strong>
                            </div>
                        </div>
                    </div>

                    {/* Output */}
                    <div className="conv-section">
                        <h3>Output Feature Map (3×3)</h3>
                        <div className="output-grid">
                            {[0, 1, 2].map((y) =>
                                [0, 1, 2].map((x) => {
                                    const isActive = x === filterX && y === filterY
                                    return (
                                        <motion.div
                                            key={`out-${y}-${x}`}
                                            className={`output-cell ${isActive ? 'active' : ''}`}
                                            animate={{
                                                scale: isActive ? 1.1 : 1,
                                                backgroundColor: isActive ? 'var(--color-primary)' : 'var(--color-surface)'
                                            }}
                                        >
                                            {isActive ? calculateConvolution() : '?'}
                                        </motion.div>
                                    )
                                })
                            )}
                        </div>
                    </div>
                </div>

                <div className="convolution-explanation">
                    <h4>🤔 What is happening?</h4>
                    <ol>
                        <li><strong>Sliding</strong>: The 3×3 filter slides over the 5×5 image</li>
                        <li><strong>Multiplication</strong>: Each number in the filter is multiplied by the corresponding image area</li>
                        <li><strong>Summation</strong>: The 9 products are added up to get one output value</li>
                        <li><strong>Repeat</strong>: Move to the next position and repeat the calculation</li>
                    </ol>
                </div>
            </motion.div>

            {/* Key Takeaways */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="takeaways glass"
            >
                <h3>💡 Key Takeaways</h3>
                <ul>
                    <li>✅ <strong>Filters</strong> are small number matrices (e.g. 3×3)</li>
                    <li>✅ <strong>Convolution</strong> is the filter sliding and computing</li>
                    <li>✅ Different filters detect different patterns (edges, blur, sharpen)</li>
                    <li>✅ The output <strong>Feature Maps</strong> show where patterns are detected</li>
                    <li>✅ CNNs <strong>automatically learn</strong> the most useful filters!</li>
                </ul>
            </motion.div>

            <div className="chapter-navigation">
                <button
                    className="button button-primary"
                    onClick={onComplete}
                >
                    Got it, Continue <ChevronRight size={20} />
                </button>
            </div>
        </div>
    )
}

export default Chapter2
