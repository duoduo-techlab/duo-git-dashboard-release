// Keep the stable download link usable even when the public API is unavailable.
async function showRelease() {
  const download = document.getElementById('download');
  const filename = download.pathname.split('/').pop();
  const response = await fetch('https://api.github.com/repos/duoduo-techlab/duo-git-dashboard-release/releases/latest');
  if (!response.ok) return;

  const { tag_name, assets } = await response.json();
  const installer = assets.find(asset => asset.name === filename);
  if (!installer || !/^v\d+\.\d+\.\d+$/.test(tag_name)) return;

  const size = (installer.size / 1024 / 1024).toFixed(1);
  document.getElementById('release').textContent = `${tag_name} · ${size} MB`;
}

showRelease().catch(() => {
  // The static label and direct link are sufficient offline or under rate limits.
});
