/**
 * Small, local SVG icon factory used by the DOM UI. Keeping the sprite local
 * avoids emoji/font-dependent glyphs and gives every control the same outline
 * language and stroke weight.
 */
export function createUiIcon(name, className = 'ui-icon', label = '') {
  const ownerDocument = globalThis.document;
  // Unit-test DOM shims and a few embedded consumers only expose
  // `createElement`. Keep the icon factory harmless there; real browsers take
  // the SVG branch below.
  if (typeof ownerDocument?.createElementNS !== 'function') {
    const fallback = ownerDocument.createElement('span');
    fallback.className = className;
    if (label) fallback.setAttribute?.('aria-label', label);
    return fallback;
  }
  const svg = ownerDocument.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', className);
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', label ? 'false' : 'true');
  svg.setAttribute('focusable', 'false');
  if (label) svg.setAttribute('aria-label', label);

  const use = ownerDocument.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', `/icons.svg#icon-${name}`);
  svg.appendChild(use);
  return svg;
}

const ICON_BY_LEGACY_GLYPH = new Map([
  ['✈️', 'plane'], ['✈', 'plane'], ['🚢', 'ship'], ['◭', 'ship'],
  ['📹', 'camera'], ['🚲', 'bike'], ['🌋', 'volcano'], ['🚗', 'car'],
  ['🛰️', 'satellite'], ['🛰', 'satellite'], ['🚀', 'rocket'], ['🎖️', 'medal'],
  ['🎖', 'medal'], ['▣', 'map'], ['▰', 'map'], ['▲', 'map'], ['◉', 'radio'],
  ['⌖', 'location'], ['◎', 'radar'], ['≋', 'map'],
]);

export function iconNameForLegacyGlyph(value) {
  return ICON_BY_LEGACY_GLYPH.get(String(value ?? '').trim()) || 'circle';
}

/** Replace the remaining static legacy glyph slots without changing their
 * surrounding button/keyboard contracts. */
export function hydrateLegacyUiIcons(root = document) {
  const replace = (element, name) => {
    if (!element) return;
    element.replaceChildren(createUiIcon(name, 'ui-icon'));
  };

  replace(root.querySelector('.share-icon'), 'link');
  replace(root.querySelector('#clean-view-toggle .pp-icon'), 'circle');
  replace(root.querySelector('#bloom-toggle .pp-icon'), 'sparkle');
  replace(root.querySelector('#sharpen-toggle .pp-icon'), 'search');
  replace(root.querySelector('#search-toggle > span'), 'search');
  replace(root.querySelector('#tr3b-toggle'), 'ufo');

  const styleIcons = {
    normal: 'circle', retro: 'radar', surveillance: 'moon', thermal: 'thermometer',
    anime: 'sparkle', noir: 'contrast', snow: 'snowflake',
  };
  for (const button of root.querySelectorAll('[data-style] .btn-icon')) {
    replace(button, styleIcons[button.closest('[data-style]')?.dataset.style] || 'circle');
  }
}
