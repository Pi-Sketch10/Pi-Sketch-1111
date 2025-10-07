from PIL import Image
import os

print("✅ Test script is running...")

# Make sure output folder exists
os.makedirs("outputs/gan", exist_ok=True)

# Create a simple placeholder image
img = Image.new("RGB", (128, 128), color=(200, 200, 200))
img.save("outputs/gan/initial_test.png")

print("✅ Initial test sketch generated at: outputs/gan/initial_test.png")
