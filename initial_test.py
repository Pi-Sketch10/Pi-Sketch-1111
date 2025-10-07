import os
from PIL import Image
import torch

# ---------------------------
# Paths
# ---------------------------
TEST_IMAGE = "dataset/faces/test_face.jpg"   # Replace with one image for testing
ASM_OUTPUT = "outputs/asm/test_landmarks.npy"
VAE_OUTPUT = "outputs/vae/test_vae.png"
GAN_OUTPUT = "outputs/gan/initial_test.png"

# ---------------------------
# ASM Step (Optional)
# ---------------------------
try:
    from asm.shape_model import generate_shape
    print("Running ASM on test image...")
    landmarks = generate_shape(TEST_IMAGE)  # landmarks array
    # save if needed
    import numpy as np
    np.save(ASM_OUTPUT, landmarks)
except ImportError:
    print("ASM not ready, skipping ASM. Using random input instead.")
    landmarks = torch.randn(1, 68, 2)  # random landmarks for testing

# ---------------------------
# VAE Step
# ---------------------------
try:
    from vae.model import encode_vae, decode_vae
    print("Running VAE on landmarks...")
    latent = encode_vae(landmarks)
    vae_result = decode_vae(latent)
    vae_result.save(VAE_OUTPUT)
except ImportError:
    print("VAE not ready, using landmarks as pseudo-image.")
    vae_result = Image.new("RGB", (128, 128), color=(200, 200, 200))  # placeholder

# ---------------------------
# GAN Step
# ---------------------------
try:
    from gan.model import generate_gan
    print("Running GAN for final sketch...")
    final_sketch = generate_gan(vae_result)
except ImportError:
    print("GAN not ready, saving VAE result as final sketch.")
    final_sketch = vae_result

# Save final output
os.makedirs(os.path.dirname(GAN_OUTPUT), exist_ok=True)
final_sketch.save(GAN_OUTPUT)
print("✅ Initial test sketch generated at:", GAN_OUTPUT)
