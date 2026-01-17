// backend/server.js
const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(cors({
  origin: '*', // allow all origins
  methods: ['GET', 'POST'], // allow GET and POST
}));
app.use(express.json());

const PORT = 3000;

// Map categories to YouTube API IDs
const categoryMap = {
  gaming: '20',
  music: '10',
  tech: '28',
  entertainment: '24',
  fashion: '26',
  sports: '17',
  news: '25'
};

// Helper to fetch videos by category ID
async function fetchVideosByCategoryId(categoryId) {
  const response = await axios.get('https://www.googleapis.com/youtube/v3/videos', {
    params: {
      part: 'snippet,statistics,contentDetails',
      chart: 'mostPopular',
      regionCode: 'IN',
      videoCategoryId: categoryId,
      maxResults: 10,
      key: process.env.YOUTUBE_API_KEY
    }
  });
  return response.data.items;
}

// Endpoint: /api/trending/:category (supports GET & POST)
app.all('/api/trending/:category', async (req, res) => {
  const category = req.params.category;

  try {
    let results = [];

    if (category === 'all') {
      const promises = Object.values(categoryMap).map(fetchVideosByCategoryId);
      const responses = await Promise.all(promises);
      responses.forEach(r => results.push(...r));
    } else {
      const categoryId = categoryMap[category];
      if (!categoryId) return res.status(400).json({ error: 'Invalid category' });

      results = await fetchVideosByCategoryId(categoryId);
    }

    // Optional: clean unnecessary fields
    results = results.map(video => ({
      id: video.id,
      snippet: video.snippet,
      statistics: video.statistics,
      contentDetails: video.contentDetails
    }));

    res.json(results);
  } catch (err) {
    console.error('YouTube API error:', err.message);
    res.status(500).json({ error: 'Failed to fetch trending videos', details: err.message });
  }
});

app.listen(PORT, () => console.log(`🚀 Backend running at http://localhost:${PORT}`));
