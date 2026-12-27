const cloudinary = require('cloudinary').v2;

let configured = false;

function isCloudinaryConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

function ensureConfigured() {
  if (!isCloudinaryConfigured()) return false;
  if (!configured) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME.trim(),
      api_key: process.env.CLOUDINARY_API_KEY.trim(),
      api_secret: process.env.CLOUDINARY_API_SECRET.trim(),
      secure: true,
    });
    configured = true;
  }
  return true;
}

/**
 * Uploads a Base64 data URI image to Cloudinary when configured.
 * Falls back gracefully to storing the compressed Base64 string in MongoDB
 * if Cloudinary credentials are not set yet.
 *
 * Returns { url, publicId }
 */
async function uploadImageIfConfigured(imageValue, folder = 'birthdays') {
  if (!imageValue) {
    return { url: '', publicId: '' };
  }

  // Already a hosted URL (no re-upload needed)
  if (/^https?:\/\//i.test(imageValue)) {
    return { url: imageValue, publicId: '' };
  }

  if (!ensureConfigured()) {
    // Safe fallback for zero-config local dev
    return { url: imageValue, publicId: '' };
  }

  const result = await cloudinary.uploader.upload(imageValue, {
    folder: `deepay/${folder}`,
    resource_type: 'image',
    transformation: [{ quality: 'auto', fetch_format: 'auto' }],
  });

  return {
    url: result.secure_url,
    publicId: result.public_id,
  };
}

/**
 * Deletes an image from Cloudinary by publicId (best-effort, never crashes the request).
 */
async function deleteCloudinaryImage(publicId) {
  if (!publicId || !ensureConfigured()) return;
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: 'image' });
  } catch (err) {
    console.error(`Cloudinary cleanup failed for "${publicId}":`, err.message);
  }
}

module.exports = {
  isCloudinaryConfigured,
  uploadImageIfConfigured,
  deleteCloudinaryImage,
};
