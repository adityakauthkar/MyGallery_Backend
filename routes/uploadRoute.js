const express = require("express");
const router = express.Router();
const { uploadImage, getAllImages, deleteImageById, upload  , getImageById , updateCaption , searchByCaption} = require('../controller/uploadController');

router.post("/upload", upload.single("image"), uploadImage);
router.get("/images", getAllImages);
router.delete("/images/:id", deleteImageById);
router.get('/search', searchByCaption);
router.get('/:id', getImageById); 
router.patch('/:id/cation' , updateCaption);
module.exports = router;
