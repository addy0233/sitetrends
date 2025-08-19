let adStep = 1;

function showAds() {
  document.getElementById('trendContainer').classList.add('hidden');
  document.getElementById('adContainer').classList.remove('hidden');
  document.getElementById('adStep').textContent = adStep;
  document.getElementById('adVideo').src = 'ad1.mp4';
  document.getElementById('adVideo').load();
  adStep = 1;
}

function nextAd() {
  if (adStep === 1) {
    adStep++;
    document.getElementById('adStep').textContent = adStep;
    document.getElementById('adVideo').src = 'ad2.mp4';
    document.getElementById('adVideo').load();
  } else {
    document.getElementById('adContainer').classList.add('hidden');
    fetchRealTrend();
  }
}

function fetchRealTrend() {
  const platform = document.getElementById('platformSelect').value;
  fetch(`/api/trend?platform=${platform}`)
    .then(res => res.json())
    .then(data => {
      const videoDiv = document.getElementById('trendVideo');
      const videoId = new URL(data.video_url).searchParams.get('v');
      videoDiv.innerHTML = platform.includes('youtube')
        ? `<iframe width="100%" height="315" src="https://www.youtube.com/embed/${videoId}" frameborder="0" allowfullscreen></iframe>`
        : `<a href="${data.video_url}" target="_blank">Смотреть тренд</a>`;
      document.getElementById('trendContainer').classList.remove('hidden');
    });
}