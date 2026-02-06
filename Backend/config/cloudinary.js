const cloudinary = require('cloudinary').v2;
const dotenv = require('dotenv');
const path = require('path');

// Ensure dotenv finds the file even if running from a different directory
dotenv.config({ path: path.resolve(__dirname, '../.env') });

console.log("Checking API Key in Config File:", process.env.CLOUDINARY_API_KEY ? "FOUND" : "NOT FOUND");

// console.log("USER : ", req.user._id);

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

module.exports = cloudinary;