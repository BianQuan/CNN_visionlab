import * as tf from '@tensorflow/tfjs'

/**
 * Load a MobileNetV1 model and create sub-models for intermediate layer extraction
 */
export async function loadModelWithIntermediateLayers() {
    try {
        // Load MobileNet from TensorFlow Hub
        const modelUrl = 'https://tfhub.dev/google/tfjs-model/imagenet/mobilenet_v2_100_224/feature_vector/3/default/1'
        
        // For now, we'll use a simpler approach: load the full model and extract layers
        const model = await tf.loadLayersModel('https://storage.googleapis.com/tfjs-models/tfjs/mobilenet_v1_0.25_224/model.json')
        
        console.log('Model loaded successfully')
        console.log('Model layers:', model.layers.map(l => l.name))
        
        return model
    } catch (error) {
        console.error('Error loading model:', error)
        throw error
    }
}

/**
 * Extract intermediate layer outputs
 */
export async function extractFeatureMaps(model, imageTensor, layerName) {
    try {
        // Find the layer
        const layer = model.layers.find(l => l.name === layerName)
        if (!layer) {
            console.warn(`Layer ${layerName} not found`)
            return null
        }
        
        // Create a sub-model from input to this layer
        const subModel = tf.model({
            inputs: model.inputs,
            outputs: layer.output
        })
        
        // Get the output
        const output = subModel.predict(imageTensor)
        
        // Convert to array
        const outputData = await output.array()
        
        // Clean up
        output.dispose()
        
        return outputData
    } catch (error) {
        console.error(`Error extracting features from ${layerName}:`, error)
        return null
    }
}

/**
 * Process image and get all intermediate outputs
 */
export async function getIntermediateOutputs(model, image) {
    // Preprocess image
    let tensor = tf.browser.fromPixels(image)
        .resizeBilinear([224, 224])
        .expandDims(0)
        .toFloat()
        .div(127.5)
        .sub(1) // MobileNet expects [-1, 1] range
    
    try {
        // Define layer names we want to extract
        // These are approximate - will need to adjust based on actual model
        const layerNames = [
            'conv_pw_1_relu',  // ~Conv1
            'conv_pw_3_relu',  // ~Conv2
            'conv_pw_5_relu',  // ~Conv3
            'conv_pw_11_relu', // ~Conv4
        ]
        
        const outputs = {}
        
        for (const layerName of layerNames) {
            const featureMaps = await extractFeatureMaps(model, tensor, layerName)
            if (featureMaps) {
                outputs[layerName] = featureMaps
            }
        }
        
        // Also get predictions
        const predictions = model.predict(tensor)
        const predictionsData = await predictions.array()
        outputs.predictions = predictionsData
        
        predictions.dispose()
        
        return outputs
    } finally {
        tensor.dispose()
    }
}

/**
 * Convert feature map data to displayable format
 */
export function processFeatureMapForDisplay(featureMapData, filterIndex) {
    // featureMapData shape: [1, height, width, channels]
    if (!featureMapData || !featureMapData[0]) return null
    
    const [batch, height, width, channels] = [
        featureMapData.length,
        featureMapData[0].length,
        featureMapData[0][0].length,
        featureMapData[0][0][0].length
    ]
    
    if (filterIndex >= channels) return null
    
    // Extract single channel
    const channelData = []
    let min = Infinity
    let max = -Infinity
    
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const value = featureMapData[0][y][x][filterIndex]
            channelData.push(value)
            min = Math.min(min, value)
            max = Math.max(max, value)
        }
    }
    
    // Normalize to 0-1
    const range = max - min
    const normalized = channelData.map(v => range > 0 ? (v - min) / range : 0)
    
    // Calculate intensity (average activation)
    const intensity = normalized.reduce((a, b) => a + b, 0) / normalized.length
    
    return {
        data: normalized,
        size: height,
        intensity: intensity,
        min: min,
        max: max
    }
}
