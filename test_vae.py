import torch
from vae_model import VAE
   # ✅ fixed import

# Create model
vae = VAE(latent_dim=128)

# Dummy input (batch of 1, 3x64x64 image)
x = torch.randn(1, 3, 64, 64)

# Forward pass
recon, mu, logvar = vae(x)

print("Input shape:", x.shape)
print("Reconstructed shape:", recon.shape)
print("Mean vector shape:", mu.shape)
print("Logvar vector shape:", logvar.shape)
