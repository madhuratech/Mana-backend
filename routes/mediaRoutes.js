import express from "express";
import mediaUpload from "../middleware/mediaUpload.js";

import {
  addMedia,
  getMedia,
  updateMedia,
  deleteMedia,
} from "../controllers/mediaController.js";

const router = express.Router();

// ADD MEDIA
router.post(
  "/add",
  mediaUpload.single("media"),
  addMedia
);

// GET ALL MEDIA
router.get(
  "/all",
  getMedia
);

router.get("/", getMedia);


// UPDATE MEDIA
router.put(
  "/update/:id",
  mediaUpload.single("media"),
  updateMedia
);

// DELETE MEDIA
router.delete(
  "/delete/:id",
  deleteMedia
);

export default router;