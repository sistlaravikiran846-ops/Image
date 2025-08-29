from PIL import Image
import numpy as np

def ensure_valid_extension(output_path, default_ext=".png"):
    if not any(output_path.lower().endswith(ext) for ext in [".png", ".jpg", ".jpeg", ".bmp"]):
        output_path += default_ext
    return output_path

def encrypt_image(image_path, output_path, key):
    output_path = ensure_valid_extension(output_path)
    img = Image.open(image_path).convert("RGB")
    np_img = np.array(img, dtype=np.int16)
    encrypted_img = (np_img + key) % 256
    
    encrypted_img = encrypted_img.flatten()
    np.random.seed(key)
    np.random.shuffle(encrypted_img)
    encrypted_img = encrypted_img.reshape(np_img.shape)
    
    Image.fromarray(encrypted_img.astype(np.uint8)).save(output_path)
    print(f"Encryption complete! Saved as: {output_path}")

def decrypt_image(image_path, output_path, key):
    output_path = ensure_valid_extension(output_path)
    img = Image.open(image_path).convert("RGB")
    np_img = np.array(img, dtype=np.int16)
    
    shape = np_img.shape
    np_img = np_img.flatten()
    np.random.seed(key)
    indices = np.arange(np_img.size)
    np.random.shuffle(indices)
    decrypted_img = np_img[np.argsort(indices)].reshape(shape)
    decrypted_img = (decrypted_img - key) % 256
    
    Image.fromarray(decrypted_img.astype(np.uint8)).save(output_path)
    print(f"Decryption complete! Saved as: {output_path}")

def main():
    print("Welcome to Image Encryptor & Decryptor!")
    while True:
        print("\n1: Encrypt an image")
        print("2: Decrypt an image")
        print("3: Exit")
        choice = input("Enter your choice (1/2/3): ")
        
        if choice == '3':
            print("Exiting program.")
            break
        elif choice not in ['1', '2']:
            print("Invalid choice. Please enter 1, 2, or 3.")
            continue
        
        image_path = input("Enter image file path: ").strip().strip('"')
        output_path = input("Enter output file path: ").strip().strip('"')
        
        try:
            key = int(input("Enter an encryption key (integer): "))
        except ValueError:
            print("Invalid key. Please enter a valid integer.")
            continue
        
        if choice == '1':
            encrypt_image(image_path, output_path, key)
        elif choice == '2':
            decrypt_image(image_path, output_path, key)

if __name__ == "__main__":
    main()