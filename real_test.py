from PIL import Image
import os

def generate_gan(img):
    # For testing: just return the same image
    return img

INPUT_IMAGE = "faces/test_face.jpg"
OUTPUT_FOLDER = "outputs/gan"
os.makedirs(OUTPUT_FOLDER, exist_ok=True)
OUTPUT_FILE = os.path.join(OUTPUT_FOLDER, "real_test.png")

# Load input image
img = Image.open(INPUT_IMAGE).convert("RGB")

# Generate final sketch with GAN
final_sketch = generate_gan(img)
final_sketch.save(OUTPUT_FILE)

print("✅ Real test sketch generated at:", OUTPUT_FILE)
