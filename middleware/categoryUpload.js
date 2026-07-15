import multer from "multer";
import sharp from "sharp";
import fs from "fs";
import path from "path";

const uploadPath = path.join("uploads", "categories");

// Create folder if not exists
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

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

// COMPRESS ALL FILES
export const compressImages = async (
    req,
    res,
    next
) => {

    try {

        if (!req.files)
            return next();

        for (const field in req.files) {

            for (const file of req.files[field]) {

                const outputName =
                    path.parse(file.filename).name +
                    ".webp";

                const outputPath =
                    path.join(
                        uploadPath,
                        outputName
                    );

                await sharp(file.path)
                    .resize({
                        width: 1600,
                        withoutEnlargement: true,
                    })
                    .webp({
                        quality: 75,
                    })
                    .toFile(outputPath);

                fs.unlinkSync(file.path);

                file.filename =
                    outputName;

                file.path =
                    outputPath;
            }
        }

        next();

    } catch (error) {

        next(error);
    }
};

export default upload;