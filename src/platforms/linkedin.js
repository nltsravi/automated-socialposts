const axios = require('axios');
const config = require('../../config/config');
const { log } = require('../utils');

async function postToLinkedIn(content) {
    if (!config.social.linkedin.accessToken || !config.social.linkedin.orgId) {
        log.warning('LinkedIn credentials missing. Skipping.');
        return false;
    }

    const author = `urn:li:organization:${config.social.linkedin.orgId}`;
    // Note: content contains "\n\n🔗 Read more: url". 
    // LinkedIn allows structure. We can use 'article' media or just text with link.
    // For simplicity, we'll post text with a link object if possible, or just text.
    // The 'content' string passed here is already formatted text including the link.

    try {
        const url = 'https://api.linkedin.com/rest/posts';
        const postData = {
            author: author,
            commentary: content,
            visibility: "PUBLIC",
            distribution: {
                feedDistribution: "MAIN_FEED",
                targetEntities: [],
                thirdPartyDistributionChannels: []
            },
            content: {
                media: {
                    title: "News Update", // Could improve by passing title separately if needed
                    id: config.social.linkedin.orgId // Just dummy, actually better to omit media if we just want text, but for Article? 
                    // Let's stick to simple commentary post which auto-previews links usually.
                }
            },
            lifecycleState: "PUBLISHED",
            isReshareDisabledByAuthor: false
        };

        // Simplified payload for just text (link preview often works automatically if link is in text)
        const simplePayload = {
            author: author,
            commentary: content,
            visibility: "PUBLIC",
            distribution: {
                feedDistribution: "MAIN_FEED",
                targetEntities: [],
                thirdPartyDistributionChannels: []
            },
            lifecycleState: "PUBLISHED",
            isReshareDisabledByAuthor: false
        };

        const response = await axios.post(url, simplePayload, {
            headers: {
                'Authorization': `Bearer ${config.social.linkedin.accessToken}`,
                'LinkedIn-Version': '202401', // Use recent version
                'X-Restli-Protocol-Version': '2.0.0',
                'Content-Type': 'application/json'
            }
        });

        if (response.headers['x-restli-id']) {
            log.info(`Successfully posted to LinkedIn: ${response.headers['x-restli-id']}`);
            return true;
        }
    } catch (error) {
        log.error('Failed to post to LinkedIn:', error.response ? error.response.data : error);
    }
    return false;
}

module.exports = { postToLinkedIn };
