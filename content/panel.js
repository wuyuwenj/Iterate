(() => {
  if (document.getElementById('__ai-redesign-host')) return;

  // Load Google Fonts into the main document
  if (!document.getElementById('__ai-redesign-fonts')) {
    const fontLink = document.createElement('link');
    fontLink.id = '__ai-redesign-fonts';
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=DM+Sans:wght@400;500;600;700&display=swap';
    document.head.appendChild(fontLink);
  }

  const host = document.createElement('div');
  host.id = '__ai-redesign-host';
  host.style.cssText = 'position:fixed; top:20px; right:20px; z-index:2147483647;';
  document.body.appendChild(host);

  const shadow = host.attachShadow({ mode: 'closed' });

  const style = document.createElement('style');
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=DM+Sans:wght@400;500;600;700&display=swap');

    :host { font-family: 'DM Sans', sans-serif; }
    * { box-sizing: border-box; margin: 0; padding: 0; }

    .panel {
      width: 340px;
      font-family: 'DM Sans', -apple-system, sans-serif;
      font-size: 13px;
      color: #e2e8f0;
      background: rgba(15, 15, 25, 0.88);
      backdrop-filter: blur(24px) saturate(1.4);
      -webkit-backdrop-filter: blur(24px) saturate(1.4);
      border-radius: 16px;
      border: 1px solid rgba(255,255,255,0.06);
      box-shadow:
        0 24px 80px rgba(0,0,0,0.5),
        0 0 0 1px rgba(255,255,255,0.03),
        inset 0 1px 0 rgba(255,255,255,0.04);
      overflow: visible;
      user-select: none;
      animation: panelIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) both;
    }

    @keyframes panelIn {
      from {
        opacity: 0;
        transform: translateY(-12px) scale(0.96);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    /* ---- Header ---- */
    .header {
      display: flex;
      align-items: center;
      padding: 12px 16px;
      cursor: grab;
      gap: 10px;
      border-bottom: 1px solid rgba(255,255,255,0.05);
      background: rgba(255,255,255,0.02);
      border-radius: 16px 16px 0 0;
    }
    .header:active { cursor: grabbing; }

    .header-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: linear-gradient(135deg, #818cf8, #6366f1);
      box-shadow: 0 0 8px rgba(99,102,241,0.5);
      animation: dotPulse 3s ease-in-out infinite;
    }
    @keyframes dotPulse {
      0%, 100% { box-shadow: 0 0 8px rgba(99,102,241,0.4); }
      50% { box-shadow: 0 0 14px rgba(99,102,241,0.7); }
    }

    .header-title {
      font-size: 13px;
      font-weight: 700;
      flex: 1;
      letter-spacing: 0.4px;
      color: #f1f5f9;
    }
    .header-btn {
      background: none;
      border: none;
      color: rgba(255,255,255,0.35);
      font-size: 16px;
      cursor: pointer;
      padding: 2px 4px;
      line-height: 1;
      border-radius: 4px;
      transition: all 0.15s;
    }
    .header-btn:hover {
      color: rgba(255,255,255,0.8);
      background: rgba(255,255,255,0.06);
    }

    /* ---- Body ---- */
    .body {
      padding: 14px 16px 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .body.collapsed { display: none; }

    .section { display: flex; flex-direction: column; gap: 5px; }

    label {
      font-size: 10px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: rgba(148, 163, 184, 0.7);
    }

    /* ---- Inputs ---- */
    textarea, select {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid rgba(255,255,255,0.07);
      border-radius: 10px;
      font-size: 13px;
      font-family: 'DM Sans', sans-serif;
      background: rgba(255,255,255,0.04);
      color: #e2e8f0;
      transition: all 0.2s;
      resize: vertical;
    }
    textarea::placeholder { color: rgba(148,163,184,0.4); }
    textarea:focus, select:focus {
      outline: none;
      border-color: rgba(99,102,241,0.5);
      background: rgba(99,102,241,0.06);
      box-shadow: 0 0 0 3px rgba(99,102,241,0.1);
    }
    textarea { min-height: 64px; }
    select {
      cursor: pointer;
      appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 10px center;
      padding-right: 30px;
    }
    select option { background: #1e1b4b; color: #e2e8f0; }

    /* ---- Buttons ---- */
    .btn {
      padding: 9px 16px;
      border: none;
      border-radius: 10px;
      font-size: 12px;
      font-weight: 600;
      font-family: 'DM Sans', sans-serif;
      cursor: pointer;
      transition: all 0.2s;
      letter-spacing: 0.3px;
    }
    .btn:disabled { opacity: 0.3; cursor: not-allowed; }

    .btn-primary {
      background: linear-gradient(135deg, #6366f1, #818cf8);
      color: #fff;
      box-shadow: 0 2px 12px rgba(99,102,241,0.3);
    }
    .btn-primary:hover:not(:disabled) {
      box-shadow: 0 4px 20px rgba(99,102,241,0.45);
      transform: translateY(-1px);
    }
    .btn-primary:active:not(:disabled) { transform: translateY(0); }

    .btn-secondary {
      background: rgba(255,255,255,0.06);
      color: #c7d2fe;
      border: 1px solid rgba(255,255,255,0.08);
    }
    .btn-secondary:hover:not(:disabled) {
      background: rgba(255,255,255,0.1);
      border-color: rgba(255,255,255,0.12);
    }

    .btn-revert {
      padding: 9px 11px;
      border: none;
      border-radius: 10px;
      font-size: 15px;
      cursor: pointer;
      background: rgba(239, 68, 68, 0.1);
      color: #f87171;
      line-height: 1;
      transition: all 0.2s;
      border: 1px solid rgba(239,68,68,0.12);
    }
    .btn-revert:disabled { opacity: 0.2; cursor: not-allowed; }
    .btn-revert:hover:not(:disabled) {
      background: rgba(239, 68, 68, 0.18);
      border-color: rgba(239,68,68,0.25);
    }

    /* ---- Pick Button ---- */
    .btn-pick {
      position: relative;
      background: rgba(99,102,241,0.06);
      color: #a5b4fc;
      border: 1px dashed rgba(99,102,241,0.25);
      padding: 14px;
      border-radius: 12px;
      font-weight: 600;
      font-size: 13px;
      font-family: 'DM Sans', sans-serif;
      cursor: pointer;
      transition: all 0.25s;
      text-align: center;
      letter-spacing: 0.2px;
    }
    .btn-pick:hover {
      background: rgba(99,102,241,0.12);
      border-color: rgba(99,102,241,0.4);
      color: #c7d2fe;
      box-shadow: 0 0 20px rgba(99,102,241,0.08);
    }
    .btn-pick.picking {
      border-style: solid;
      border-color: rgba(99,102,241,0.5);
      animation: pickPulse 1.5s ease-in-out infinite;
    }
    @keyframes pickPulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(99,102,241,0.15); }
      50% { box-shadow: 0 0 0 6px rgba(99,102,241,0); }
    }

    /* ---- Selection Card ---- */
    .selection-card {
      padding: 10px 12px;
      background: rgba(99,102,241,0.08);
      border: 1px solid rgba(99,102,241,0.15);
      border-radius: 10px;
      animation: cardIn 0.25s ease both;
    }
    @keyframes cardIn {
      from { opacity: 0; transform: translateY(-4px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .selection-header {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 6px;
    }
    .selection-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #818cf8;
      box-shadow: 0 0 6px rgba(129,140,248,0.6);
    }
    .selection-label {
      font-size: 9px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1.2px;
      color: #818cf8;
      flex: 1;
    }
    .repick-btn {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 5px;
      color: #a5b4fc;
      font-size: 13px;
      cursor: pointer;
      padding: 1px 6px;
      line-height: 1.2;
      transition: all 0.15s;
    }
    .repick-btn:hover {
      background: rgba(255,255,255,0.1);
      color: #c7d2fe;
    }
    .selection-details {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .sel-selector {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      font-weight: 600;
      color: #c7d2fe;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      flex: 1;
    }
    .sel-dims {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      color: rgba(129,140,248,0.6);
      white-space: nowrap;
    }

    /* ---- Actions Row ---- */
    .actions {
      display: flex;
      gap: 6px;
      align-items: stretch;
    }

    /* ---- Export Split ---- */
    .export-split {
      position: relative;
      display: flex;
    }
    .export-split .btn-export {
      border-radius: 10px 0 0 10px;
      border-right: 1px solid rgba(255,255,255,0.04);
    }
    .export-toggle {
      border-radius: 0 10px 10px 0 !important;
      padding: 9px 6px !important;
      min-width: 26px;
      font-size: 10px;
    }

    .export-menu {
      position: absolute;
      bottom: calc(100% + 8px);
      right: 0;
      width: 240px;
      background: rgba(20, 18, 40, 0.95);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 12px;
      box-shadow: 0 16px 48px rgba(0,0,0,0.5);
      overflow: hidden;
      z-index: 10;
      animation: menuIn 0.18s ease both;
    }
    @keyframes menuIn {
      from { opacity: 0; transform: translateY(4px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .export-option {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      width: 100%;
      padding: 11px 14px;
      border: none;
      background: none;
      cursor: pointer;
      text-align: left;
      font-family: 'DM Sans', sans-serif;
      transition: background 0.12s;
      color: #e2e8f0;
    }
    .export-option:hover { background: rgba(255,255,255,0.06); }
    .export-option + .export-option { border-top: 1px solid rgba(255,255,255,0.04); }
    .export-option-icon {
      font-size: 13px;
      color: #818cf8;
      width: 18px;
      text-align: center;
      margin-top: 1px;
    }
    .export-option-title {
      display: block;
      font-size: 12px;
      font-weight: 600;
      color: #e2e8f0;
    }
    .export-option-desc {
      display: block;
      font-size: 10px;
      color: rgba(148,163,184,0.5);
      line-height: 1.35;
      margin-top: 2px;
    }

    /* ---- Messages ---- */
    .msg {
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 12px;
      line-height: 1.35;
      animation: msgIn 0.2s ease both;
    }
    @keyframes msgIn {
      from { opacity: 0; transform: translateY(-4px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .msg-error {
      background: rgba(239,68,68,0.1);
      border: 1px solid rgba(239,68,68,0.15);
      color: #fca5a5;
    }
    .msg-success {
      background: rgba(34,197,94,0.08);
      border: 1px solid rgba(34,197,94,0.12);
      color: #86efac;
    }
    .msg[hidden] { display: none; }

    /* ---- Scrollbar ---- */
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
  `;

  const html = `
    <div class="panel">
      <div class="header" id="drag-handle">
        <div class="header-dot"></div>
        <span class="header-title">AI Redesigner</span>
        <button class="header-btn" id="collapse-btn" title="Collapse">&#8722;</button>
        <button class="header-btn" id="close-btn" title="Close">&times;</button>
      </div>
      <div class="body" id="panel-body">
        <button class="btn-pick" id="pick-btn">Pick an Element</button>

        <div id="selection-card" class="selection-card" style="display:none">
          <div class="selection-header">
            <div class="selection-dot"></div>
            <span class="selection-label">Selected</span>
            <button class="repick-btn" id="repick-btn" title="Pick different">&#8635;</button>
          </div>
          <div class="selection-details">
            <span class="sel-selector" id="sel-selector"></span>
            <span class="sel-dims" id="sel-dims"></span>
          </div>
        </div>

        <div class="section">
          <label>Prompt</label>
          <textarea id="prompt" rows="3" placeholder="Describe the redesign you want..."></textarea>
        </div>

        <div class="section">
          <label>Format</label>
          <select id="format">
            <option value="html-css">HTML / CSS</option>
            <option value="react">React</option>
            <option value="tailwind">Tailwind</option>
          </select>
        </div>

        <div class="actions">
          <button class="btn btn-primary" id="redesign-btn" disabled>Redesign</button>
          <button class="btn-revert" id="revert-btn" disabled title="Revert to original">&#8634;</button>
          <div class="export-split">
            <button class="btn btn-secondary btn-export" id="export-btn" disabled>Export</button>
            <button class="btn btn-secondary export-toggle" id="export-toggle" disabled>&#9662;</button>
            <div class="export-menu" id="export-menu" style="display:none">
              <button class="export-option" id="export-code">
                <span class="export-option-icon">&#60;/&#62;</span>
                <span>
                  <span class="export-option-title">Copy Code</span>
                  <span class="export-option-desc">Raw redesigned code</span>
                </span>
              </button>
              <button class="export-option" id="export-agent">
                <span class="export-option-icon">&#9881;</span>
                <span>
                  <span class="export-option-title">Copy for AI Agent</span>
                  <span class="export-option-desc">Includes location, original code & instructions</span>
                </span>
              </button>
            </div>
          </div>
        </div>

        <div class="msg msg-error" id="error" hidden></div>
        <div class="msg msg-success" id="success" hidden></div>
      </div>
    </div>
  `;

  shadow.appendChild(style);
  const wrapper = document.createElement('div');
  wrapper.innerHTML = html;
  shadow.appendChild(wrapper);

  // --- DOM refs ---
  const $ = (id) => shadow.getElementById(id);
  const panelBody = $('panel-body');
  const collapseBtn = $('collapse-btn');
  const closeBtn = $('close-btn');
  const pickBtn = $('pick-btn');
  const selectionCard = $('selection-card');
  const selSelector = $('sel-selector');
  const selDims = $('sel-dims');
  const repickBtn = $('repick-btn');
  const promptInput = $('prompt');
  const formatSelect = $('format');
  const redesignBtn = $('redesign-btn');
  const revertBtn = $('revert-btn');
  const exportBtn = $('export-btn');
  const exportToggle = $('export-toggle');
  const exportMenu = $('export-menu');
  const exportCodeBtn = $('export-code');
  const exportAgentBtn = $('export-agent');
  const errorEl = $('error');
  const successEl = $('success');
  const dragHandle = $('drag-handle');

  let lastRedesignCode = '';
  let originalHTML = '';
  let selectorText = '';
  let domPathText = '';
  let selectedElement = null;

  // --- Drag ---
  let isDragging = false, dragX = 0, dragY = 0;
  dragHandle.addEventListener('mousedown', (e) => {
    if (e.target.closest('.header-btn')) return;
    isDragging = true;
    dragX = e.clientX - host.offsetLeft;
    dragY = e.clientY - host.offsetTop;
    e.preventDefault();
  });
  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    host.style.left = (e.clientX - dragX) + 'px';
    host.style.top = (e.clientY - dragY) + 'px';
    host.style.right = 'auto';
  });
  document.addEventListener('mouseup', () => { isDragging = false; });

  // --- Collapse / Close ---
  collapseBtn.addEventListener('click', () => {
    const collapsed = panelBody.classList.toggle('collapsed');
    collapseBtn.innerHTML = collapsed ? '&#43;' : '&#8722;';
  });
  closeBtn.addEventListener('click', () => { host.style.display = 'none'; });

  // --- Pick Element ---
  function startPicker() {
    document.dispatchEvent(new CustomEvent('__ai-redesign-activate-picker'));
    pickBtn.textContent = 'Picking... click an element';
    pickBtn.classList.add('picking');
  }

  pickBtn.addEventListener('click', startPicker);
  repickBtn.addEventListener('click', startPicker);

  // Listen for selection from picker
  document.addEventListener('__ai-redesign-element-selected', (e) => {
    const { element, selector, dimensions, domPath, html: elHTML } = e.detail;
    selectedElement = element;
    originalHTML = elHTML;
    selectorText = selector;
    domPathText = domPath;

    selSelector.textContent = selector;
    selDims.textContent = dimensions;
    selectionCard.style.display = '';
    pickBtn.textContent = 'Pick an Element';
    pickBtn.classList.remove('picking');

    redesignBtn.disabled = false;
    promptInput.focus();
    hideMessages();
  });

  // --- Redesign ---
  redesignBtn.addEventListener('click', async () => {
    const prompt = promptInput.value.trim();
    if (!prompt) { showError('Please enter a redesign prompt.'); return; }

    hideMessages();
    redesignBtn.disabled = true;
    redesignBtn.textContent = 'Redesigning...';

    const settings = await chrome.storage.local.get(['apiKey_openai', 'apiKey_gemini', 'provider']);
    const provider = settings.provider || 'openai';
    const apiKey = settings[`apiKey_${provider}`];

    if (!apiKey) {
      showError(`No ${provider} API key set. Open the extension popup to add your key.`);
      redesignBtn.disabled = false;
      redesignBtn.textContent = 'Redesign';
      return;
    }

    let response;
    try {
      console.log('[AI Redesigner] sending redesign message to background...');
      console.log('[AI Redesigner] chrome.runtime available:', !!chrome?.runtime?.sendMessage);
      response = await chrome.runtime.sendMessage({
        type: 'redesign',
        html: originalHTML,
        styles: '',
        prompt: prompt,
        format: formatSelect.value,
        provider: provider
      });
      console.log('[AI Redesigner] got response from background:', response);
    } catch (err) {
      console.error('[AI Redesigner] sendMessage failed:', err);
      showError('Request failed: ' + err.message);
      redesignBtn.disabled = false;
      redesignBtn.textContent = 'Redesign';
      return;
    }

    redesignBtn.disabled = false;
    redesignBtn.textContent = 'Redesign';

    if (response.error) { showError(response.error); return; }

    console.log('[AI Redesigner] response:', JSON.stringify(response).substring(0, 500));
    console.log('[AI Redesigner] response.code type:', typeof response.code, 'length:', response.code?.length);

    lastRedesignCode = response.code;
    exportBtn.disabled = false;
    exportToggle.disabled = false;
    revertBtn.disabled = false;

    const format = formatSelect.value;
    if (format === 'react') {
      showSuccess('React code generated! Click Export to copy.');
    } else {
      injectHTML(response.code);
      showSuccess('Redesign applied! Click Export to copy.');
    }
  });

  // --- Revert ---
  revertBtn.addEventListener('click', () => {
    if (!originalHTML) { showError('No original to revert to.'); return; }
    injectHTML(originalHTML);
    lastRedesignCode = '';
    revertBtn.disabled = true;
    exportBtn.disabled = true;
    exportToggle.disabled = true;
    showSuccess('Reverted to original.');
  });

  function injectHTML(html) {
    console.log('[AI Redesigner] injectHTML called');
    console.log('[AI Redesigner] selectedElement:', selectedElement);
    console.log('[AI Redesigner] isConnected:', selectedElement?.isConnected);
    console.log('[AI Redesigner] html preview:', html?.substring(0, 200));

    if (!selectedElement || !selectedElement.isConnected) {
      showError('Selected element is no longer on the page. Pick again.');
      console.warn('[AI Redesigner] Element missing or disconnected');
      return;
    }
    try {
      const wrapper = document.createElement('div');
      wrapper.innerHTML = html.trim();
      console.log('[AI Redesigner] parsed children:', wrapper.children.length, 'styles:', wrapper.querySelectorAll('style').length);

      // Extract <style> blocks and inject them into <head>
      const styles = wrapper.querySelectorAll('style');
      styles.forEach(s => {
        const styleEl = document.createElement('style');
        styleEl.textContent = s.textContent;
        styleEl.setAttribute('data-ai-redesign', 'true');
        document.head.appendChild(styleEl);
        s.remove();
      });

      // Now find the actual element to inject
      let newEl;
      if (wrapper.children.length === 1) {
        newEl = wrapper.firstElementChild;
      } else if (wrapper.children.length > 1) {
        // Multiple non-style elements — wrap in a fragment-like span
        const frag = document.createElement('span');
        frag.style.display = 'contents';
        while (wrapper.firstChild) frag.appendChild(wrapper.firstChild);
        newEl = frag;
      } else if (wrapper.childNodes.length > 0) {
        // Text-only content
        selectedElement.innerHTML = wrapper.innerHTML;
        return;
      } else {
        return;
      }

      console.log('[AI Redesigner] replacing element with:', newEl);
      console.log('[AI Redesigner] newEl outerHTML:', newEl.outerHTML?.substring(0, 200));
      selectedElement.replaceWith(newEl);
      selectedElement = newEl;
      console.log('[AI Redesigner] injection complete');
    } catch (err) {
      console.error('[AI Redesigner] Inject error:', err);
      showError('Failed to inject: ' + err.message);
    }
  }

  // --- Export ---
  exportBtn.addEventListener('click', () => doExportCode());
  exportToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    exportMenu.style.display = exportMenu.style.display === 'none' ? '' : 'none';
  });
  exportCodeBtn.addEventListener('click', () => { exportMenu.style.display = 'none'; doExportCode(); });
  exportAgentBtn.addEventListener('click', () => { exportMenu.style.display = 'none'; doExportAgent(); });

  shadow.addEventListener('click', () => { exportMenu.style.display = 'none'; });
  exportMenu.addEventListener('click', (e) => e.stopPropagation());

  async function doExportCode() {
    if (!lastRedesignCode) { showError('Nothing to export yet.'); return; }
    await copyToClipboard(lastRedesignCode);
    showSuccess('Code copied to clipboard!');
  }

  async function doExportAgent() {
    if (!lastRedesignCode) { showError('Nothing to export yet.'); return; }
    const format = formatSelect.value;
    const formatLabel = { 'html-css': 'HTML/CSS', 'react': 'React', 'tailwind': 'Tailwind' }[format] || format;
    const text = `## Element Redesign

**Target element:** \`${selectorText}\`
**DOM path:** \`${domPathText}\`
**Export format:** ${formatLabel}

### Original HTML
\`\`\`html
${originalHTML}
\`\`\`

### Redesigned Code
\`\`\`${format === 'react' ? 'jsx' : 'html'}
${lastRedesignCode}
\`\`\`

### Instructions
Find the element matching the DOM path above in the codebase. Replace its markup and styling with the redesigned code. The original HTML is provided so you can locate the exact element to change.`;

    await copyToClipboard(text);
    showSuccess('AI-agent prompt copied to clipboard!');
  }

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;left:-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
  }

  // --- Messages ---
  function showError(msg) { errorEl.textContent = msg; errorEl.hidden = false; successEl.hidden = true; }
  function showSuccess(msg) { successEl.textContent = msg; successEl.hidden = false; errorEl.hidden = true; }
  function hideMessages() { errorEl.hidden = true; successEl.hidden = true; }

  // --- Toggle panel from popup ---
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.type === 'toggle-panel') {
      host.style.display = host.style.display === 'none' ? '' : 'none';
    }
  });
})();
