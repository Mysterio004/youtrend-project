const trendsGrid = document.getElementById('trendsGrid');

async function loadTrends() {
    trendsGrid.innerHTML = '<p>Loading trending videos...</p>';

    try {
        const res = await fetch('http://localhost:3000/api/trending');
        const videos = await res.json();

        trendsGrid.innerHTML = '';

        videos.forEach(video => {
            const card = document.createElement('div');
            card.className = 'trend-card';
            card.dataset.category = 'all'; // For now, all videos as 'all'

            const views = Number(video.statistics.viewCount).toLocaleString();

            card.innerHTML = `
                <img src="${video.snippet.thumbnails.medium.url}" style="width:100%; border-radius:12px; margin-bottom:12px;">
                <div class="trend-score score-high">🔥 ${views} views</div>
                <h3 style="font-size: 18px; font-weight: 600; margin-bottom: 8px; color: #1e293b;">
                    ${video.snippet.title}
                </h3>
                <p style="color: #64748b; font-size: 14px; margin-bottom: 16px;">
                    Channel: ${video.snippet.channelTitle}
                </p>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 12px; color: #059669; font-weight: 600;">Trending Now</span>
                    <a href="https://www.youtube.com/watch?v=${video.id}" target="_blank" class="btn" style="padding: 6px 12px; font-size: 12px;">Watch</a>
                </div>
            `;
            trendsGrid.appendChild(card);
        });
    } catch (err) {
        trendsGrid.innerHTML = `<p style="color:red;">Failed to load trending videos</p>`;
        console.error(err);
    }
}

// Load trending videos after login
function login(event) {
    event.preventDefault();
    document.getElementById('auth-section').classList.add('hidden');
    document.getElementById('main-section').classList.remove('hidden');
    document.getElementById('nav-links').classList.remove('hidden');
    loadTrends(); // Load trends dynamically
}
