const Media = require("../models/mediaModel");

//  UPLOAD Media (Cloudinary Updated)
exports.uploadMedia = async (req, res) => {
  try {
    // Check if the uploaded file is a video or image
    const fileType = req.file.mimetype.startsWith("video") ? "video" : "image";

    const newMedia = new Media({
      type: fileType,
      src: req.file.path, // Cloudinary provides the full HTTPS URL in req.file.path
    });

    await newMedia.save();
    res.status(201).json(newMedia);
  } catch (error) {
    console.error("Cloudinary Upload Error:", error);
    res.status(500).json({ error: error.message });
  }
};

// FETCH all media
exports.getMedia = async (req, res) => {
  try {
    const media = await Media.find().sort({ createdAt: -1 });
    res.json(media);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🚀 DELETE media (Updated for Cloudinary)
exports.deleteMedia = async (req, res) => {
  try {
    const media = await Media.findByIdAndDelete(req.params.id);

    if (!media) {
      return res.status(404).json({ message: "Media not found" });
    }

    // Note: This removes the record from your MongoDB. 
    // The physical file stays in Cloudinary unless you use cloudinary.uploader.destroy()
    res.json({ message: "Media deleted successfully from database", id: req.params.id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
