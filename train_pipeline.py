# train_pipeline.py
from asm import train as train_asm
from test_vae import train as train_vae
from gan import train as train_gan

def main():
    print(">>> TRAIN_PIPELINE.PY IS RUNNING <<<")
    print("[1/3] ASM")
    train_asm()
    print("[2/3] VAE")
    train_vae()
    print("[3/3] GAN")
    train_gan()
    print("=== Pipeline Test Finished ===")

if __name__ == "__main__":
    main()
