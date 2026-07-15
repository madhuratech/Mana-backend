import express from "express";
import fs from "fs";
import path from "path";

import upload, {
    compressImage,
} from "../middleware/sectionUpload.js";

import {
    addSection,
    getSections,
    reorderSections,
} from "../controllers/sectionController.js";

import * as SectionModel from "../models/sectionModel.js";

const router = express.Router();


// GET ALL SECTIONS
router.get(
    "/",
    getSections
);


// REORDER SECTIONS
router.put(
    "/reorder",
    reorderSections
);


// ADD SECTION
router.post(
    "/",
    upload.single("image"),
    compressImage,
    addSection
);


// DELETE SECTION
router.delete(
    "/:id",
    async (req, res) => {

        try {

            const section =
                await SectionModel.getSectionById(
                    req.params.id
                );

            if (!section) {

                return res.status(404).json({
                    success: false,
                    message: "Section not found",
                });

            }

            // DELETE IMAGE
            if (
                section.image &&
                section.image.includes("/uploads/sections/")
            ) {

                const filename =
                    section.image
                        .split("/uploads/sections/")
                        .pop();

                const filePath = path.join(
                    process.cwd(),
                    "uploads",
                    "sections",
                    filename
                );

                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                }
            }

            await SectionModel.deleteSection(
                req.params.id
            );

            res.status(200).json({
                success: true,
                message: "Section deleted successfully",
            });

        } catch (error) {

            console.log(error);

            res.status(500).json({
                success: false,
                message: error.message,
            });

        }

    }
);


// UPDATE SECTION
router.put(
    "/:id",
    upload.single("image"),
    compressImage,
    async (req, res) => {

        try {

            const section =
                await SectionModel.getSectionById(
                    req.params.id
                );

            if (!section) {

                return res.status(404).json({
                    success: false,
                    message: "Section not found",
                });

            }

            let image = section.image;

            // NEW IMAGE
            if (req.file) {

                // DELETE OLD IMAGE
                if (
                    section.image &&
                    section.image.includes("/uploads/sections/")
                ) {

                    const filename =
                        section.image
                            .split("/uploads/sections/")
                            .pop();

                    const oldPath = path.join(
                        process.cwd(),
                        "uploads",
                        "sections",
                        filename
                    );

                    if (fs.existsSync(oldPath)) {
                        fs.unlinkSync(oldPath);
                    }
                }

                image =
                    `${process.env.BASE_URL}/uploads/sections/${req.file.filename}`;
            }

            const updatedSection =
                await SectionModel.updateSection(
                    req.params.id,
                    req.body.sectionName,
                    image
                );

            res.status(200).json({
                success: true,
                message: "Section updated successfully",
                data: updatedSection,
            });

        } catch (error) {

            console.log(error);

            res.status(500).json({
                success: false,
                message: error.message,
            });

        }

    }
);

export default router;