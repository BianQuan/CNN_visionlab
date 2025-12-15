"""
Utility functions for VisionLab visualization
"""
import torch
import numpy as np
from PIL import Image
import cv2
from pytorch_grad_cam import GradCAM
from pytorch_grad_cam.utils.image import show_cam_on_image
from torchvision import transforms

# CIFAR-10 normalization stats
CIFAR_MEAN = [0.4914, 0.4822, 0.4465]
CIFAR_STD = [0.2470, 0.2435, 0.2616]


def preprocess_image(image, resize_to=32):
    """
    Preprocess image for model input
    
    Args:
        image: PIL Image or numpy array
        resize_to: Target size (CIFAR-10 uses 32x32)
        
    Returns:
        Preprocessed tensor and original image as numpy array
    """
    # Convert to PIL if numpy
    if isinstance(image, np.ndarray):
        image = Image.fromarray(image)
    
    # Resize to CIFAR-10 size
    image = image.resize((resize_to, resize_to), Image.LANCZOS)
    
    # Convert to numpy array for visualization
    img_np = np.array(image).astype(np.float32) / 255.0
    
    # Convert to tensor and normalize
    transform = transforms.Compose([
        transforms.ToTensor(),
        transforms.Normalize(mean=CIFAR_MEAN, std=CIFAR_STD)
    ])
    
    img_tensor = transform(image).unsqueeze(0)
    
    return img_tensor, img_np


def denormalize_image(tensor):
    """
    Denormalize CIFAR-10 tensor for visualization
    
    Args:
        tensor: Normalized image tensor
        
    Returns:
        Denormalized numpy array (0-1 range)
    """
    # Clone to avoid in-place modification
    tensor = tensor.clone()
    
    # Denormalize
    for t, m, s in zip(tensor, CIFAR_MEAN, CIFAR_STD):
        t.mul_(s).add_(m)
    
    # Clip to valid range
    tensor = torch.clamp(tensor, 0, 1)
    
    # Convert to numpy
    img_np = tensor.permute(1, 2, 0).cpu().numpy()
    
    return img_np


def get_prediction(model, img_tensor, device='cpu', top_k=3):
    """
    Get top-k predictions from the model
    
    Args:
        model: PyTorch model
        img_tensor: Input image tensor
        device: Device to run inference on
        top_k: Number of top predictions to return
        
    Returns:
        List of tuples (class_name, probability)
    """
    model.eval()
    img_tensor = img_tensor.to(device)
    
    with torch.no_grad():
        output = model(img_tensor)
        probabilities = torch.nn.functional.softmax(output[0], dim=0)
    
    # Get top-k predictions
    top_prob, top_idx = torch.topk(probabilities, top_k)
    
    from model import CIFAR10_CLASSES
    predictions = [
        (CIFAR10_CLASSES[idx.item()], prob.item())
        for idx, prob in zip(top_idx, top_prob)
    ]
    
    return predictions


def generate_gradcam(model, img_tensor, img_np, target_class, device='cpu'):
    """
    Generate Grad-CAM heatmap for a specific class
    
    Args:
        model: PyTorch model
        img_tensor: Input image tensor (normalized)
        img_np: Original image as numpy array (0-1 range)
        target_class: Target class index for Grad-CAM
        device: Device to run on
        
    Returns:
        Heatmap overlay image as numpy array
    """
    model.eval()
    img_tensor = img_tensor.to(device)
    
    # Target the last convolutional layer (conv4)
    target_layers = [model.conv4]
    
    # Create GradCAM object
    cam = GradCAM(model=model, target_layers=target_layers)
    
    # Generate CAM
    grayscale_cam = cam(input_tensor=img_tensor, targets=None)
    grayscale_cam = grayscale_cam[0, :]
    
    # Create heatmap overlay
    cam_image = show_cam_on_image(img_np, grayscale_cam, use_rgb=True)
    
    return cam_image, grayscale_cam


def extract_feature_maps(model, img_tensor, layer_idx, device='cpu', max_maps=64):
    """
    Extract and visualize feature maps from a specific layer
    
    Args:
        model: PyTorch model
        img_tensor: Input image tensor
        layer_idx: Layer index (1, 2, 3, or 4)
        device: Device to run on
        max_maps: Maximum number of feature maps to return
        
    Returns:
        Feature maps as numpy array (num_maps, height, width)
    """
    model.eval()
    img_tensor = img_tensor.to(device)
    
    with torch.no_grad():
        feature_maps = model.get_feature_maps(img_tensor, layer_idx)
    
    # Convert to numpy
    feature_maps = feature_maps[0].cpu().numpy()
    
    # Limit number of maps
    feature_maps = feature_maps[:max_maps]
    
    return feature_maps


def normalize_feature_map(feature_map):
    """
    Normalize a single feature map to 0-1 range for visualization
    
    Args:
        feature_map: 2D numpy array
        
    Returns:
        Normalized feature map
    """
    fmin = feature_map.min()
    fmax = feature_map.max()
    
    if fmax - fmin < 1e-8:
        return np.zeros_like(feature_map)
    
    return (feature_map - fmin) / (fmax - fmin)


def create_feature_grid(feature_maps, grid_size=(8, 8), figsize=(12, 12)):
    """
    Create a grid visualization of feature maps
    
    Args:
        feature_maps: Array of feature maps (num_maps, height, width)
        grid_size: Tuple (rows, cols) for grid layout
        figsize: Figure size for matplotlib
        
    Returns:
        Matplotlib figure
    """
    import matplotlib.pyplot as plt
    
    rows, cols = grid_size
    num_maps = min(len(feature_maps), rows * cols)
    
    fig, axes = plt.subplots(rows, cols, figsize=figsize)
    axes = axes.flatten()
    
    for i in range(rows * cols):
        if i < num_maps:
            fmap = normalize_feature_map(feature_maps[i])
            axes[i].imshow(fmap, cmap='viridis')
            axes[i].axis('off')
        else:
            axes[i].axis('off')
    
    plt.tight_layout()
    return fig


if __name__ == '__main__':
    print("Testing utility functions...")
    
    # Test image preprocessing
    from PIL import Image
    test_img = Image.new('RGB', (64, 64), color='red')
    img_tensor, img_np = preprocess_image(test_img)
    print(f"✅ Preprocessed image shape: {img_tensor.shape}")
    
    # Test denormalization
    denorm_img = denormalize_image(img_tensor[0])
    print(f"✅ Denormalized image shape: {denorm_img.shape}")
    
    print("\n⚡ All utility functions ready!")
