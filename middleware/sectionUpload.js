import multer from "multer";
import sharp from "sharp";
import fs from "fs";
import path from "path";

const uploadPath = path.join("uploads", "sections");

// Create uploads/sections if it doesn't exist
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

// Multer Storage
const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, uploadPath);
    },

    filename(req, file, cb) {
        const uniqueName =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1e9);

        cb(
            null,
            uniqueName +
            path.extname(file.originalname)
        );
    },
});

const upload = multer({
    storage,
});

// Compress Single Image
export const compressImage = async (
    req,
    res,
    next
) => {
    try {

        if (!req.file) {
            return next();
        }

        const fileName =
            path.parse(req.file.filename).name +
            ".webp";

        const outputPath = path.join(
            uploadPath,
            fileName
        );

        await sharp(req.file.path)
            .resize({
                width: 1600,
                withoutEnlargement: true,
            })
            .webp({
                quality: 75,
            })
            .toFile(outputPath);

        // Delete original image
        fs.unlinkSync(req.file.path);

        // Update req.file
        req.file.filename = fileName;
        req.file.path = outputPath;

        next();

    } catch (error) {

        next(error);

    }
};

export default upload;