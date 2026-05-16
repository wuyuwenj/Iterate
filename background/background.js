chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  console.log('[AI Redesigner BG] received message:', msg.type);
  if (msg.type === 'redesign') {
    console.log('[AI Redesigner BG] handling redesign, provider:', msg.provider);
    handleRedesign(msg).then(res => {
      console.log('[AI Redesigner BG] sending response, code length:', res.code?.length, 'error:', res.error);
      sendResponse(res);
    }).catch(err => {
      console.error('[AI Redesigner BG] error:', err);
      sendResponse({ error: err.message });
    });
    return true;
  }

  if (msg.type === 'element-selected') {
    chrome.storage.session.set({
      selectedHTML: msg.html,
      selectedStyles: msg.styles,
      selectedSelector: msg.selector,
      selectedDomPath: msg.domPath,
      selectedDimensions: msg.dimensions
    });
  }
});

async function handleRedesign({ html, styles, prompt, format, provider }) {
  const keyName = `apiKey_${provider || 'openai'}`;
  const data = await chrome.storage.local.get(keyName);
  const rawKey = data[keyName];
  if (!rawKey) {
    return { error: `No API key set for ${provider || 'openai'}. Please enter your key in the extension popup.` };
  }
  const apiKey = rawKey.replace(/[^\x20-\x7E]/g, '').trim();

  const formatInstructions = {
    'html-css': 'Return the redesigned element as plain HTML with inline styles or a <style> block. Do not use any framework.',
    'react': 'Return the redesigned element as a React functional component (JSX) with inline styles or a styles object. Include the import statement.',
    'tailwind': 'Return the redesigned element as HTML using only Tailwind CSS utility classes. Do not use inline styles.'
  };

  const systemPrompt = `You are an expert frontend designer. Redesign the given HTML element based on the user's request.
${formatInstructions[format] || formatInstructions['html-css']}
Return ONLY the code. No explanations, no markdown fences, no extra text.`;

  const userPrompt = `Current element HTML:
${html}

Current computed styles:
${styles}

Redesign request: ${prompt}`;

  if (provider === 'gemini') {
    return callGemini(apiKey, systemPrompt, userPrompt);
  }
  return callOpenAI(apiKey, systemPrompt, userPrompt);
}

async function callOpenAI(apiKey, systemPrompt, userPrompt) {
  console.log('[AI Redesigner BG] systemPrompt:', systemPrompt.substring(0, 300));
  console.log('[AI Redesigner BG] userPrompt length:', userPrompt.length);
  console.log('[AI Redesigner BG] userPrompt preview:', userPrompt.substring(0, 500));
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: 2000
    })
  });

  if (!response.ok) {
    const err = await response.text();
    return { error: `OpenAI API error (${response.status}): ${err}` };
  }

  const data = await response.json();
  console.log('[AI Redesigner BG] full message object:', JSON.stringify(data.choices[0].message).substring(0, 1000));
  console.log('[AI Redesigner BG] output key?:', JSON.stringify(data.choices[0].message?.output || data.output)?.substring(0, 500));
  const raw = data.choices[0].message.content;
  console.log('[AI Redesigner BG] raw content:', raw?.substring(0, 500));
  console.log('[AI Redesigner BG] raw type:', typeof raw, 'length:', raw?.length);
  const stripped = stripFences(raw);
  return { code: stripped };
}

async function callGemini(apiKey, systemPrompt, userPrompt) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: [{ parts: [{ text: userPrompt }] }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 2000
        }
      })
    }
  );

  if (!response.ok) {
    const err = await response.text();
    return { error: `Gemini API error (${response.status}): ${err}` };
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    return { error: 'Gemini returned an empty response.' };
  }
  return { code: stripFences(text) };
}

function stripFences(code) {
  if (!code) return '';
  console.log('[AI Redesigner] Raw API response:', code.substring(0, 300));
  // Remove wrapping markdown fences: ```html\n...\n```
  let result = code.trim();
  const fenceMatch = result.match(/^```\w*\n([\s\S]*?)\n```$/);
  if (fenceMatch) {
    result = fenceMatch[1];
  }
  console.log('[AI Redesigner] After stripFences:', result.substring(0, 300));
  return result.trim();
}
