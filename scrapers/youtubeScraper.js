const axios = require('axios');
require('dotenv').config();

class YouTubeScraper {
  constructor() {
    this.apiKey = process.env.YOUTUBE_API_KEY;
  }

  async searchVideos(keyword, max = 5) {
    try {
      const url = 'https://www.googleapis.com/youtube/v3/search';
      const res = await axios.get(url, {
        params: {
          key: this.apiKey,
          q: keyword,
          part: 'snippet',
          type: 'video',
          maxResults: max,
          regionCode: 'KR'
        }
      });

      const videos = res.data.items.map(item => ({
        title: item.snippet.title,
        url: 'https://youtube.com/watch?v=' + item.id.videoId
      }));

      console.log('✅ ' + videos.length + '개 발견\n');
      videos.forEach((v, i) => {
        console.log((i+1) + '. ' + v.title);
        console.log('   ' + v.url + '\n');
      });

      return videos;
    } catch (err) {
      console.error('❌ 오류:', err.message);
      return [];
    }
  }
}

if (require.main === module) {
  const s = new YouTubeScraper();
  s.searchVideos('순교성지', 5);
}

module.exports = YouTubeScraper;