const providerSelect = document.getElementById('provider');
const apiKeyLabel = document.getElementById('api-key-label');
const apiKeyInput = document.getElementById('api-key');
const togglePanelBtn = document.getElementById('toggle-panel-btn');

// Load saved state
chrome.storage.local.get(['apiKey_openai', 'apiKey_gemini', 'provider'], (data) => {
  const provider = data.provider || 'openai';
  providerSelect.value = provider;
  updateProviderUI(provider);
  apiKeyInput.value = data[`apiKey_${provider}`] || '';
});

// Provider change
providerSelect.addEventListener('change', () => {
  const prev = providerSelect.value === 'gemini' ? 'openai' : 'gemini';
  const clean = apiKeyInput.value.replace(/[^\x20-\x7E]/g, '').trim();
  chrome.storage.local.set({
    provider: providerSelect.value,
    [`apiKey_${prev}`]: clean
  });
  chrome.storage.local.get(`apiKey_${providerSelect.value}`, (data) => {
    apiKeyInput.value = data[`apiKey_${providerSelect.value}`] || '';
  });
  updateProviderUI(providerSelect.value);
});

function updateProviderUI(provider) {
  if (provider === 'gemini') {
    apiKeyLabel.textContent = 'Gemini API Key';
    apiKeyInput.placeholder = 'AIza...';
  } else {
    apiKeyLabel.textContent = 'OpenAI API Key';
    apiKeyInput.placeholder = 'sk-...';
  }
}

// Save API key on change
apiKeyInput.addEventListener('input', () => {
  const clean = apiKeyInput.value.replace(/[^\x20-\x7E]/g, '').trim();
  chrome.storage.local.set({ [`apiKey_${providerSelect.value}`]: clean });
});

// Toggle panel on page
togglePanelBtn.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.tabs.sendMessage(tab.id, { type: 'toggle-panel' });
  window.close();
});
