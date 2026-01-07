# Automated Social Posts Action

A Node.js GitHub Action that automatically fetches the latest tech news and publishes formatted posts to Facebook, Instagram, LinkedIn, X (Twitter), and Threads.

## Features

- Fetches news from NewsAPI based on categories (AI, Quantum, IT, DevOps).
- Deduplicates articles to avoid reposting.
- Formats posts specifically for each platform (text length, hashtags, images).
- Posts to multiple social media platforms via their APIs.
- Runs on a schedule or manually via GitHub Actions.

## Setup

1. **Clone the repository.**
2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure Secrets:**
   Go to your GitHub Repository -> Settings -> Secrets and Variables -> Actions -> New Repository Secret.
   Add the following secrets:

   | Secret Name | Description |
   |-------------|-------------|
   | `NEWS_API_KEY` | API Key from [NewsAPI.org](https://newsapi.org/) |
   | `FACEBOOK_PAGE_TOKEN` | Page Access Token for Facebook Graph API |
   | `FACEBOOK_PAGE_ID` | Facebook Page ID |
   | `INSTAGRAM_USER_ID` | Instagram Business Account ID |
   | `INSTAGRAM_ACCESS_TOKEN` | Access Token for Instagram Graph API |
   | `LINKEDIN_ACCESS_TOKEN` | LinkedIn OAuth 2.0 Access Token |
   | `LINKEDIN_ORG_ID` | LinkedIn Organization ID (numeric) |
   | `TWITTER_API_KEY` | X (Twitter) App Key (Consumer Key) |
   | `TWITTER_API_SECRET` | X (Twitter) App Secret |
   | `TWITTER_ACCESS_TOKEN` | X (Twitter) Access Token |
   | `TWITTER_ACCESS_SECRET` | X (Twitter) Access Secret |
   | `THREADS_USER_ID` | Threads User ID |
   | `THREADS_ACCESS_TOKEN` | Threads Access Token |

4. **Customize Configuration:**
   Edit `config/config.js` if you want to change search keywords or categories.

## Usage

### Local Development / Dry Run

Create a `.env` file with the secrets above (or a subset) to run locally.
To run without posting (dry run):

```bash
export DRY_RUN=true
node index.js
```

### GitHub Action

The Action is configured in `.github/workflows/main.yml` to run:

- Daily at 9:00 AM and 5:00 PM UTC.
- Manually via the "Run workflow" button in the Actions tab.

## File Structure

- `src/newsService.js`: Fetches news from NewsAPI.
- `src/formatter.js`: Formats text for different platforms.
- `src/poster.js`: Orchestrates posting to all platforms.
- `src/platforms/`: Individual platform API handlers.
- `src/stateManager.js`: Manages `posted_news.json` to prevent duplicates.
- `config/config.js`: Configuration mapping.
