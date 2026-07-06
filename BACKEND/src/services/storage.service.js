const ImageKit = require('@imagekit/nodejs')

// ImageKit requires multiple credentials.
// Expected env vars:
// - IMAGEKIT_PRIVATE_KEY
// - IMAGEKIT_PUBLIC_KEY
// - IMAGEKIT_URL_ENDPOINT
const { IMAGEKIT_PRIVATE_KEY, IMAGEKIT_PUBLIC_KEY, IMAGEKIT_URL_ENDPOINT } = process.env;

if (!IMAGEKIT_PRIVATE_KEY || !IMAGEKIT_PUBLIC_KEY || !IMAGEKIT_URL_ENDPOINT) {
    console.warn('ImageKit env vars missing. Expected IMAGEKIT_PRIVATE_KEY, IMAGEKIT_PUBLIC_KEY, IMAGEKIT_URL_ENDPOINT');
}

const imagekit = new ImageKit({
    privateKey: IMAGEKIT_PRIVATE_KEY,
    publicKey: IMAGEKIT_PUBLIC_KEY,
    urlEndpoint: IMAGEKIT_URL_ENDPOINT,
});

async function uploadFile(buffer) {
    const fileName = `image-${Date.now()}.jpg`;

    const result = await imagekit.files.upload({
        file: buffer.toString('base64'),
        fileName,
    });

    return result;
}

module.exports = uploadFile;
