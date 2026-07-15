import express from "express";

import upload, {
    compressImages,
} from "../middleware/categoryUpload.js";

import {
    addCategory,
    getCategories,
    getSingleCategory,
    updateCategory,
    deleteCategory,
} from "../controllers/categoryController.js";

const router = express.Router();


// GET ALL CATEGORIES
router.get(
    "/",
    getCategories
);


// GET SINGLE CATEGORY
router.get(
    "/:id",
    getSingleCategory
);


// ADD CATEGORY
router.post(
    "/",
    upload.fields([
        {
            name: "image",
            maxCount: 1,
        },
        {
            name: "bannerImage",
            maxCount: 1,
        },
    ]),
    compressImages,
    addCategory
);


// UPDATE CATEGORY
router.put(
    "/:id",
    upload.fields([
        {
            name: "image",
            maxCount: 1,
        },
        {
            name: "bannerImage",
            maxCount: 1,
        },
    ]),
    compressImages,
    updateCategory
);


// DELETE CATEGORY
router.delete(
    "/:id",
    deleteCategory
);

export default router;