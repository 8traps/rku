
// RKU WEBSITE JAVASCRIPT

// Smooth reveal animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.15
});

document.querySelectorAll(
  '.stat-card, .about, .status-card'
).forEach(element => {
  element.classList.add('reveal');
  observer.observe(element);
});

// Discord server configuration
const SERVER_ID = 'YOUR_DISCORD_SERVER_ID';

async function updateDiscord() {
  const statusText = document.getElementById('status-text');
  const onlineCount = document.getElementById('online');

  if (!SERVER_ID || SERVER_ID.includes('YOUR_')) {
    statusText.textContent = 'Discord status not configured';
    return;
  }

  try {
    const response = await fetch(
      `https://discord.com/api/guilds/${SERVER_ID}/widget.json`
    );

    if (!response.ok) throw new Error('Widget unavailable');

    const data = await response.json();

    statusText.textContent = 'Server is online';
    onlineCount.textContent = data.presence_count ?? '—';

  } catch (error) {
    statusText.textContent = 'Status unavailable';
    onlineCount.textContent = '—';
  }
}

updateDiscord();
setInterval(updateDiscord, 60000);

// Footer year
const footer = document.querySelector('footer p');

if (footer) {
  footer.textContent =
    `© ${new Date().getFullYear()} rku. all rights reserved.`;
}
