import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, Info } from 'lucide-react'
import './Chapter1.css'

function Chapter1({ onComplete }) {
    const [showRGB, setShowRGB] = useState(false)
    const [selectedPixel, setSelectedPixel] = useState(null)
    const [resolution, setResolution] = useState(8)

    // Sample image data (8x8 grid)
    const sampleImage = [
        [{ r: 200, g: 220, b: 255 }, { r: 190, g: 210, b: 250 }, { r: 180, g: 200, b: 245 }, { r: 170, g: 190, b: 240 }, { r: 160, g: 180, b: 235 }, { r: 150, g: 170, b: 230 }, { r: 140, g: 160, b: 225 }, { r: 130, g: 150, b: 220 }],
        [{ r: 190, g: 210, b: 250 }, { r: 180, g: 200, b: 245 }, { r: 255, g: 200, b: 150 }, { r: 255, g: 200, b: 150 }, { r: 150, g: 170, b: 230 }, { r: 140, g: 160, b: 225 }, { r: 130, g: 150, b: 220 }, { r: 120, g: 140, b: 215 }],
        [{ r: 180, g: 200, b: 245 }, { r: 255, g: 200, b: 150 }, { r: 50, g: 50, b: 50 }, { r: 50, g: 50, b: 50 }, { r: 255, g: 200, b: 150 }, { r: 130, g: 150, b: 220 }, { r: 120, g: 140, b: 215 }, { r: 110, g: 130, b: 210 }],
        [{ r: 170, g: 190, b: 240 }, { r: 255, g: 200, b: 150 }, { r: 50, g: 50, b: 50 }, { r: 50, g: 50, b: 50 }, { r: 255, g: 200, b: 150 }, { r: 120, g: 140, b: 215 }, { r: 110, g: 130, b: 210 }, { r: 100, g: 120, b: 205 }],
        [{ r: 160, g: 180, b: 235 }, { r: 150, g: 170, b: 230 }, { r: 255, g: 200, b: 150 }, { r: 255, g: 200, b: 150 }, { r: 140, g: 160, b: 225 }, { r: 130, g: 150, b: 220 }, { r: 100, g: 120, b: 205 }, { r: 90, g: 110, b: 200 }],
        [{ r: 150, g: 170, b: 230 }, { r: 140, g: 160, b: 225 }, { r: 255, g: 150, b: 100 }, { r: 255, g: 150, b: 100 }, { r: 255, g: 150, b: 100 }, { r: 100, g: 120, b: 205 }, { r: 90, g: 110, b: 200 }, { r: 80, g: 100, b: 195 }],
        [{ r: 140, g: 160, b: 225 }, { r: 130, g: 150, b: 220 }, { r: 120, g: 140, b: 215 }, { r: 255, g: 150, b: 100 }, { r: 90, g: 110, b: 200 }, { r: 90, g: 110, b: 200 }, { r: 80, g: 100, b: 195 }, { r: 70, g: 90, b: 190 }],
        [{ r: 130, g: 150, b: 220 }, { r: 120, g: 140, b: 215 }, { r: 110, g: 130, b: 210 }, { r: 100, g: 120, b: 205 }, { r: 80, g: 100, b: 195 }, { r: 80, g: 100, b: 195 }, { r: 70, g: 90, b: 190 }, { r: 60, g: 80, b: 185 }]
    ]

    return (
        <div className="chapter1">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="chapter-header"
            >
                <h1>Chapter 1: What is an Image? 🖼️</h1>
                <p className="chapter-intro">
                    For humans, images are cats, airplanes, flowers...
                    But to computers, images are just huge <strong>grids of numbers</strong>.
                </p>
            </motion.div>

            {/* Interactive Pixel Grid */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="interactive-section glass"
            >
                <h2>🔍 Interactive Demo: Explore Pixels</h2>
                <p>This is a simplified 8×8 image (real images are usually hundreds×hundreds of pixels).
                    <strong>Hover over any square</strong> to see its RGB values!</p>

                <div className="pixel-grid-container">
                    <div
                        className="pixel-grid"
                        style={{
                            gridTemplateColumns: `repeat(${resolution}, 1fr)`
                        }}
                    >
                        {sampleImage.map((row, y) =>
                            row.map((pixel, x) => (
                                <motion.div
                                    key={`${y}-${x}`}
                                    className={`pixel ${selectedPixel?.x === x && selectedPixel?.y === y ? 'selected' : ''}`}
                                    style={{
                                        backgroundColor: `rgb(${pixel.r}, ${pixel.g}, ${pixel.b})`
                                    }}
                                    whileHover={{ scale: 1.2, zIndex: 10 }}
                                    onMouseEnter={() => setSelectedPixel({ x, y, ...pixel })}
                                    onMouseLeave={() => setSelectedPixel(null)}
                                />
                            ))
                        )}
                    </div>

                    {selectedPixel && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="pixel-info glass"
                        >
                            <h3>Pixel ({selectedPixel.x}, {selectedPixel.y})</h3>
                            <div className="rgb-values">
                                <div className="rgb-bar" style={{ background: '#ef4444' }}>
                                    <span>R</span>
                                    <strong>{selectedPixel.r}</strong>
                                </div>
                                <div className="rgb-bar" style={{ background: '#22c55e' }}>
                                    <span>G</span>
                                    <strong>{selectedPixel.g}</strong>
                                </div>
                                <div className="rgb-bar" style={{ background: '#3b82f6' }}>
                                    <span>B</span>
                                    <strong>{selectedPixel.b}</strong>
                                </div>
                            </div>
                            <p className="rgb-explanation">
                                This pixel color is: Red({selectedPixel.r}) + Green({selectedPixel.g}) + Blue({selectedPixel.b})
                            </p>
                        </motion.div>
                    )}
                </div>
            </motion.div>

            {/* RGB Channels */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="rgb-section"
            >
                <h2>🎨 RGB Channel Decomposition</h2>
                <p>Each color image is actually composed of 3 layers: Red, Green, Blue</p>

                <button
                    className="button button-primary"
                    onClick={() => setShowRGB(!showRGB)}
                >
                    {showRGB ? 'Merge Channels' : 'Split Channels'}
                </button>

                {showRGB && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="rgb-channels"
                    >
                        <div className="channel">
                            <h3 style={{ color: '#ef4444' }}>🔴 Red Channel</h3>
                            <div className="mini-grid red-channel">
                                {sampleImage.map((row, y) =>
                                    row.map((pixel, x) => (
                                        <div
                                            key={`r-${y}-${x}`}
                                            className="mini-pixel"
                                            style={{ backgroundColor: `rgb(${pixel.r}, 0, 0)` }}
                                        />
                                    ))
                                )}
                            </div>
                        </div>

                        <div className="channel">
                            <h3 style={{ color: '#22c55e' }}>🟢 Green Channel</h3>
                            <div className="mini-grid green-channel">
                                {sampleImage.map((row, y) =>
                                    row.map((pixel, x) => (
                                        <div
                                            key={`g-${y}-${x}`}
                                            className="mini-pixel"
                                            style={{ backgroundColor: `rgb(0, ${pixel.g}, 0)` }}
                                        />
                                    ))
                                )}
                            </div>
                        </div>

                        <div className="channel">
                            <h3 style={{ color: '#3b82f6' }}>🔵 Blue Channel</h3>
                            <div className="mini-grid blue-channel">
                                {sampleImage.map((row, y) =>
                                    row.map((pixel, x) => (
                                        <div
                                            key={`b-${y}-${x}`}
                                            className="mini-pixel"
                                            style={{ backgroundColor: `rgb(0, 0, ${pixel.b})` }}
                                        />
                                    ))
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </motion.div>

            {/* Key Takeaways */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="takeaways glass"
            >
                <div className="takeaway-header">
                    <Info size={24} />
                    <h3>Key Takeaways</h3>
                </div>
                <ul>
                    <li>✅ Images are <strong>pixel grids</strong>, each pixel is a small square</li>
                    <li>✅ Each pixel is represented by <strong>3 numbers</strong>: Red, Green, Blue</li>
                    <li>✅ Values range from <strong>0-255</strong> (0=none, 255=max)</li>
                    <li>✅ When computers process images, they're <strong>processing these numbers</strong></li>
                </ul>
            </motion.div>

            <div className="chapter-navigation">
                <button
                    className="button button-primary"
                    onClick={onComplete}
                >
                    Next Chapter <ChevronRight size={20} />
                </button>
            </div>
        </div>
    )
}

export default Chapter1
