const axios = require('axios');
const config = require('../../config/config');
const { log } = require('../utils');

async function postToFacebook(content) {
    if (!config.social.facebook.pageToken || !config.social.facebook.pageId) {
        log.warning('Facebook credentials missing. Skipping.');
        return false;
    }

    try {
        const url = `https://graph.facebook.com/v19.0/${config.social.facebook.pageId}/feed`;
        const response = await axios.post(url, {
            message: content,
            access_token: config.social.facebook.pageToken
        });

        if (response.data && response.data.id) {
            log.info(`Successfully posted to Facebook: ${response.data.id}`);
            return true;
        }
    } catch (error) {
        log.error('Failed to post to Facebook:', error.response ? error.response.data : error);
    }
    return false;
}

module.exports = { postToFacebook };
