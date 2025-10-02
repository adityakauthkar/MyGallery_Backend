const mongoose = require('mongoose');

const uploadSchema = new mongoose.Schema({


    url: {
        type: String,
        required: true
    },
    caption: {
        type: String,
        default:""
    },
    date: {
        type: Date,
        default: Date.now,
    },
    public_id:{
        type:String,
    }
    




});

const UploadSchema = mongoose.model('Upload' , uploadSchema);
module.exports = UploadSchema; 