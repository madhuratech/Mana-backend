import multer from "multer";
import sharp from "sharp";
import fs from "fs";
import path from "path";

// ======================
// UPLOAD DIRECTORY
// ======================

const uploadDir = path.join("uploads", "products");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// ======================
// MULTER
// ======================

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed."));
    }
  },
});

// ======================
// PROCESS IMAGE
// ======================

const processImage = async (file) => {

  const fileName =
    `${Date.now()}-${Math.round(Math.random() * 1e9)}.webp`;

  const filePath =
    path.join(uploadDir, fileName);

  await sharp(file.buffer)
    .rotate()
    .resize({
      width: 1600,
      withoutEnlargement: true,
      fit: "inside",
    })
    .webp({
      quality: 80,
    })
    .toFile(filePath);

  return {
    fieldname: file.fieldname,
    filename: fileName,
    path: `/uploads/products/${fileName}`,
  };

};

// ======================
// COMPRESS IMAGES
// ======================

const compressImages = async (req, res, next) => {

  try {

    if (!req.files) {
      return next();
    }

    // Main Image
    if (req.files.image?.length) {

      req.files.image = await Promise.all(
        req.files.image.map(processImage)
      );

    }

    // Gallery Images
    if (req.files.gallery?.length) {

      req.files.gallery = await Promise.all(
        req.files.gallery.map(processImage)
      );

    }

    next();

  } catch (error) {

    next(error);

  }

};

// ======================
// EXPORT
// ======================

export default [
  upload.fields([
    {
      name: "image",
      maxCount: 1,
    },
    {
      name: "gallery",
      maxCount: 15,
    },
  ]),
  compressImages,
];