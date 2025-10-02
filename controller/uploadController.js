const uploadSchema = require("../models/uploadModel");
const cloudinary = require("cloudinary").v2;
const multer = require("multer");

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = multer.memoryStorage();
const upload = multer({ storage });


//const uploadImage:
const uploadImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }

        const caption = req.body.caption || "";

        const uploadStream = cloudinary.uploader.upload_stream(
            { folder: "gallery" },
            async (error, result) => {
                if (error) {
                    return res.status(500).json({ error: error.message });
                }

                // Save in MongoDB
                const newImage = new uploadSchema({
                    url: result.secure_url,
                    public_id: result.public_id,
                    caption: caption,
                });

                await newImage.save();

                res.status(201).json(newImage);
            }
        );

        uploadStream.end(req.file.buffer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

//  Get All Images
const getAllImages = async (req, res) => {
    try {
        const images = await uploadSchema.find().sort({ createdAt: -1 });
        res.json(images);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


const getImageById = async (req, res) => {
    try {
        const { id } = req.params;
        const image = await uploadSchema.findById(id);
        if (!image) {
            return res.status(404).json({
                message: 'Image not found',
            });
        }
        res.json(image);
    } catch (error) {
        res.status(500).json({ error: error.message });

    };
};

//  Delete Image
const deleteImageById = async (req, res) => {
    try {
        const { id } = req.params;

        const image = await uploadSchema.findById(id);
        if (!image) {
            return res.status(404).json({ error: "Image not found" });
        }

        // Delete from Cloudinary
        await cloudinary.uploader.destroy(image.public_id);

        // Delete from DB
        await image.deleteOne();

        res.json({ message: "Image deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};



const updateCaption = async (req, res) => {
    try {
        const { id } = req.params;
        const { caption } = req.body;

        if (!caption) {
            res.json(400).json({
                error: "caption is required",
            })
        }

        const image = await uploadSchema.findByIdAndUpdate(
            id,
            { caption },
            { new: true }
        )

        if (!image) {
            return res.status(404).json({ error: "Image not found" });
        }

        res.json(image);

    } catch (error) {
        res.status(500).json({ error: error.message });

    }
}

const searchByCaption = async (req, res) => {
    try {
        const { caption } = req.query; 

        if (!caption || caption.trim() === "") {
            return res.status(400).json({ error: "Caption query is required" });
        }

        const images = await uploadSchema.find({
            caption: { $regex: caption, $options: "i" }
        });

        if (!images.length) {
            return res.status(404).json({ message: "No images found with this caption" });
        }

        res.json(images);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


module.exports = { uploadImage, getAllImages, deleteImageById, upload, getImageById  , updateCaption , searchByCaption};
