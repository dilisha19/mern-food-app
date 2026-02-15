const ImageKit = require('imagekit');

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(file, fileName) {
    try {
        const result = await imagekit.upload({
            file: file,
            fileName: fileName,
        });
        console.log('Upload result:', result);
        return result;
    } catch (error) {
        console.error('Upload error:', error);
        throw error;
    }
}

module.exports = { uploadFile };
