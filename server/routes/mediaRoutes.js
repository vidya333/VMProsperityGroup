const express = require("express");
const { upload } = require("../config/cloudinary"); // Import your new config
const { uploadMedia, getMedia, deleteMedia } = require("../controllers/mediaController");

const router = express.Router();

// The upload endpoint now uses Cloudinary
router.post("/upload", upload.single("file"), uploadMedia);

router.get("/", getMedia);
router.delete("/:id", deleteMedia);

module.exports = router;
