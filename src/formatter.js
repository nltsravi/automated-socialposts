const { format, parseISO } = require('date-fns');

/**
 * Clean up text text (remove newlines, etc).
 */
function cleanText(text) {
    if (!text) return '';
    return text.replace(/[\r\n]+/g, ' ').trim();
}

/**
 * Generate hashtags based on the category.
 * @param {string} category 
 * @returns {string} String of hashtags
 */
function getHashtags(category) {
    const map = {
        'Artificial Intelligence': '#AI #ArtificialIntelligence #TechNews #FutureTech',
        'Quantum Computing': '#QuantumComputing #Quantum #Science #TechNews',
        'Information Technology': '#IT #TechTrends #InformationTechnology #Tech',
        'DevOps': '#DevOps #CloudComputing #SRE #SoftwareEngineering'
    };
    return map[category] || '#TechNews #Technology';
}

/**
 * Format a news article for specific platforms.
 * @param {object} article - News article object
 * @returns {object} Formatted posts for each platform
 */
function formatForPlatforms(article) {
    const title = cleanText(article.title);
    const description = cleanText(article.description);
    const url = article.url;
    const publishedDate = article.publishedAt ? format(parseISO(article.publishedAt), 'MMM d, yyyy') : '';
    const category = article.category || 'Tech';
    const hashtags = getHashtags(category);

    // --- Facebook & LinkedIn (Longer form) ---
    // Format:
    // 📢 [Title]
    //
    // [Description]
    //
    // 🗓️ Published: [Date]
    // 🔗 Read more: [Link]
    //
    // [Hashtags]
    const longForm = `📢 ${title}\n\n${description}\n\n🗓️ Published: ${publishedDate}\n🔗 Read more: ${url}\n\n${hashtags}`;

    // --- X (Twitter) (Short form, max 280 chars) ---
    // Twitter card will likely show the image/title from the URL, so we focus on the hook.
    // We need to fit: Title + Link + Hashtags
    // Link takes ~23 chars. 
    const availableForText = 280 - 25 - hashtags.length - 5; // buffer
    let tweetText = title;
    if (tweetText.length > availableForText) {
        tweetText = tweetText.substring(0, availableForText - 3) + '...';
    }
    const twitterPost = `${tweetText}\n\n${hashtags}\n${url}`;

    // --- Instagram (Visual + Caption) ---
    // Requires image URL. Text is caption.
    const instagramCaption = `📰 ${title}\n\n${description}\n\nRead more at the link in bio!\n\n${hashtags}`;

    // --- Threads (Medium length) ---
    // Similar to Twitter but allows 500 chars. Can be same as longForm/LinkedIn usually.
    const threadsPost = longForm.substring(0, 500); // safety clip

    return {
        source: article,
        formatted: {
            facebook: longForm,
            linkedin: longForm,
            twitter: twitterPost,
            instagram: {
                caption: instagramCaption,
                imageUrl: article.urlToImage
            },
            threads: threadsPost
        }
    };
}

module.exports = {
    formatForPlatforms
};
