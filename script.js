
const SERVER_ID = '1500615292085342390';
const INVITE_CODE = 'KG44UKJ4pW';

async function updateDiscord() {
  const membersElement = document.getElementById('members');
  const onlineElement = document.getElementById('online');
  const statusElement = document.getElementById('status-text');

  // Get online count from the Discord server widget
  try {
    const widgetResponse = await fetch(
      `https://discord.com/api/guilds/${SERVER_ID}/widget.json`
    );

    if (!widgetResponse.ok) throw new Error('Widget unavailable');

    const widgetData = await widgetResponse.json();
    onlineElement.textContent = widgetData.presence_count ?? '—';
    statusElement.textContent = 'Server is online';
  } catch (error) {
    onlineElement.textContent = '—';
    statusElement.textContent = 'Status unavailable';
  }

  // Get approximate total member count from the invite
  try {
    const inviteResponse = await fetch(
      `https://discord.com/api/v10/invites/${INVITE_CODE}?with_counts=true`
    );

    if (!inviteResponse.ok) throw new Error('Invite unavailable');

    const inviteData = await inviteResponse.json();
    membersElement.textContent =
      inviteData.approximate_member_count ?? '—';
  } catch (error) {
    membersElement.textContent = '—';
  }
}

updateDiscord();
setInterval(updateDiscord, 60000);

// Update the footer year automatically
const footer = document.querySelector('footer p');
if (footer) {
  footer.textContent =
    `© ${new Date().getFullYear()} rku. all rights reserved.`;
}
