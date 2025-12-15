"""
VisionLab: Interactive CNN Dissection
An interactive dashboard to visualize how CNNs identify objects
"""
import streamlit as st
import torch
from torchvision import datasets, transforms
import numpy as np
from PIL import Image
import matplotlib.pyplot as plt
import plotly.graph_objects as go
import cv2

from model import SimpleCNN, load_model, CIFAR10_CLASSES
from utils import (
    preprocess_image,
    get_prediction,
    generate_gradcam,
    extract_feature_maps,
    normalize_feature_map
)

# Page configuration
st.set_page_config(
    page_title="VisionLab: CNN Dissection",
    page_icon="🔬",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# Custom CSS for beautiful styling
st.markdown("""
    <style>
    .main-header {
        text-align: center;
        padding: 2rem 0;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border-radius: 10px;
        margin-bottom: 2rem;
    }
    .main-header h1 {
        margin: 0;
        font-size: 3rem;
        font-weight: 700;
    }
    .main-header p {
        margin: 0.5rem 0 0 0;
        font-size: 1.2rem;
        opacity: 0.9;
    }
    .stButton>button {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        padding: 0.75rem 2rem;
        border-radius: 8px;
        font-weight: 600;
        transition: transform 0.2s;
    }
    .stButton>button:hover {
        transform: scale(1.05);
    }
    .metric-card {
        background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        padding: 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    </style>
""", unsafe_allow_html=True)

# Initialize session state
if 'model' not in st.session_state:
    st.session_state.model = None
if 'current_image' not in st.session_state:
    st.session_state.current_image = None
if 'img_tensor' not in st.session_state:
    st.session_state.img_tensor = None
if 'img_np' not in st.session_state:
    st.session_state.img_np = None
if 'cifar_dataset' not in st.session_state:
    st.session_state.cifar_dataset = None


@st.cache_resource
def load_model_cached():
    """Load model with caching"""
    device = 'cuda' if torch.cuda.is_available() else 'cpu'
    return load_model(device=device), device


@st.cache_resource
def load_cifar_dataset():
    """Load CIFAR-10 test dataset with caching"""
    transform = transforms.Compose([transforms.ToTensor()])
    dataset = datasets.CIFAR10(
        root='./data',
        train=False,
        download=True,
        transform=transform
    )
    return dataset


def main():
    # Header
    st.markdown("""
        <div class="main-header">
            <h1>🔬 VisionLab: CNN Dissection</h1>
            <p>See what neural networks see when they see you</p>
        </div>
    """, unsafe_allow_html=True)
    
    # Load model
    if st.session_state.model is None:
        with st.spinner("🔧 Loading model..."):
            st.session_state.model, device = load_model_cached()
            st.success("✅ Model loaded successfully!")
    else:
        device = 'cuda' if torch.cuda.is_available() else 'cpu'
    
    model = st.session_state.model
    
    # Image input section
    st.markdown("### 📸 Input Image")
    col1, col2, col3 = st.columns([2, 2, 6])
    
    with col1:
        uploaded_file = st.file_uploader(
            "Upload Image",
            type=['png', 'jpg', 'jpeg'],
            label_visibility="collapsed"
        )
    
    with col2:
        if st.button("🎲 Random CIFAR-10 Image", use_container_width=True):
            # Load dataset if not already loaded
            if st.session_state.cifar_dataset is None:
                with st.spinner("📦 Loading CIFAR-10 dataset..."):
                    st.session_state.cifar_dataset = load_cifar_dataset()
            
            # Get random image
            idx = np.random.randint(0, len(st.session_state.cifar_dataset))
            img_tensor, true_label = st.session_state.cifar_dataset[idx]
            
            # Convert to PIL and process
            img_pil = transforms.ToPILImage()(img_tensor)
            st.session_state.current_image = img_pil
            
            # Preprocess
            st.session_state.img_tensor, st.session_state.img_np = preprocess_image(img_pil)
    
    # Process uploaded image
    if uploaded_file is not None:
        img = Image.open(uploaded_file).convert('RGB')
        st.session_state.current_image = img
        st.session_state.img_tensor, st.session_state.img_np = preprocess_image(img)
    
    # Main visualization area
    if st.session_state.current_image is not None:
        st.markdown("---")
        
        # Three-column layout
        area_a, area_b, area_c = st.columns([1, 1, 1])
        
        # ===== AREA A: Input & Prediction =====
        with area_a:
            st.markdown("### 🎯 Area A: Prediction")
            
            # Display original image
            st.image(st.session_state.current_image, caption="Input Image", width=300)
            
            # Get predictions
            predictions = get_prediction(model, st.session_state.img_tensor, device=device, top_k=3)
            
            # Create bar chart
            classes = [pred[0] for pred in predictions]
            probs = [pred[1] * 100 for pred in predictions]
            
            # Color bars (red for errors - we'll keep all blue for now since we don't have ground truth)
            colors = ['#667eea', '#764ba2', '#9f7aea']
            
            fig = go.Figure(data=[
                go.Bar(
                    y=classes,
                    x=probs,
                    orientation='h',
                    marker=dict(
                        color=colors,
                        line=dict(color='rgba(255,255,255,0.5)', width=2)
                    ),
                    text=[f'{p:.1f}%' for p in probs],
                    textposition='auto',
                )
            ])
            
            fig.update_layout(
                title="Top-3 Predictions",
                xaxis_title="Confidence (%)",
                yaxis_title="",
                height=300,
                margin=dict(l=0, r=0, t=40, b=0),
                plot_bgcolor='rgba(0,0,0,0)',
                paper_bgcolor='rgba(0,0,0,0)',
            )
            
            st.plotly_chart(fig, use_container_width=True)
            
            # Display prediction details
            st.markdown("**Prediction Details:**")
            for i, (cls, prob) in enumerate(predictions):
                emoji = "🥇" if i == 0 else "🥈" if i == 1 else "🥉"
                st.markdown(f"{emoji} **{cls}**: {prob*100:.2f}%")
        
        # ===== AREA B: Attribution Heatmap =====
        with area_b:
            st.markdown("### 🔥 Area B: Attribution (Grad-CAM)")
            
            # Class selector
            target_class_name = st.selectbox(
                "Explain prediction for:",
                CIFAR10_CLASSES,
                index=CIFAR10_CLASSES.index(predictions[0][0])
            )
            target_class_idx = CIFAR10_CLASSES.index(target_class_name)
            
            # Generate Grad-CAM
            with st.spinner("Generating heatmap..."):
                try:
                    cam_image, grayscale_cam = generate_gradcam(
                        model,
                        st.session_state.img_tensor,
                        st.session_state.img_np,
                        target_class_idx,
                        device=device
                    )
                    
                    # Display heatmap overlay
                    st.image(cam_image, caption=f"Grad-CAM for '{target_class_name}'", width=300)
                    
                    # Display explanation
                    st.markdown(f"""
                    **What am I seeing?**
                    
                    Red/yellow regions show where the model focuses when predicting **{target_class_name}**.
                    
                    Brighter = more important for prediction.
                    """)
                    
                except Exception as e:
                    st.error(f"Error generating Grad-CAM: {e}")
                    st.info("This might happen with certain model configurations. Try a different image.")
        
        # ===== AREA C: Feature Maps =====
        with area_c:
            st.markdown("### 🧠 Area C: Inside the Layers")
            
            # Layer selector
            layer_labels = {
                1: "Layer 1: Edges & Colors",
                2: "Layer 2: Textures & Patterns",
                3: "Layer 3: Object Parts",
                4: "Layer 4: High-Level Features"
            }
            
            layer_idx = st.select_slider(
                "Select Layer",
                options=[1, 2, 3, 4],
                format_func=lambda x: layer_labels[x]
            )
            
            # Extract feature maps
            with st.spinner("Extracting feature maps..."):
                feature_maps = extract_feature_maps(
                    model,
                    st.session_state.img_tensor,
                    layer_idx,
                    device=device,
                    max_maps=16  # Show 4x4 grid
                )
                
                # Create grid visualization
                fig, axes = plt.subplots(4, 4, figsize=(10, 10))
                axes = axes.flatten()
                
                for i in range(16):
                    if i < len(feature_maps):
                        fmap = normalize_feature_map(feature_maps[i])
                        axes[i].imshow(fmap, cmap='viridis')
                        axes[i].set_title(f'Map {i+1}', fontsize=8)
                    axes[i].axis('off')
                
                plt.tight_layout()
                st.pyplot(fig)
                
                # Layer explanation
                explanations = {
                    1: "🔍 **Layer 1** detects basic features like edges, color blobs, and simple textures.",
                    2: "🎨 **Layer 2** combines edges into corners, gradients, and more complex patterns.",
                    3: "🧩 **Layer 3** recognizes object parts like eyes, wheels, wings, and fur textures.",
                    4: "🚀 **Layer 4** learns abstract, high-level representations that are harder to interpret directly."
                }
                
                st.info(explanations[layer_idx])
    
    else:
        # Welcome message
        st.info("👆 Upload an image or click 'Random CIFAR-10 Image' to start exploring!")
        
        st.markdown("""
        ### 🎯 What is VisionLab?
        
        VisionLab helps you understand how Convolutional Neural Networks (CNNs) "see" and identify objects.
        
        **Three visualization areas:**
        
        1. **Area A: Prediction** - See what the model thinks the image contains
        2. **Area B: Attribution** - Discover where the model looks for each object
        3. **Area C: Inside the Layers** - Explore what features each layer learns
        
        ---
        
        **Quick Start:**
        - Click "🎲 Random CIFAR-10 Image" to see example images
        - Upload your own image (will be resized to 32x32 for CIFAR-10)
        - Interact with the visualizations to understand CNN behavior
        """)


if __name__ == '__main__':
    main()
