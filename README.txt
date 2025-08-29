# Image Encryptor & Decryptor

## Overview
This project is a simple command-line tool for encrypting and decrypting images using a key-based transformation and random shuffling. It ensures that only users with the correct key can restore the original image.

## Features
- Encrypt an image using a numerical key.
- Decrypt an encrypted image with the same key.
- Supports multiple image formats (.png, .jpg, .jpeg, .bmp).

## Requirements
- Python 3.x
- Required Python Libraries:
  - 'PIL' (Pillow)
  - 'numpy'

To install the required libraries, run:
pip install pillow numpy

## How It Works
- **Encryption:**
  - The image pixels are modified by adding the key value.
  - The pixels are shuffled randomly using the key as a seed.
  - The modified image is saved as an encrypted version.
- **Decryption:**
  - The pixel positions are restored using the same key.
  - The key value is subtracted from each pixel to retrieve the original image.


Follow the on-screen instructions to encrypt or decrypt an image.

## Example
**Encrypt an Image:**
1. Run the script.
2. Select option `1` for encryption.
3. Enter the image file path.
4. Specify the output file path.
5. Provide an encryption key (integer).
6. The encrypted image will be saved.

**Decrypt an Image:**
1. Run the script.
2. Select option `2` for decryption.
3. Enter the encrypted image file path.
4. Specify the output file path.
5. Enter the same key used for encryption.
6. The decrypted image will be saved.

## Notes
- The encryption is based on pixel manipulation and shuffling.
- The same key must be used for decryption.
- Using a different key will result in an incorrect output.

## License
This project is open-source and available for modification and use under the MIT License.