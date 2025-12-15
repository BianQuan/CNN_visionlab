# 🔬 VisionLab: Interactive CNN Dissection

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.10+-blue?logo=python" alt="Python">
  <img src="https://img.shields.io/badge/React-18.2-61dafb?logo=react" alt="React">
  <img src="https://img.shields.io/badge/PyTorch-2.0+-ee4c2c?logo=pytorch" alt="PyTorch">
  <img src="https://img.shields.io/badge/Streamlit-1.28+-ff4b4b?logo=streamlit" alt="Streamlit">
  <img src="https://img.shields.io/badge/Docker-Ready-2496ed?logo=docker" alt="Docker">
</p>

> 🎓 **Understanding CNNs from Scratch** — No machine learning background needed. Through beautiful animations and interactive demos, fully understand how neural networks "see" images and recognize objects.

VisionLab is an interactive CNN (Convolutional Neural Network) visualization learning platform with two core components:

1. **📚 Tutorial Mode (React Frontend)** — 4 progressive chapters from pixels to neural networks
2. **🔬 Playground Mode (Streamlit Backend)** — Explore trained CNN model internals in real-time

---

## ✨ Features

### 📚 Tutorial Mode (React + Vite)

Interactive tutorials to help you understand CNNs from scratch:

| Chapter | Topic | Overview |
|---------|-------|----------|
| Chapter 1 | 🖼️ What is an Image? | The Pixel World Through Computer Eyes |
| Chapter 2 | 🔍 Filters & Convolution | The Secret of Pattern Detection |
| Chapter 3 | 🏗️ Building Hierarchy | From Edges to Objects |
| Chapter 4 | 🧠 Complete Network | How CNNs Work End-to-End |

**Tech Stack**:
- React 18 + Vite 5
- Framer Motion (animations)
- TensorFlow.js + MobileNet (browser-based inference)
- Recharts (data visualization)

### 🔬 Playground Mode (Streamlit + PyTorch)

Three-panel visualization dashboard to explore CNN internals:

| Area | Function | Description |
|------|----------|-------------|
| Area A | 🎯 Prediction | Top-3 predictions with confidence scores |
| Area B | 🔥 Attribution Heatmap | Grad-CAM visualization — where the model looks |
| Area C | 🧠 Feature Maps | 4-layer convolutional feature map exploration |

**Tech Stack**:
- Streamlit 1.28+
- PyTorch 2.0+
- Grad-CAM (pytorch-grad-cam)
- Plotly + Matplotlib

---

## 🏗️ Project Structure

```
viz/
├── 📱 Frontend (React)
│   ├── src/
│   │   ├── App.jsx                 # Main app entry
│   │   ├── components/
│   │   │   ├── Tutorial/           # Tutorial chapter components
│   │   │   └── Playground/         # Playground visualization components
│   │   ├── App.css                 # App styles
│   │   └── index.css               # Global styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── 🔬 Backend (Streamlit)
│   ├── app.py                      # Streamlit main app
│   ├── model.py                    # SimpleCNN model definition
│   ├── train.py                    # Model training script
│   ├── utils.py                    # Utility functions (Grad-CAM, etc.)
│   └── requirements.txt            # Python dependencies
│
├── 🐳 Docker
│   ├── Dockerfile.frontend         # React frontend image
│   ├── Dockerfile.streamlit        # Streamlit backend image
│   └── docker-compose.yaml         # Local orchestration
│
└── 📊 Data
    └── data/                       # CIFAR-10 dataset (auto-downloaded)
```

---

## 🚀 Quick Start

### Option 1: Local Development

#### 1. Launch React Frontend (Tutorial Mode)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit http://localhost:5173

#### 2. Launch Streamlit Backend (Playground Mode)

```bash
# Create virtual environment (recommended)
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start Streamlit
streamlit run app.py
```

Visit http://localhost:8501

#### 3. Train Model (Optional)

To train your own model:

```bash
python train.py
```

Training will generate a `cifar10_cnn.pth` weights file.

---

### Option 2: Docker Compose (Recommended)

Start all services with one command:

```bash
docker-compose up --build
```

| Service | Port | Description |
|---------|------|-------------|
| Frontend | http://localhost:4173 | React tutorial interface |
| Streamlit | http://localhost:8501 | CNN visualization panel |

---

## 🌐 Deployment Guide

### Deploy Frontend to GitHub Pages

#### Step 1: Prepare Your Repository

```bash
# Initialize git (if not already)
git init

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/visionlab.git

# Create .gitignore
echo "node_modules/
dist/
.env
__pycache__/
*.pyc
data/cifar-10-batches-py/
venv/
.vscode/" > .gitignore
```

#### Step 2: Configure Vite for GitHub Pages

Update `vite.config.js`:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/visionlab/',  // Replace with your repo name
})
```

#### Step 3: Build and Deploy

```bash
# Build for production
npm run build

# Install gh-pages package
npm install --save-dev gh-pages

# Add deploy script to package.json
```

Add to your `package.json` scripts:

```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

Then deploy:

```bash
npm run deploy
```

#### Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Settings → Pages
3. Source: Select `gh-pages` branch
4. Click Save

Your frontend will be live at: `https://YOUR_USERNAME.github.io/visionlab/`

---

### Deploy Backend to Streamlit Cloud

#### Step 1: Push Code to GitHub

```bash
git add .
git commit -m "Initial commit"
git push -u origin main
```

#### Step 2: Deploy on Streamlit Cloud

1. Go to [share.streamlit.io](https://share.streamlit.io)
2. Sign in with GitHub
3. Click "New app"
4. Select your repository
5. Set main file path: `app.py`
6. Click "Deploy"

Your Streamlit app will be live at: `https://YOUR_APP_NAME.streamlit.app`

#### Step 3: Update Frontend API Endpoint (if needed)

If your Playground mode needs to connect to the Streamlit backend, update the API endpoint in your React components to point to your deployed Streamlit URL.

---

### Alternative: Deploy Both with Vercel

#### Frontend (Tutorial Mode)

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts

#### Backend (Playground Mode)

For Streamlit, use Streamlit Cloud (recommended) or deploy to:
- **Heroku**: Follow [Streamlit deployment guide](https://docs.streamlit.io/knowledge-base/tutorials/deploy)
- **AWS/Azure**: Use Docker container

---

## 📐 Model Architecture

VisionLab uses a 4-layer CNN optimized for CIFAR-10:

```
SimpleCNN
├── Conv Layer 1: 3→32 channels   (edge detection, color blobs)
├── Conv Layer 2: 32→64 channels  (textures, simple patterns)
├── Conv Layer 3: 64→128 channels (object parts, shapes)
├── Conv Layer 4: 128→256 channels (high-level features)
├── FC Layer 1: 1024→512
└── FC Layer 2: 512→10 (CIFAR-10 classes)
```

Each layer includes: Conv2d → BatchNorm → ReLU → MaxPool

**CIFAR-10 Classes**: Airplane, Automobile, Bird, Cat, Deer, Dog, Frog, Horse, Ship, Truck

---

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| **Frontend** | React 18, Vite 5, Framer Motion, TensorFlow.js |
| **Backend** | Python 3.10+, Streamlit, PyTorch 2.0+ |
| **Visualization** | Plotly, Matplotlib, Recharts, Grad-CAM |
| **Containerization** | Docker, Nginx |
| **Dataset** | CIFAR-10 (10 classes, 32x32 RGB images) |

---

## 📋 Prerequisites

- **Node.js** 16+ (for frontend)
- **Python** 3.10+ (for backend)
- **Git** (for version control)
- **Docker** (optional, for containerized deployment)

---

## 🎯 Usage Tips

### For Learners
1. Start with **Tutorial Mode** to build foundational knowledge
2. Complete all 4 chapters sequentially
3. Move to **Playground Mode** to experiment with real models

### For Developers
1. Train your own model with `python train.py`
2. Customize the CNN architecture in `model.py`
3. Add new visualization components in `src/components/`

---

## 🐛 Troubleshooting

### Frontend won't start
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Streamlit model not loading
- Ensure `cifar10_cnn.pth` exists (run `python train.py`)
- Check Python version compatibility (3.10+)

### Docker issues
```bash
# Rebuild containers
docker-compose down
docker-compose up --build
```

---

## 📚 Learn More

- [PyTorch Tutorials](https://pytorch.org/tutorials/)
- [Streamlit Documentation](https://docs.streamlit.io/)
- [Understanding CNNs](https://cs231n.github.io/)
- [Grad-CAM Paper](https://arxiv.org/abs/1610.02391)

---

## 📄 License

MIT License - feel free to use this project for learning and teaching!

---

## 🙏 Acknowledgments

- [CIFAR-10 Dataset](https://www.cs.toronto.edu/~kriz/cifar.html)
- [PyTorch](https://pytorch.org/)
- [Streamlit](https://streamlit.io/)
- [Grad-CAM](https://github.com/jacobgil/pytorch-grad-cam)
- [TensorFlow.js](https://www.tensorflow.org/js)

---

<p align="center">
  Made with ❤️ for understanding AI
</p>
