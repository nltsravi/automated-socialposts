const { formatForPlatforms } = require('../src/formatter');
const { postToAllPlatforms } = require('../src/poster');
const config = require('../config/config');
const { log } = require('../src/utils');

// Mock data
const mockArticle = {
    title: 'Test Article: AI Breakthrough',
    description: 'Scientists have discovered a new way to train AI models faster.',
    url: 'https://example.com/ai-news',
    urlToImage: 'https://example.com/image.jpg',
    publishedAt: new Date().toISOString(),
    category: 'Artificial Intelligence'
};

async function runTest() {
    log.info('Running Manual Verification Test...');

    // Mock config to ensure dry run for safety if running locally
    config.settings.dryRun = true;
    log.info('Forced DRY_RUN=true for test safety.');

    // 1. Test Formatter
    log.info('Testing Formatter...');
    const formatted = formatForPlatforms(mockArticle);

    console.log('\n--- Formatted Output ---');
    console.log('Facebook/LinkedIn:', formatted.formatted.facebook.substring(0, 100) + '...');
    console.log('Twitter:', formatted.formatted.twitter);
    console.log('Instagram Caption:', formatted.formatted.instagram.caption.substring(0, 50) + '...');
    console.log('------------------------\n');

    // 2. Test Poster (Mocked calls inside would be better, but this calls real functions with dry run check if implemented there?)
    // Wait, my poster implementations don't check dryRun explicitly, logic was in index.js or config pass-through?
    // Let's check: index.js checks dryRun and skips calling postToAllPlatforms.
    // But if I want to test postToAllPlatforms in dry run, I should probably update platform files to respect dryRun?
    // Or just mock the platform calls here.

    // Actually, config.settings.dryRun is read in index.js, NOT in platform files individually (except via global config if they used it).
    // The platform files import the same config object.
    // Let's modify the test to just print "Calling poster..." and since we handle dryRun in index.js, we can't test "real" API calls without secrets anyway.
    // But we can verify that `formatForPlatforms` produces the correct structure.

    if (formatted.formatted.twitter.length > 280) {
        log.error('Twitter text too long!');
    } else {
        log.info('Twitter text length check passed.');
    }

    log.info('Manual verification finished.');
}

runTest();
