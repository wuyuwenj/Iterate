(() => {
  let isActive = false;
  let overlay = null;
  let tooltip = null;
  let selectionHighlight = null;
  let selectionBadge = null;
  let selectedElement = null;
  let selectedHTML = '';
  let selectedStyles = '';

  function createOverlay() {
    overlay = document.createElement('div');
    overlay.id = '__ai-redesign-overlay';
    overlay.style.cssText = `
      position: fixed;
      pointer-events: none;
      border: 2px solid #6366f1;
      background: rgba(99, 102, 241, 0.08);
      z-index: 2147483647;
      transition: top 0.04s ease, left 0.04s ease, width 0.04s ease, height 0.04s ease;
      display: none;
      box-shadow: 0 0 0 1px rgba(99, 102, 241, 0.3);
    `;
    document.body.appendChild(overlay);

    tooltip = document.createElement('div');
    tooltip.id = '__ai-redesign-tooltip';
    tooltip.style.cssText = `
      position: fixed;
      pointer-events: none;
      z-index: 2147483647;
      display: none;
      font-family: -apple-system, BlinkMacSystemFont, 'SF Mono', 'Fira Code', monospace;
      font-size: 11px;
      line-height: 1.4;
      padding: 6px 10px;
      border-radius: 6px;
      background: #1e1b4b;
      color: #e0e7ff;
      box-shadow: 0 4px 16px rgba(0,0,0,0.25), 0 0 0 1px rgba(99,102,241,0.2);
      white-space: nowrap;
      max-width: 360px;
      overflow: hidden;
      text-overflow: ellipsis;
    `;
    document.body.appendChild(tooltip);
  }

  function createSelectionHighlight() {
    selectionHighlight = document.createElement('div');
    selectionHighlight.id = '__ai-redesign-selection';
    selectionHighlight.style.cssText = `
      position: fixed;
      pointer-events: none;
      border: 2px dashed #6366f1;
      background: rgba(99, 102, 241, 0.05);
      z-index: 2147483646;
      display: none;
      border-radius: 3px;
    `;
    document.body.appendChild(selectionHighlight);

    selectionBadge = document.createElement('div');
    selectionBadge.id = '__ai-redesign-badge';
    selectionBadge.style.cssText = `
      position: fixed;
      pointer-events: none;
      z-index: 2147483646;
      display: none;
      font-family: -apple-system, BlinkMacSystemFont, 'SF Mono', monospace;
      font-size: 10px;
      padding: 3px 8px;
      border-radius: 0 0 6px 6px;
      background: #6366f1;
      color: #fff;
      font-weight: 600;
      letter-spacing: 0.3px;
    `;
    document.body.appendChild(selectionBadge);
  }

  function showSelectionHighlight(el) {
    if (!selectionHighlight) createSelectionHighlight();
    const rect = el.getBoundingClientRect();
    selectionHighlight.style.top = rect.top + 'px';
    selectionHighlight.style.left = rect.left + 'px';
    selectionHighlight.style.width = rect.width + 'px';
    selectionHighlight.style.height = rect.height + 'px';
    selectionHighlight.style.display = 'block';

    selectionBadge.textContent = 'SELECTED';
    selectionBadge.style.top = rect.top + 'px';
    selectionBadge.style.left = rect.left + 'px';
    selectionBadge.style.display = 'block';

    // Update position on scroll/resize
    clearInterval(selectionHighlight._interval);
    selectionHighlight._interval = setInterval(() => {
      if (!selectedElement || !selectedElement.isConnected) {
        hideSelectionHighlight();
        return;
      }
      const r = selectedElement.getBoundingClientRect();
      selectionHighlight.style.top = r.top + 'px';
      selectionHighlight.style.left = r.left + 'px';
      selectionHighlight.style.width = r.width + 'px';
      selectionHighlight.style.height = r.height + 'px';
      selectionBadge.style.top = r.top + 'px';
      selectionBadge.style.left = r.left + 'px';
    }, 200);
  }

  function hideSelectionHighlight() {
    if (selectionHighlight) {
      selectionHighlight.style.display = 'none';
      clearInterval(selectionHighlight._interval);
    }
    if (selectionBadge) selectionBadge.style.display = 'none';
  }

  function getSelector(el) {
    let selector = el.tagName.toLowerCase();
    if (el.id) selector += '#' + el.id;
    if (el.classList.length) {
      const classes = Array.from(el.classList).slice(0, 3).join('.');
      selector += '.' + classes;
      if (el.classList.length > 3) selector += '...';
    }
    return selector;
  }

  function getDomPath(el) {
    const parts = [];
    let current = el;
    while (current && current !== document.body && current !== document.documentElement) {
      let part = current.tagName.toLowerCase();
      if (current.id) {
        part += '#' + current.id;
        parts.unshift(part);
        break; // ID is unique, no need to go higher
      }
      if (current.classList.length) {
        part += '.' + Array.from(current.classList).slice(0, 2).join('.');
      }
      // Add nth-child if there are siblings with the same tag
      const parent = current.parentElement;
      if (parent) {
        const siblings = Array.from(parent.children).filter(c => c.tagName === current.tagName);
        if (siblings.length > 1) {
          const index = siblings.indexOf(current) + 1;
          part += `:nth-child(${index})`;
        }
      }
      parts.unshift(part);
      current = current.parentElement;
    }
    return parts.join(' > ');
  }

  function positionOverlay(el) {
    const rect = el.getBoundingClientRect();
    overlay.style.top = rect.top + 'px';
    overlay.style.left = rect.left + 'px';
    overlay.style.width = rect.width + 'px';
    overlay.style.height = rect.height + 'px';
    overlay.style.display = 'block';

    // Build tooltip content
    const selector = getSelector(el);
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    tooltip.innerHTML = `<span style="color:#a5b4fc;font-weight:600">${selector}</span> <span style="color:#818cf8;margin-left:6px">${w} x ${h}</span>`;

    // Position tooltip below the element, or above if near bottom
    const tooltipHeight = 30;
    const gap = 6;
    let tooltipTop = rect.bottom + gap;
    if (tooltipTop + tooltipHeight > window.innerHeight) {
      tooltipTop = rect.top - tooltipHeight - gap;
    }
    let tooltipLeft = rect.left;
    if (tooltipLeft < 4) tooltipLeft = 4;

    tooltip.style.top = tooltipTop + 'px';
    tooltip.style.left = tooltipLeft + 'px';
    tooltip.style.display = 'block';
  }

  function isPanel(el) {
    return el.closest && el.closest('#__ai-redesign-host');
  }

  function handleMouseOver(e) {
    if (!isActive || isPanel(e.target)) return;
    positionOverlay(e.target);
  }

  function handleClick(e) {
    if (!isActive || isPanel(e.target)) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();

    selectedElement = e.target;
    selectedHTML = selectedElement.outerHTML;
    selectedStyles = extractComputedStyles(selectedElement);

    deactivatePicker();
    showSelectionHighlight(selectedElement);

    const rect = selectedElement.getBoundingClientRect();
    const detail = {
      element: selectedElement,
      html: selectedHTML,
      styles: selectedStyles,
      selector: getSelector(selectedElement),
      domPath: getDomPath(selectedElement),
      dimensions: Math.round(rect.width) + ' x ' + Math.round(rect.height)
    };

    // Notify panel via custom event
    document.dispatchEvent(new CustomEvent('__ai-redesign-element-selected', { detail }));

    // Also notify background for session storage (may fail if extension was reloaded)
    try { chrome.runtime.sendMessage({ type: 'element-selected', ...detail }); } catch {};
  }

  function activatePicker() {
    isActive = true;
    if (!overlay) createOverlay();
    overlay.style.display = 'none';
    tooltip.style.display = 'none';
    hideSelectionHighlight();
    document.addEventListener('mouseover', handleMouseOver, true);
    document.addEventListener('click', handleClick, true);
    document.body.style.cursor = 'crosshair';
  }

  function deactivatePicker() {
    isActive = false;
    if (overlay) overlay.style.display = 'none';
    if (tooltip) tooltip.style.display = 'none';
    document.removeEventListener('mouseover', handleMouseOver, true);
    document.removeEventListener('click', handleClick, true);
    document.body.style.cursor = '';
  }

  // Listen for panel custom events
  document.addEventListener('__ai-redesign-activate-picker', () => {
    activatePicker();
  });

  document.addEventListener('__ai-redesign-inject', (e) => {
    if (!selectedElement || !e.detail.html) {
      console.warn('[AI Redesigner] No element selected or no HTML to inject');
      return;
    }
    try {
      hideSelectionHighlight();
      const html = e.detail.html.trim();

      // Try parsing as HTML - wrap in a container if needed
      const wrapper = document.createElement('div');
      wrapper.innerHTML = html;

      let newEl;
      if (wrapper.children.length === 1) {
        newEl = wrapper.firstElementChild;
      } else if (wrapper.children.length > 1) {
        // Multiple root elements - keep the wrapper
        newEl = wrapper;
      } else {
        // No elements parsed (text only or CSS) - inject as innerHTML
        selectedElement.innerHTML = html;
        showSelectionHighlight(selectedElement);
        return;
      }

      selectedElement.replaceWith(newEl);
      selectedElement = newEl;
      selectedHTML = newEl.outerHTML;
      showSelectionHighlight(newEl);
    } catch (err) {
      console.error('[AI Redesigner] Inject failed:', err);
    }
  });

  // Keep chrome.runtime listener for popup fallback
  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === 'activate-picker') {
      activatePicker();
      sendResponse({ status: 'picker-activated' });
    } else if (msg.type === 'deactivate-picker') {
      deactivatePicker();
      sendResponse({ status: 'picker-deactivated' });
    } else if (msg.type === 'inject-redesign') {
      if (selectedElement && msg.html) {
        hideSelectionHighlight();
        const wrapper = document.createElement('div');
        wrapper.innerHTML = msg.html;
        const newEl = wrapper.firstElementChild || wrapper;
        selectedElement.replaceWith(newEl);
        selectedElement = newEl;
        selectedHTML = newEl.outerHTML;
        showSelectionHighlight(newEl);
        sendResponse({ status: 'injected' });
      } else {
        sendResponse({ status: 'no-element' });
      }
    }
    return true;
  });
})();
