import { motion } from 'framer-motion'
import './PipelineNavigator.css'

function PipelineNavigator({ steps, currentStep, onStepClick }) {
    return (
        <div className="pipeline-navigator glass">
            <h3>🔄 CNN Pipeline</h3>
            <div className="steps-container">
                {steps.map((step, index) => (
                    <div key={step.id} className="step-wrapper">
                        <motion.div
                            className={`step-card ${currentStep === index ? 'active' : ''} ${currentStep > index ? 'completed' : ''}`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onStepClick(index)}
                        >
                            <div className="step-icon">{step.icon}</div>
                            <div className="step-info">
                                <div className="step-name-en">{step.name}</div>
                            </div>
                            {currentStep > index && (
                                <div className="check-mark">✓</div>
                            )}
                        </motion.div>

                        {index < steps.length - 1 && (
                            <div className="step-arrow">→</div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default PipelineNavigator
