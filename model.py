"""
Custom CNN model for CIFAR-10 classification
"""
import torch
import torch.nn as nn
import torch.nn.functional as F

# CIFAR-10 class labels
CIFAR10_CLASSES = [
    'Airplane', 'Automobile', 'Bird', 'Cat', 'Deer',
    'Dog', 'Frog', 'Horse', 'Ship', 'Truck'
]


class SimpleCNN(nn.Module):
    """
    4-layer CNN optimized for CIFAR-10 visualization
    
    Architecture:
    - Layer 1: 3→32 channels (edge detection, color blobs)
    - Layer 2: 32→64 channels (textures, simple patterns)
    - Layer 3: 64→128 channels (object parts, shapes)
    - Layer 4: 128→256 channels (high-level features)
    """
    
    def __init__(self):
        super(SimpleCNN, self).__init__()
        
        # Convolutional layers
        self.conv1 = nn.Conv2d(3, 32, kernel_size=3, padding=1)
        self.bn1 = nn.BatchNorm2d(32)
        
        self.conv2 = nn.Conv2d(32, 64, kernel_size=3, padding=1)
        self.bn2 = nn.BatchNorm2d(64)
        
        self.conv3 = nn.Conv2d(64, 128, kernel_size=3, padding=1)
        self.bn3 = nn.BatchNorm2d(128)
        
        self.conv4 = nn.Conv2d(128, 256, kernel_size=3, padding=1)
        self.bn4 = nn.BatchNorm2d(256)
        
        # Pooling
        self.pool = nn.MaxPool2d(2, 2)
        
        # Fully connected layers
        # After 4 pooling operations: 32x32 -> 16x16 -> 8x8 -> 4x4 -> 2x2
        self.fc1 = nn.Linear(256 * 2 * 2, 512)
        self.dropout = nn.Dropout(0.5)
        self.fc2 = nn.Linear(512, 10)
        
    def forward(self, x):
        # Layer 1: Edge detection, color blobs
        x = self.pool(F.relu(self.bn1(self.conv1(x))))
        
        # Layer 2: Textures, simple patterns
        x = self.pool(F.relu(self.bn2(self.conv2(x))))
        
        # Layer 3: Object parts, shapes
        x = self.pool(F.relu(self.bn3(self.conv3(x))))
        
        # Layer 4: High-level features
        x = self.pool(F.relu(self.bn4(self.conv4(x))))
        
        # Flatten and classify
        x = x.view(-1, 256 * 2 * 2)
        x = F.relu(self.fc1(x))
        x = self.dropout(x)
        x = self.fc2(x)
        
        return x
    
    def get_feature_maps(self, x, layer_idx):
        """
        Extract feature maps from a specific layer
        
        Args:
            x: Input image tensor
            layer_idx: Layer index (1, 2, 3, or 4)
            
        Returns:
            Feature maps from the specified layer
        """
        if layer_idx == 1:
            return F.relu(self.bn1(self.conv1(x)))
        elif layer_idx == 2:
            x = self.pool(F.relu(self.bn1(self.conv1(x))))
            return F.relu(self.bn2(self.conv2(x)))
        elif layer_idx == 3:
            x = self.pool(F.relu(self.bn1(self.conv1(x))))
            x = self.pool(F.relu(self.bn2(self.conv2(x))))
            return F.relu(self.bn3(self.conv3(x)))
        elif layer_idx == 4:
            x = self.pool(F.relu(self.bn1(self.conv1(x))))
            x = self.pool(F.relu(self.bn2(self.conv2(x))))
            x = self.pool(F.relu(self.bn3(self.conv3(x))))
            return F.relu(self.bn4(self.conv4(x)))
        else:
            raise ValueError(f"Invalid layer_idx: {layer_idx}. Must be 1, 2, 3, or 4.")


def load_model(weights_path='cifar10_cnn.pth', device='cpu'):
    """
    Load the pre-trained model
    
    Args:
        weights_path: Path to the model weights file
        device: Device to load the model on ('cpu' or 'cuda')
        
    Returns:
        Loaded model in evaluation mode
    """
    model = SimpleCNN()
    
    try:
        # Load weights with weights_only=True for security
        state_dict = torch.load(weights_path, map_location=device, weights_only=True)
        model.load_state_dict(state_dict)
        print(f"✅ Model loaded from {weights_path}")
    except FileNotFoundError:
        print(f"⚠️ Weights file not found: {weights_path}")
        print("🔧 The model will use random weights. Train the model first using train.py")
    except Exception as e:
        print(f"❌ Error loading weights: {e}")
        print("🔧 The model will use random weights.")
    
    model.to(device)
    model.eval()
    
    return model


if __name__ == '__main__':
    # Test the model
    model = SimpleCNN()
    print("Model architecture:")
    print(model)
    
    # Test forward pass
    x = torch.randn(1, 3, 32, 32)
    output = model(x)
    print(f"\nInput shape: {x.shape}")
    print(f"Output shape: {output.shape}")
    
    # Test feature map extraction
    for layer_idx in range(1, 5):
        features = model.get_feature_maps(x, layer_idx)
        print(f"Layer {layer_idx} feature maps shape: {features.shape}")
