from PIL import Image
import os

# Make sure the output folder exists
output_folder = "outputs/gan"
os.makedirs(output_folder, exist_ok=True)

# Create a proper placeholder image (gray square)
img = Image.new("RGB", (128, 128), color=(200, 200, 200))
output_path = os.path.join(output_folder, "initial_test.png")
img.save(output_path)

print("✅ Test sketch successfully created at:", output_path)
