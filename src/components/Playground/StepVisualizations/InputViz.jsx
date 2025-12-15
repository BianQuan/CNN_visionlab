import { useState } from 'react'
import './StepViz.css'

function InputViz({ data }) {
    const [selectedChannel, setSelectedChannel] = useState('all')

    if (!data) return null

    return (
        <div className="step-viz-container glass">
            <div className="viz-header">
                <h2>📸 Input Image</h2>
                <p className="viz-description">
                    Original RGB image, seen by computer as a 224×224×3 number matrix
                </p>
            </div>

            <div className="viz-content">
                <div className="image-stats glass-inner">
                    <h3>Image Info</h3>
                    <div className="stat-grid">
                        <div className="stat-item">
                            <span className="stat-label">Size:</span>
                            <span className="stat-value">{data.shape[0]} × {data.shape[1]}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">Channels:</span>
                            <span className="stat-value">{data.shape[2]} (RGB)</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">Pixels:</span>
                            <span className="stat-value">{data.shape[0] * data.shape[1]}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">Range:</span>
                            <span className="stat-value">0-255</span>
                        </div>
                    </div>
                </div>

                <div className="channel-selector">
                    <h3>🎨 View Channels</h3>
                    <div className="channel-buttons">
                        <button
                            className={`channel-btn ${selectedChannel === 'all' ? 'active' : ''}`}
                            onClick={() => setSelectedChannel('all')}
                        >
                            All
                        </button>
                        <button
                            className={`channel-btn red ${selectedChannel === 'red' ? 'active' : ''}`}
                            onClick={() => setSelectedChannel('red')}
                        >
                            Red
                        </button>
                        <button
                            className={`channel-btn green ${selectedChannel === 'green' ? 'active' : ''}`}
                            onClick={() => setSelectedChannel('green')}
                        >
                            Green
                        </button>
                        <button
                            className={`channel-btn blue ${selectedChannel === 'blue' ? 'active' : ''}`}
                            onClick={() => setSelectedChannel('blue')}
                        >
                            Blue
                        </button>
                    </div>
                </div>

                <div className="image-display">
                    <img
                        src={data.image.src}
                        alt="Input"
                        style={{
                            filter: selectedChannel !== 'all' ? getChannelFilter(selectedChannel) : 'none'
                        }}
                    />
                </div>

                <div className="explanation glass-inner">
                    <h4>💡 Key Understanding</h4>
                    <ul>
                        <li>✅ Each pixel has 3 values: Red, Green, Blue</li>
                        <li>✅ These 224×224×3 = 150,528 numbers will be processed by the CNN</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

function getChannelFilter(channel) {
    switch (channel) {
        case 'red':
            return 'sepia(100%) saturate(500%) hue-rotate(-50deg)'
        case 'green':
            return 'sepia(100%) saturate(500%) hue-rotate(50deg)'
        case 'blue':
            return 'sepia(100%) saturate(500%) hue-rotate(180deg)'
        default:
            return 'none'
    }
}

export default InputViz
