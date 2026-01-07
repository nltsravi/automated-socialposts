const fs = require('fs');
const path = require('path');
const config = require('../config/config');
const { log } = require('./utils');

const HISTORY_FILE = path.resolve(process.cwd(), config.settings.deduplicationFile);

/**
 * Loads the history of posted news URLs.
 * @returns {Array<string>} List of posted URLs.
 */
function loadHistory() {
    try {
        if (fs.existsSync(HISTORY_FILE)) {
            const data = fs.readFileSync(HISTORY_FILE, 'utf8');
            return JSON.parse(data);
        }
    } catch (error) {
        log.error('Error reading history file:', error);
    }
    return [];
}

/**
 * Saves a new URL to the history.
 * @param {string} url - The URL to add.
 */
function saveHistory(url) {
    const history = loadHistory();
    if (!history.includes(url)) {
        history.push(url);
        try {
            // Keep only the last 1000 items to avoid infinite growth
            if (history.length > 1000) {
                history.shift();
            }
            fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2));
        } catch (error) {
            log.error('Error writing to history file:', error);
        }
    }
}

/**
 * Filter out news items that have already been posted.
 * @param {Array} newsItems - List of news objects.
 * @returns {Array} List of new news items.
 */
function filterNewItems(newsItems) {
    const history = loadHistory();
    const postedUrls = new Set(history);
    return newsItems.filter(item => !postedUrls.has(item.url));
}

module.exports = {
    loadHistory,
    saveHistory,
    filterNewItems
};
