import os
from backend.models.gan import process  # import the function

# Path to the VAE output image you want to enhance
vae_output_path = os.path.join("backend", "static", "outputs", "test_input.png")  # your input image

# Run GAN enhancement
final_image_path = process(vae_output_path)

print(f"GAN enhancement done. Output saved as {final_image_path}")
