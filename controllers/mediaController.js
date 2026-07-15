import Media from "../models/media.js";
import fs from "fs";
import path from "path";
import sharp from "sharp";

// =======================
// ADD MEDIA
// =======================
export const addMedia = async (req, res) => {
  try {
    // LIMIT
    const totalMedia = await Media.count();

    if (totalMedia >= 6) {
      return res.status(400).json({
        success: false,
        message: "Maximum 6 media allowed",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    let mediaPath = "";
    let mediaType = "";

    // =========================
    // IMAGE
    // =========================
    if (req.file.mimetype.startsWith("image")) {

      const compressedFile =
        `compressed-${Date.now()}.webp`;

      const outputPath = path.join(
        process.cwd(),
        "uploads",
        "media",
        compressedFile
      );

      await sharp(req.file.path)
        .resize({
          width: 1600,
          withoutEnlargement: true,
        })
        .webp({
          quality: 80,
        })
        .toFile(outputPath);

      // DELETE ORIGINAL
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }

      mediaPath = `/uploads/media/${compressedFile}`;
      mediaType = "image";
    }

    // =========================
    // VIDEO
    // =========================
    else {

      mediaPath =
        `/uploads/media/${req.file.filename}`;

      mediaType = "video";
    }

    const insertId = await Media.create({
      title: req.body.title,
      file: mediaPath,
      type: mediaType,
      link: req.body.link,
    });

    const media = await Media.getById(
      insertId
    );

    res.status(201).json({
      success: true,
      message:
        "Media added successfully",
      data: media,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// GET ALL MEDIA
// =======================
export const getMedia = async (
  req,
  res
) => {
  try {

    const media =
      await Media.getAll();

    res.status(200).json({
      success: true,
      data: media,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// DELETE MEDIA
// =======================
export const deleteMedia = async (req, res) => {
  try {
    const media = await Media.getById(req.params.id);

    if (!media) {
      return res.status(404).json({
        success: false,
        message: "Media not found",
      });
    }

    // DELETE FILE
    if (media.file) {
      const filename = media.file.split("/uploads/media/").pop();

      const filePath = path.join(
        process.cwd(),
        "uploads",
        "media",
        filename
      );

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await Media.delete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Media deleted successfully",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// UPDATE MEDIA
// =======================
export const updateMedia = async (req, res) => {
  try {

    const media =
      await Media.getById(req.params.id);

    if (!media) {
      return res.status(404).json({
        success: false,
        message: "Media not found",
      });
    }

    let mediaPath = media.file;
    let mediaType = media.type;

    // ==========================
    // NEW FILE
    // ==========================
    if (req.file) {

      // DELETE OLD FILE
      if (media.file) {

        const oldFilename =
          media.file.split("/uploads/media/").pop();

        const oldPath = path.join(
          process.cwd(),
          "uploads",
          "media",
          oldFilename
        );

        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }

      // ==========================
      // IMAGE
      // ==========================
      if (
        req.file.mimetype.startsWith("image")
      ) {

      console.log("MIME TYPE:", req.file.mimetype);

const compressedFile =
  `compressed-${Date.now()}.webp`;

const outputPath = path.join(
  process.cwd(),
  "uploads",
  "media",
  compressedFile
);

await sharp(req.file.path)
  .resize({
    width: 1600,
    withoutEnlargement: true,
  })
  .webp({
    quality: 80,
  })
  .toFile(outputPath);



// DELETE ORIGINAL
if (fs.existsSync(req.file.path)) {
  fs.unlinkSync(req.file.path);
}

mediaPath = `/uploads/media/${compressedFile}`;

console.log("Saved Path:", mediaPath);

mediaType = "image";}

      // ==========================
      // VIDEO
      // ==========================
      else {

        mediaPath =
          `/uploads/media/${req.file.filename}`;

        mediaType = "video";
      }
    }

    // UPDATE DATABASE
    await Media.update(
      req.params.id,
      {
        title: req.body.title,
        file: mediaPath,
        type: mediaType,
        link: req.body.link,
      }
    );

    const updatedMedia =
      await Media.getById(req.params.id);

    res.status(200).json({
      success: true,
      message:
        "Media updated successfully",
      data: updatedMedia,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};