import multer from "multer";
import fs from "fs";

// Create uploads directory if it doesn't exist
const uploadsDir = './uploads';
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, callback) {
        callback(null, uploadsDir); // ✅ ADD THIS LINE
    },
    filename: function (req, file, callback) {
        callback(null, Date.now() + '-' + file.originalname); // ✅ Added timestamp to avoid conflicts
    }
});

const upload = multer({ 
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB file size limit ✅ Added limits
    }
});

export default upload;