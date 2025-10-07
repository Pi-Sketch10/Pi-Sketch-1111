from flask import Flask, request, send_file
from vae.vae_gan_pipeline import generate_enhanced
from torchvision import transforms, utils as vutils
from PIL import Image
import torch, os

app = Flask(__name__)
device = "cuda" if torch.cuda.is_available() else "cpu"

@app.route("/enhance", methods=["POST"])
def enhance_sketch():
    file = request.files.get("file")
    if not file:
        return "No file uploaded", 400

    img = Image.open(file)
    transform = transforms.Compose([transforms.Grayscale(), transforms.Resize((64,64)), transforms.ToTensor()])
    img_tensor = transform(img).unsqueeze(0)

    enhanced_tensor = generate_enhanced(img_tensor)
    output_path = "outputs/enhanced_sketch.png"
    os.makedirs("outputs", exist_ok=True)
    vutils.save_image(enhanced_tensor, output_path, normalize=True)

    return send_file(output_path, mimetype="image/png")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
