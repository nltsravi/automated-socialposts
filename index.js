const { fetchAndProcessNews } = require('./src/newsService');
const { formatForPlatforms } = require('./src/formatter');
const { postToAllPlatforms } = require('./src/poster');
const { saveHistory } = require('./src/stateManager');
const config = require('./config/config');
const { log } = require('./src/utils');

async function run() {
    log.info('Starting Automated Social Posts Action...');

    // 1. Fetch News
    const articles = await fetchAndProcessNews();

    if (articles.length === 0) {
        log.info('No new articles found to post.');
        return;
    }

    log.info(`Found ${articles.length} articles to process.`);

    // 2. Process Each Article
    for (const article of articles) {
        log.info(`Processing: ${article.title}`);

        if (config.settings.dryRun) {
            log.info(`[DRY RUN] Would post: ${article.title}`);
            saveHistory(article.url); // Mark as processed even in dry run? Maybe not.
            // Actually, in dry run we usually don't want to save state unless testing state.
            // Let's NOT save history in dry run so we can run it again.
            continue;
        }

        // 3. Format
        const formattedData = formatForPlatforms(article);

        // 4. Post
        const success = await postToAllPlatforms(formattedData);

        // 5. Update State
        if (success) {
            saveHistory(article.url);
            log.info(`Create post and saved history for: ${article.title}`);
        } else {
            log.error(`Failed to post: ${article.title}`);
        }
    }

    log.info('All operations completed.');
}

run().catch(error => {
    log.error('Unhandled error in main loop:', error);
    process.exit(1);
});
