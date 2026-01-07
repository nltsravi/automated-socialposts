const { log } = require('./utils');
const { postToFacebook } = require('./platforms/facebook');
const { postToInstagram } = require('./platforms/instagram');
const { postToLinkedIn } = require('./platforms/linkedin');
const { postToTwitter } = require('./platforms/twitter');
const { postToThreads } = require('./platforms/threads');

/**
 * Distributes the post to all configured platforms.
 * @param {object} formattedPost - The output from formatter.js
 * @returns {Promise<boolean>} True if at least one platform succeeded.
 */
async function postToAllPlatforms(formattedPost) {
    const { formatted } = formattedPost;
    let successCount = 0;

    // Execute in parallel for speed, or sequence for rate limit safety?
    // Parallel is fine for different services.

    const results = await Promise.allSettled([
        postToFacebook(formatted.facebook),
        postToInstagram(formatted.instagram),
        postToLinkedIn(formatted.linkedin),
        postToTwitter(formatted.twitter),
        postToThreads(formatted.threads)
    ]);

    results.forEach((result, index) => {
        if (result.status === 'fulfilled' && result.value === true) {
            successCount++;
        } else if (result.status === 'rejected') {
            log.error(`Platform ${index} failed critically:`, result.reason);
        }
    });

    log.info(`Posted article to ${successCount} platforms.`);
    return successCount > 0;
}

module.exports = {
    postToAllPlatforms
};
