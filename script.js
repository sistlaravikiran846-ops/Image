document.getElementById("encryptBtn").addEventListener("click", encryptImage);
document.getElementById("decryptBtn").addEventListener("click", decryptImage);
document.getElementById("fileInput").addEventListener("change", updateFileName);

function encryptImage() {
    processImage(true);
}

function decryptImage() {
    processImage(false);
}

// Function to update file name display
function updateFileName() {
    const fileInput = document.getElementById("fileInput");
    const fileNameDisplay = document.getElementById("fileName");

    if (fileInput.files.length > 0) {
        fileNameDisplay.textContent = `Selected File: ${fileInput.files[0].name}`;
    } else {
        fileNameDisplay.textContent = "No file selected";
    }
}

// Drag & Drop File Upload
const uploadArea = document.getElementById("uploadArea");
const fileInput = document.getElementById("fileInput");

uploadArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    uploadArea.style.background = "rgba(255, 255, 255, 0.3)";
});

uploadArea.addEventListener("dragleave", () => {
    uploadArea.style.background = "transparent";
});

uploadArea.addEventListener("drop", (e) => {
    e.preventDefault();
    fileInput.files = e.dataTransfer.files;
    updateFileName();
    uploadArea.style.background = "transparent";
});

function processImage(isEncrypting) {
    const file = fileInput.files[0];
    const key = parseInt(document.getElementById("keyInput").value);

    if (!file || isNaN(key)) {
        alert("Please select an image and enter a valid key.");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(event) {
        const img = new Image();
        img.src = event.target.result;

        img.onload = function() {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            // Apply encryption or decryption
            for (let i = 0; i < data.length; i++) {
                if (i % 4 !== 3) { // Ignore alpha channel
                    data[i] = isEncrypting ? (data[i] + key) % 256 : (data[i] - key + 256) % 256;
                }
            }

            ctx.putImageData(imageData, 0, 0);

            // Convert to downloadable image
            canvas.toBlob((blob) => {
                const processedImageUrl = URL.createObjectURL(blob);
                downloadImage(processedImageUrl, isEncrypting ? "encrypted.png" : "decrypted.png");
            }, "image/png");
        };
    };
    reader.readAsDataURL(file);
}

function downloadImage(imageUrl, filename) {
    const downloadLink = document.getElementById("downloadLink");
    downloadLink.href = imageUrl;
    downloadLink.download = filename;
    downloadLink.style.display = "block";
    downloadLink.textContent = `Download ${filename}`;

    // Show processed image
    const outputImage = document.getElementById("outputImage");
    outputImage.src = imageUrl;
    outputImage.style.display = "block";
}
