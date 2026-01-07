require('dotenv').config();

module.exports = {
  newsApi: {
    key: process.env.NEWS_API_KEY,
    categories: ['Artificial Intelligence', 'Quantum Computing', 'Information Technology', 'DevOps'],
    keywords: {
      'Artificial Intelligence': 'AI OR "Artificial Intelligence"',
      'Quantum Computing': '"Quantum Computing"',
      'Information Technology': 'IT news OR "Information Technology"',
      'DevOps': 'DevOps'
    }
  },
  social: {
    facebook: {
      pageToken: process.env.FACEBOOK_PAGE_TOKEN,
      pageId: process.env.FACEBOOK_PAGE_ID // Often needed for graph API calls
    },
    instagram: {
      userId: process.env.INSTAGRAM_USER_ID,
      accessToken: process.env.INSTAGRAM_ACCESS_TOKEN
    },
    linkedin: {
      accessToken: process.env.LINKEDIN_ACCESS_TOKEN,
      orgId: process.env.LINKEDIN_ORG_ID
    },
    twitter: {
      appKey: process.env.TWITTER_API_KEY,
      appSecret: process.env.TWITTER_API_SECRET,
      accessToken: process.env.TWITTER_ACCESS_TOKEN,
      accessSecret: process.env.TWITTER_ACCESS_SECRET,
    },
    threads: {
      userId: process.env.THREADS_USER_ID,
      accessToken: process.env.THREADS_ACCESS_TOKEN
    }
  },
  settings: {
    deduplicationFile: 'posted_news.json', // Will be stored in root or data dir
    dryRun: process.env.DRY_RUN === 'true'
  }
};
