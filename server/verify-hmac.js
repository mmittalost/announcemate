const crypto = require("crypto");

/**
 * Verifies the HMAC signature from Shopify.
 * @param {string} rawBody - The raw request body as a string.
 * @param {string} hmac - The HMAC signature from the X-Shopify-Hmac-Sha256 header.
 * @param {string} secret - Your Shopify App Secret.
 * @returns {boolean} True if the signature is valid.
 */
function verifyHmac(rawBody, hmac, secret) {
    if (!hmac || !secret) return false;

    const generatedHash = crypto
        .createHmac("sha256", secret)
        .update(rawBody, "utf8")
        .digest("base64");

    const hmacBuffer = Buffer.from(hmac, "base64");
    const generatedBuffer = Buffer.from(generatedHash, "base64");

    if (hmacBuffer.length !== generatedBuffer.length) {
        return false;
    }

    return crypto.timingSafeEqual(hmacBuffer, generatedBuffer);
}

module.exports = { verifyHmac };
