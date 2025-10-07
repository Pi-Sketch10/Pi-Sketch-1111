from asm.shape_model import train_shape_model

if __name__ == "__main__":
    train_shape_model(
        dataset_path='dataset/faces/',  # Path to your .npy landmarks
        save_path='asm_model.pkl'       # Output model file
    )
