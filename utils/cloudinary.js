const cloundinary = require('cloudinary').v2;
const multer = require('multer');

cloundinary.config({
    clound_name: proccess.env.CLOUDINARY_CLOUND_NAME,
    api_key: proccess.env.CLOUDINARY_API_KEY,
    api_secret: proccess.env.CLOUDINARY_API_SECRET
});

const storage = multer.memoryStorage({});
const upload = multer({ storage });

const uploadToCloudinary = (buffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder: 'vlsc-shop'},
            (error, result) => {
                if (error) reject(error);
                else resolve(result);
            }
        );
        stream.end(buffer);
    });
};

module.exports = { upload, uploadToCloudinary };
