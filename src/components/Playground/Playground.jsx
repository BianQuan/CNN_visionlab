import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, ChevronLeft, ChevronRight, X } from 'lucide-react'
import * as tf from '@tensorflow/tfjs'
import './Playground.css'

import PipelineNavigator from './PipelineNavigator'
import InputViz from './StepVisualizations/InputViz'
import ConvLayerViz from './StepVisualizations/ConvLayerViz'
import PoolingViz from './StepVisualizations/PoolingViz'
import OutputViz from './StepVisualizations/OutputViz'

function Playground() {
    const [model, setModel] = useState(null)
    const [loading, setLoading] = useState(true)
    const [loadingMessage, setLoadingMessage] = useState('Loading TensorFlow.js...')
    const [image, setImage] = useState(null)
    const [currentStep, setCurrentStep] = useState(0)
    const [pipelineData, setPipelineData] = useState(null)
    const [processing, setProcessing] = useState(false)
    const fileInputRef = useRef(null)

    const steps = [
        { id: 0, name: 'Input Image', nameEn: 'Input', icon: '📸', type: 'input' },
        { id: 1, name: 'Conv Layer 1', nameEn: 'Conv1', icon: '🔍', type: 'conv' },
        { id: 2, name: 'Pooling 1', nameEn: 'Pool1', icon: '⬇️', type: 'pool' },
        { id: 3, name: 'Conv Layer 2', nameEn: 'Conv2', icon: '🎨', type: 'conv' },
        { id: 4, name: 'Pooling 2', nameEn: 'Pool2', icon: '⬇️', type: 'pool' },
        { id: 5, name: 'Conv Layer 3', nameEn: 'Conv3', icon: '🧩', type: 'conv' },
        { id: 6, name: 'Pooling 3', nameEn: 'Pool3', icon: '⬇️', type: 'pool' },
        { id: 7, name: 'Conv Layer 4', nameEn: 'Conv4', icon: '🚀', type: 'conv' },
        { id: 8, name: 'Fully Connected', nameEn: 'FC Layer', icon: '🔗', type: 'fc' },
        { id: 9, name: 'Output Prediction', nameEn: 'Output', icon: '🎯', type: 'output' }
    ]

    useEffect(() => {
        async function loadModel() {
            try {
                setLoadingMessage('Loading MobileNet...')
                const modelUrl = 'https://storage.googleapis.com/tfjs-models/tfjs/mobilenet_v1_0.25_224/model.json'
                const loadedModel = await tf.loadLayersModel(modelUrl)
                console.log('✅ Model loaded successfully!')
                console.log('Layers:', loadedModel.layers.map((l, i) => `${i}: ${l.name}`))
                setModel(loadedModel)
                setLoading(false)
            } catch (error) {
                console.error('Error loading model:', error)
                setLoadingMessage(`Error: ${error.message}`)
                setLoading(false)
            }
        }
        loadModel()
    }, [])

    const handleImageUpload = (e) => {
        const file = e.target.files[0]
        if (file) {
            const reader = new FileReader()
            reader.onload = (event) => {
                const img = new Image()
                img.onload = () => {
                    setImage(img)
                    processPipeline(img)
                }
                img.src = event.target.result
            }
            reader.readAsDataURL(file)
        }
    }

    const processPipeline = async (img) => {
        if (!model) return
        setProcessing(true)
        setCurrentStep(0)

        try {
            let tensor = tf.browser.fromPixels(img).resizeBilinear([224, 224]).expandDims(0).toFloat().div(127.5).sub(1)
            const channels = await extractChannels(tensor)
            const predictions = model.predict(tensor)
            const predictionsArray = await predictions.data()
            predictions.dispose()

            const layerOutputs = {}
            const convLayers = [3, 15, 33, 51]
            const subModels = []

            for (const layerIdx of convLayers) {
                if (layerIdx < model.layers.length) {
                    try {
                        const subModel = tf.model({ inputs: model.inputs, outputs: model.layers[layerIdx].output })
                        subModels.push({ layerIdx, subModel })
                    } catch (error) {
                        console.error(`❌ Failed to create submodel for layer ${layerIdx}:`, error)
                    }
                }
            }

            for (const { layerIdx, subModel } of subModels) {
                try {
                    console.log(`Extracting from layer ${layerIdx}: ${model.layers[layerIdx].name}`)
                    const output = subModel.predict(tensor)
                    const outputArray = await output.array()
                    const layerName = `layer_${layerIdx}`
                    layerOutputs[layerName] = outputArray[0]
                    console.log(`✅ Successfully extracted layer ${layerIdx}, shape:`, outputArray[0].length, 'x', outputArray[0][0].length, 'x', outputArray[0][0][0].length)
                    output.dispose()
                } catch (error) {
                    console.error(`❌ Failed to extract from layer ${layerIdx}:`, error)
                }
            }

            const data = {
                input: { image: img, shape: [224, 224, 3], channels: channels },
                conv1: processLayerOutput(layerOutputs.layer_3, 32),
                pool1: { size: [56, 56] },
                conv2: processLayerOutput(layerOutputs.layer_15, 64),
                pool2: { size: [28, 28] },
                conv3: processLayerOutput(layerOutputs.layer_33, 128),
                pool3: { size: [14, 14] },
                conv4: processLayerOutput(layerOutputs.layer_51, 256),
                fc: { inputSize: 256, outputSize: 1000, activations: Array.from(predictionsArray) },
                output: { predictions: await getTopKPredictions(predictionsArray, 5), probabilities: Array.from(predictionsArray) }
            }

            setPipelineData(data)
            setProcessing(false)
            tensor.dispose()
        } catch (error) {
            console.error('Error processing pipeline:', error)
            setProcessing(false)
        }
    }

    const extractChannels = async (tensor) => {
        const [r, g, b] = tf.split(tensor.squeeze(), 3, 2)
        return { red: await r.data(), green: await g.data(), blue: await b.data() }
    }

    const processLayerOutput = (layerData, expectedFilters) => {
        if (!layerData) {
            console.warn(`Layer extraction failed, using simulated data for ${expectedFilters} filters`)
            return generateSimulatedOutput(expectedFilters, 56)
        }
        const height = layerData.length
        const width = layerData[0].length
        const channels = layerData[0][0].length
        const featureMaps = []
        const displayCount = Math.min(channels, 16)
        for (let i = 0; i < displayCount; i++) {
            const channelData = []
            let min = Infinity
            let max = -Infinity
            for (let y = 0; y < height; y++) {
                for (let x = 0; x < width; x++) {
                    const value = layerData[y][x][i]
                    channelData.push(value)
                    min = Math.min(min, value)
                    max = Math.max(max, value)
                }
            }
            const range = max - min
            const normalized = channelData.map(v => range > 0 ? (v - min) / range : 0)
            const intensity = normalized.reduce((a, b) => a + b, 0) / normalized.length
            featureMaps.push({ id: i, data: normalized, size: height, intensity: intensity })
        }
        return { featureMaps, filterCount: channels, outputSize: [height, width, channels] }
    }

    const generateSimulatedOutput = (filterCount, size) => {
        const featureMaps = []
        for (let i = 0; i < Math.min(filterCount, 16); i++) {
            featureMaps.push({ id: i, data: new Array(size * size).fill(0).map(() => Math.random()), size: size, intensity: Math.random() })
        }
        return { featureMaps, filterCount, outputSize: [size, size, filterCount] }
    }

    const getTopKPredictions = async (logits, k) => {
        if (!window.imagenetLabels) {
            try {
                const response = await fetch('https://storage.googleapis.com/download.tensorflow.org/data/ImageNetLabels.txt')
                const text = await response.text()
                const labels = text.split('\n').filter(label => label.length > 0)
                window.imagenetLabels = labels.slice(1)
            } catch (error) {
                console.error('Failed to load ImageNet labels:', error)
                window.imagenetLabels = Array.from({ length: 1000 }, (_, i) => `Class ${i}`)
            }
        }
        const indexed = Array.from(logits).map((prob, idx) => ({ className: window.imagenetLabels[idx] || `Class ${idx}`, probability: prob }))
        indexed.sort((a, b) => b.probability - a.probability)
        return indexed.slice(0, k)
    }

    const nextStep = () => { if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1) }
    const prevStep = () => { if (currentStep > 0) setCurrentStep(currentStep - 1) }

    const renderStepVisualization = () => {
        if (!pipelineData) return null
        const step = steps[currentStep]
        switch (step.type) {
            case 'input': return <InputViz data={pipelineData.input} />
            case 'conv':
                const convKey = `conv${Math.floor((currentStep + 1) / 2)}`
                return <ConvLayerViz data={pipelineData[convKey]} layerName={step.name} layerNameEn={step.nameEn} description={getConvDescription(currentStep)} />
            case 'pool':
                const poolNum = Math.floor(currentStep / 2)
                return <PoolingViz stepId={currentStep} poolNum={poolNum} data={pipelineData[`pool${poolNum}`]} />
            case 'fc':
                return <div className="fc-viz glass"><h3>🔗 Fully Connected Layer</h3><p>Compressing features to 1000 classes</p></div>
            case 'output': return <OutputViz data={pipelineData.output} image={image} />
            default: return null
        }
    }

    const getConvDescription = (stepId) => {
        const descriptions = {
            1: 'Detects edges, lines and colors',
            3: 'Recognizes textures and patterns',
            5: 'Detects object parts (eyes, wheels, etc.)',
            7: 'Understands high-level features and objects'
        }
        return descriptions[stepId] || ''
    }

    if (loading) return <div className="playground-loading"><div className="spinner"></div><p>{loadingMessage}</p></div>
    if (!model) return <div className="playground-loading"><p>❌ Model failed to load</p><p>Please refresh to try again</p></div>

    return (
        <div className="playground-container-v2">
            {!image && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="upload-section glass">
                    <h2>📸 Upload Image to Start</h2>
                    <p style={{ color: 'var(--color-primary)', fontWeight: 600, marginBottom: '1rem' }}>✨ Using Real CNN Feature Extraction</p>
                    <div className="upload-drop-zone" onClick={() => fileInputRef.current?.click()}>
                        <Upload size={48} />
                        <p>Click or drag to upload</p>
                        <span>Supports JPG, PNG, WebP</span>
                    </div>
                    <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                </motion.div>
            )}
            {image && pipelineData && (
                <div className="pipeline-view">
                    <div className="image-header glass">
                        <img src={image.src} alt="Input" />
                        <button className="clear-image-btn" onClick={() => { setImage(null); setPipelineData(null); setCurrentStep(0) }}>
                            <X size={18} /> Change Image
                        </button>
                    </div>
                    <PipelineNavigator steps={steps} currentStep={currentStep} onStepClick={setCurrentStep} />
                    <AnimatePresence mode="wait">
                        <motion.div key={currentStep} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }} className="step-visualization">
                            {renderStepVisualization()}
                        </motion.div>
                    </AnimatePresence>
                    <div className="step-navigation">
                        <button className="button button-secondary" onClick={prevStep} disabled={currentStep === 0}><ChevronLeft size={20} /> Previous</button>
                        <div className="step-indicator">Step {currentStep + 1} / {steps.length}</div>
                        <button className="button button-primary" onClick={nextStep} disabled={currentStep === steps.length - 1}>Next <ChevronRight size={20} /></button>
                    </div>
                </div>
            )}
            {processing && (
                <div className="processing-overlay">
                    <div className="spinner"></div>
                    <p>Extracting CNN features...</p>
                </div>
            )}
        </div>
    )
}

export default Playground
