
const SERVER_ID = '1500615292085342390';
const INVITE_CODE = 'KG44UKJ4pW';

// Reveal sections when they enter the screen
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.stat-card, .content-section, .status-section, .join-section'
).forEach(element => {
  element.classList.add('reveal');
  observer.observe(element);
});

// Discord counters and status
async function updateDiscord() {
  const membersElement = document.getElementById('members');
  const onlineElement = document.getElementById('online');
  const statusElement = document.getElementById('status-text');
  const statusDot = document.querySelector('.status-dot');

  // Online members from the Discord server widget
  try {
    const response = await fetch(
      `https://discord.com/api/guilds/${SERVER_ID}/widget.json`
    );

    if (!response.ok) {
      throw new Error('Widget unavailable');
    }

    const data = await response.json();

    onlineElement.textContent =
      data.presence_count ?? '—';

    statusElement.textContent = 'server is online';
    statusDot.classList.add('online');
    statusDot.classList.remove('offline');

  } catch (error) {
    onlineElement.textContent = '—';
    statusElement.textContent = 'status unavailable';
    statusDot.classList.remove('online');
    statusDot.classList.add('offline');
  }

  // Approximate total members from the Discord invite
  try {
    const response = await fetch(
      `https://discord.com/api/v10/invites/${INVITE_CODE}?with_counts=true`
    );

    if (!response.ok) {
      throw new Error('Invite unavailable');
    }

    const data = await response.json();

    membersElement.textContent =
      data.approximate_member_count ?? '—';

  } catch (error) {
    membersElement.textContent = '—';
  }
}

// Update every minute
updateDiscord();
setInterval(updateDiscord, 60000);

// Automatically update the copyright year
const footer = document.querySelector('footer p');

if (footer) {
  footer.textContent =
    `© ${new Date().getFullYear()} rku. all rights reserved.`;
}
