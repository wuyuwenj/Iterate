function extractComputedStyles(element) {
  const computed = window.getComputedStyle(element);

  const properties = [
    // Layout
    'display', 'position', 'width', 'height', 'max-width', 'max-height',
    'min-width', 'min-height', 'overflow', 'box-sizing',
    // Flexbox/Grid
    'flex-direction', 'justify-content', 'align-items', 'gap',
    'grid-template-columns', 'grid-template-rows',
    // Spacing
    'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
    'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
    // Typography
    'font-family', 'font-size', 'font-weight', 'line-height',
    'letter-spacing', 'text-align', 'text-decoration', 'color',
    // Background
    'background-color', 'background-image',
    // Borders
    'border-top-width', 'border-right-width', 'border-bottom-width', 'border-left-width',
    'border-top-style', 'border-right-style', 'border-bottom-style', 'border-left-style',
    'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color',
    'border-radius',
    // Effects
    'box-shadow', 'opacity', 'transform', 'transition'
  ];

  const styles = [];
  for (const prop of properties) {
    const value = computed.getPropertyValue(prop);
    if (value && value !== 'none' && value !== 'normal' && value !== '0px' && value !== 'auto' && value !== 'rgba(0, 0, 0, 0)') {
      styles.push(`  ${prop}: ${value};`);
    }
  }

  return `{\n${styles.join('\n')}\n}`;
}
