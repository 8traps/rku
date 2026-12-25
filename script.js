
const SERVER_ID = '1500615292085342390';
const INVITE_CODE = 'KG44UKJ4pW';

async function updateDiscord() {
  const members = document.getElementById('members');
  const online = document.getElementById('online');
  const status = document.getElementById('status-text');
  const dot = document.querySelector('.status-dot');

  // Get online members
  try {
    const response = await fetch(
      `https://discord.com/api/guilds/${SERVER_ID}/widget.json`
    );

    if (!response.ok) throw new Error('Widget unavailable');

    const data = await response.json();

    online.textContent = data.presence_count ?? '—';

    if (status) status.textContent = 'server is online';
    if (dot) {
      dot.classList.add('online');
      dot.classList.remove('offline');
    }
  } catch (error) {
    online.textContent = '—';

    if (status) status.textContent = 'status unavailable';
    if (dot) {
      dot.classList.remove('online');
      dot.classList.add('offline');
    }

    console.error('Online counter error:', error);
  }

  // Get approximate total members
  try {
    const response = await fetch(
      `https://discord.com/api/v10/invites/${INVITE_CODE}?with_counts=true`
    );

    if (!response.ok) throw new Error('Invite count unavailable');

    const data = await response.json();

    members.textContent =
      data.approximate_member_count ?? '—';

  } catch (error) {
    members.textContent = '—';
    console.error('Member counter error:', error);
  }
}

updateDiscord();
setInterval(updateDiscord, 60000);

// Reveal animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.server-card, .status-card'
).forEach(element => {
  element.classList.add('reveal');
  observer.observe(element);
});

// Copyright year
const footer = document.querySelector('footer p');

if (footer) {
  footer.textContent =
    `© ${new Date().getFullYear()} rku. all rights reserved.`;
}
