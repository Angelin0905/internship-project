const linkList = document.getElementById('linkList');
const linkForm = document.getElementById('linkForm');
const linkTitleInput = document.getElementById('linkTitle');
const linkUrlInput = document.getElementById('linkUrl');
const statusMessage = document.getElementById('statusMessage');
const refreshButton = document.getElementById('refreshButton');

const apiBase = '/api';

function setStatus(message, type = 'success') {
  statusMessage.textContent = message;
  statusMessage.className = `status-message ${type}`;
}

function clearStatus() {
  statusMessage.textContent = '';
  statusMessage.className = 'status-message';
}

function renderLinks(links) {
  if (!links.length) {
    linkList.innerHTML = '<div class="empty-state">No links yet. Save a link to see it here.</div>';
    return;
  }

  linkList.innerHTML = links
    .map(
      (link) =>
        `<div class="task-card">
          <span><a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.title}</a></span>
          <small>${link.url}</small>
        </div>`
    )
    .join('');
}

async function fetchLinks() {
  clearStatus();

  try {
    const response = await fetch(`${apiBase}/links`);
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Unable to load links.');
    }

    renderLinks(payload.links);
    setStatus(`Loaded ${payload.links.length} link(s).`, 'success');
  } catch (error) {
    renderLinks([]);
    setStatus(error.message || 'Network error while loading links.', 'error');
  }
}

async function addLink(title, url) {
  try {
    const response = await fetch(`${apiBase}/links`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, url })
    });

    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Unable to add link.');
    }

    setStatus(`Link saved: ${payload.link.title}`, 'success');
    linkTitleInput.value = '';
    linkUrlInput.value = '';
    await fetchLinks();
  } catch (error) {
    setStatus(error.message || 'Network error while saving link.', 'error');
  }
}

linkForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const title = linkTitleInput.value.trim();
  const url = linkUrlInput.value.trim();

  if (!title || !url) {
    setStatus('Please enter a title and URL before saving.', 'error');
    return;
  }

  setStatus('Saving link...', 'success');
  await addLink(title, url);
});

refreshButton.addEventListener('click', fetchLinks);

fetchLinks();
