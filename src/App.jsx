import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Play, Brain, Home, ChevronRight } from 'lucide-react'
import './App.css'

// Import tutorial chapters
import Chapter1 from './components/Tutorial/Chapter1_Images.jsx'
import Chapter2 from './components/Tutorial/Chapter2_Convolution.jsx'
import Chapter3 from './components/Tutorial/Chapter3_Layers.jsx'
import Chapter4 from './components/Tutorial/Chapter4_Network.jsx'

// Import playground
import Playground from './components/Playground/Playground.jsx'

function App() {
    const [mode, setMode] = useState('home') // 'home', 'tutorial', 'playground'
    const [currentChapter, setCurrentChapter] = useState(1)
    const [completedChapters, setCompletedChapters] = useState([])

    const chapters = [
        { id: 1, title: 'What is an Image?', subtitle: 'The Pixel World Through Computer Eyes', component: Chapter1, icon: '🖼️' },
        { id: 2, title: 'Filters & Convolution', subtitle: 'The Secret of Pattern Detection', component: Chapter2, icon: '🔍' },
        { id: 3, title: 'Building Hierarchy', subtitle: 'From Edges to Objects', component: Chapter3, icon: '🏗️' },
        { id: 4, title: 'Complete Network', subtitle: 'CNN Workflow', component: Chapter4, icon: '🧠' }
    ]

    const completeChapter = (chapterId) => {
        if (!completedChapters.includes(chapterId)) {
            setCompletedChapters([...completedChapters, chapterId])
        }
        // Auto-advance to next chapter
        if (chapterId < 4) {
            setTimeout(() => setCurrentChapter(chapterId + 1), 1500)
        }
    }

    const renderHome = () => (
        <div className="home-screen">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="hero-section"
            >
                <h1 className="hero-title">
                    <span className="gradient-text">VisionLab</span>
                </h1>
                <p className="hero-subtitle">
                    Understanding Convolutional Neural Networks from Scratch - Interactive Learning Journey
                </p>
                <div className="hero-description">
                    <p>No machine learning background needed. Through beautiful animations and interactive demos,</p>
                    <p>you'll fully understand how neural networks "see" images and recognize objects.</p>
                </div>
            </motion.div>

            <div className="mode-cards">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="mode-card glass"
                    onClick={() => setMode('tutorial')}
                >
                    <div className="card-icon">
                        <BookOpen size={48} className="icon-gradient" />
                    </div>
                    <h2>📚 Tutorial Mode</h2>
                    <p>4 progressive chapters from pixels to neural networks</p>
                    <div className="card-features">
                        <span>✨ Animations</span>
                        <span>🎮 Interactive</span>
                        <span>⏱️ ~30min</span>
                    </div>
                    <button className="button button-primary">
                        Start Learning <ChevronRight size={20} />
                    </button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="mode-card glass"
                    onClick={() => setMode('playground')}
                >
                    <div className="card-icon">
                        <Brain size={48} className="icon-gradient" />
                    </div>
                    <h2>🎨 Playground Mode</h2>
                    <p>Freely explore trained CNN model internals</p>
                    <div className="card-features">
                        <span>🔬 Visualization</span>
                        <span>🎯 Prediction</span>
                        <span>🔥 Real Features</span>
                    </div>
                    <button className="button button-secondary">
                        Start Exploring <ChevronRight size={20} />
                    </button>
                    {completedChapters.length < 4 && (
                        <div className="card-badge">Finish tutorial first</div>
                    )}
                </motion.div>
            </div>

            <div className="progress-section">
                <h3>Learning Progress</h3>
                <div className="chapter-list">
                    {chapters.map((chapter, index) => (
                        <div
                            key={chapter.id}
                            className={`chapter-item ${completedChapters.includes(chapter.id) ? 'completed' : ''}`}
                        >
                            <span className="chapter-icon">{chapter.icon}</span>
                            <div className="chapter-info">
                                <div className="chapter-title">{chapter.title}</div>
                                <div className="chapter-subtitle">{chapter.subtitle}</div>
                            </div>
                            {completedChapters.includes(chapter.id) && (
                                <span className="check-badge">✓</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )

    const renderTutorial = () => {
        const CurrentChapterComponent = chapters[currentChapter - 1].component

        return (
            <div className="tutorial-screen">
                <div className="tutorial-header glass">
                    <button className="button button-secondary" onClick={() => setMode('home')}>
                        <Home size={20} /> Home
                    </button>
                    <div className="chapter-progress">
                        {chapters.map((ch) => (
                            <div
                                key={ch.id}
                                className={`progress-dot ${currentChapter === ch.id ? 'active' : ''} ${completedChapters.includes(ch.id) ? 'completed' : ''}`}
                                onClick={() => currentChapter >= ch.id && setCurrentChapter(ch.id)}
                            />
                        ))}
                    </div>
                    <div className="chapter-indicator">
                        Chapter {currentChapter}/4
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentChapter}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.4 }}
                        className="chapter-content"
                    >
                        <CurrentChapterComponent
                            onComplete={() => completeChapter(currentChapter)}
                            onReturnHome={() => setMode('home')}
                        />
                    </motion.div>
                </AnimatePresence>
            </div>
        )
    }

    const renderPlayground = () => (
        <div className="playground-screen">
            <div className="playground-header glass">
                <button className="button button-secondary" onClick={() => setMode('home')}>
                    <Home size={20} /> Home
                </button>
                <h2>🎨 Playground Mode</h2>
            </div>
            <Playground />
        </div>
    )

    return (
        <div className="app">
            <AnimatePresence mode="wait">
                {mode === 'home' && (
                    <motion.div
                        key="home"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        {renderHome()}
                    </motion.div>
                )}
                {mode === 'tutorial' && (
                    <motion.div
                        key="tutorial"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        {renderTutorial()}
                    </motion.div>
                )}
                {mode === 'playground' && (
                    <motion.div
                        key="playground"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        {renderPlayground()}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default App
