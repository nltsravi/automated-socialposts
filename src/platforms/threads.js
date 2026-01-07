const axios = require('axios');
const config = require('../../config/config');
const { log } = require('../utils');

async function postToThreads(content) {
    if (!config.social.threads.userId || !config.social.threads.accessToken) {
        log.warning('Threads credentials missing. Skipping.');
        return false;
    }

    // Content for threads is just text usually, but can be image. 
    // Our formatter returns 'threads' as text string.
    // If we wanted image, we'd need to handle that, but for now assuming text.

    try {
        // Step 1: Create Container
        const containerUrl = `https://graph.threads.net/v1.0/${config.social.threads.userId}/threads`;
        const containerRes = await axios.post(containerUrl, {
            media_type: 'TEXT',
            text: content,
            access_token: config.social.threads.accessToken
        });

        if (!containerRes.data || !containerRes.data.id) {
            throw new Error('Failed to create Threads media container.');
        }

        const creationId = containerRes.data.id;

        // Step 2: Publish Container
        const publishUrl = `https://graph.threads.net/v1.0/${config.social.threads.userId}/threads_publish`;
        const publishRes = await axios.post(publishUrl, {
            creation_id: creationId,
            access_token: config.social.threads.accessToken
        });

        if (publishRes.data && publishRes.data.id) {
            log.info(`Successfully posted to Threads: ${publishRes.data.id}`);
            return true;
        }
    } catch (error) {
        log.error('Failed to post to Threads:', error.response ? error.response.data : error);
    }
    return false;
}

module.exports = { postToThreads };
