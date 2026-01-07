const axios = require('axios');
const config = require('../../config/config');
const { log } = require('../utils');

async function postToInstagram(content) {
    if (!config.social.instagram.userId || !config.social.instagram.accessToken) {
        log.warning('Instagram credentials missing. Skipping.');
        return false;
    }

    const { imageUrl, caption } = content;

    if (!imageUrl) {
        log.warning('Instagram requires an image URL. Skipping.');
        return false;
    }

    try {
        // Step 1: Create Container
        const containerUrl = `https://graph.facebook.com/v19.0/${config.social.instagram.userId}/media`;
        const containerRes = await axios.post(containerUrl, {
            image_url: imageUrl,
            caption: caption,
            access_token: config.social.instagram.accessToken
        });

        if (!containerRes.data || !containerRes.data.id) {
            throw new Error('Failed to create Instagram media container.');
        }

        const creationId = containerRes.data.id;

        // Step 2: Publish Container
        const publishUrl = `https://graph.facebook.com/v19.0/${config.social.instagram.userId}/media_publish`;
        const publishRes = await axios.post(publishUrl, {
            creation_id: creationId,
            access_token: config.social.instagram.accessToken
        });

        if (publishRes.data && publishRes.data.id) {
            log.info(`Successfully posted to Instagram: ${publishRes.data.id}`);
            return true;
        }
    } catch (error) {
        log.error('Failed to post to Instagram:', error.response ? error.response.data : error);
    }
    return false;
}

module.exports = { postToInstagram };
