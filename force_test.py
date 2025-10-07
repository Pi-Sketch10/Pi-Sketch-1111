from PIL import Image
import os

output_folder = "outputs/gan"
os.makedirs(output_folder, exist_ok=True)

img = Image.new("RGB", (128, 128), color=(200, 200, 200))
img.save(os.path.join(output_folder, "initial_test.png"))

print("✅ Test sketch created in outputs/gan/initial_test.png")
