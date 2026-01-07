const { TwitterApi } = require('twitter-api-v2');
const config = require('../../config/config');
const { log } = require('../utils');

async function postToTwitter(content) {
    if (!config.social.twitter.appKey || !config.social.twitter.appSecret ||
        !config.social.twitter.accessToken || !config.social.twitter.accessSecret) {
        log.warning('Twitter credentials missing. Skipping.');
        return false;
    }

    const client = new TwitterApi({
        appKey: config.social.twitter.appKey,
        appSecret: config.social.twitter.appSecret,
        accessToken: config.social.twitter.accessToken,
        accessSecret: config.social.twitter.accessSecret,
    });

    try {
        const response = await client.v2.tweet(content);
        if (response.data && response.data.id) {
            log.info(`Successfully posted to X (Twitter): ${response.data.id}`);
            return true;
        }
    } catch (error) {
        log.error('Failed to post to X (Twitter):', error);
    }
    return false;
}

module.exports = { postToTwitter };
