(() => {
  'use strict';

  const UPPER_GLYPHS = 'ABCDEF0123456789X#<>';
  const LOWER_GLYPHS = 'abcdef0123456789x';
  const DIGIT_GLYPHS = '0123456789';

  const CLICKABLE_CONTROL_SELECTOR = [
    'a[href]',
    'button',
    'summary',
    'label.control-row',
    'label[for="speed-slider"]',
    '[role="button"]'
  ].join(', ');

  const PRIMARY_TEXT_SELECTOR = [
    '.social-name',
    '.project-name',
    '.vault-name',
    '.dossier-label',
    '.tab-btn > span:not(.kbd-hint)',
    '.stat-value',
    '.livery-name',
    '.dock-btn > span',
    '.mini-action-btn',
    '.qr-chip',
    '.action-btn',
    '.pass-flip-btn > span',
    '.pass-hint',
    '.summary-title',
    '.control-row .control-name',
    'label[for="speed-slider"].control-name',
    '.crest-initials'
  ].join(', ');

  /**
   * Deterministic hash for pseudo-random glyph selection during scramble frames.
   */
  const pickGlyph = (alphabet, index, seed) => {
    const h = Math.abs((index * 31 + seed * 17 + index * seed * 7) | 0);
    return alphabet[h % alphabet.length];
  };

  /**
   * Computes a single frame of the kinetic telemetry text-decode animation.
   * Preserves whitespace, punctuation, and string length to prevent layout jitter.
   * Characters resolve left-to-right as progress moves from 0 to 1.
   */
  const computeScrambleFrame = (originalText, progress, seed = 1) => {
    const text = String(originalText ?? '');
    if (!text) return '';
    if (progress <= 0 || progress >= 1) return text;

    const len = text.length;
    const lockedCount = Math.floor(progress * len);
    // Keep a compact active decode wave (at most 5 characters ahead of the lock front)
    const waveEnd = Math.min(len, lockedCount + Math.max(2, Math.min(5, Math.ceil(len * 0.35))));
    let out = '';

    for (let i = 0; i < len; i++) {
      const ch = text[i];
      if (i < lockedCount || i >= waveEnd) {
        out += ch;
        continue;
      }
      if (ch >= 'A' && ch <= 'Z') {
        out += pickGlyph(UPPER_GLYPHS, i, seed);
      } else if (ch >= 'a' && ch <= 'z') {
        out += pickGlyph(LOWER_GLYPHS, i, seed);
      } else if (ch >= '0' && ch <= '9') {
        out += pickGlyph(DIGIT_GLYPHS, i, seed);
      } else {
        // Preserve spaces, punctuation, symbols, and accented characters
        out += ch;
      }
    }

    return out;
  };

  /**
   * Determines whether a DOM node is inside a clickable control and returns
   * both the control element and its primary text element to animate.
   */
  const resolveClickableTextTarget = (node) => {
    if (!node || typeof node.closest !== 'function') return null;
    const control = node.closest(CLICKABLE_CONTROL_SELECTOR);
    if (!control) return null;
    if (control.hasAttribute('disabled') || control.getAttribute('aria-disabled') === 'true') {
      return null;
    }

    // If the control itself is a direct text-only button (e.g. .mini-action-btn, .qr-chip, .action-btn)
    if (typeof control.matches === 'function' && control.matches(PRIMARY_TEXT_SELECTOR)) {
      return { control, textEl: control };
    }

    const textEl = typeof control.querySelector === 'function'
      ? control.querySelector(PRIMARY_TEXT_SELECTOR)
      : null;

    if (!textEl) return null;
    return { control, textEl };
  };

  const api = Object.freeze({
    CLICKABLE_CONTROL_SELECTOR,
    PRIMARY_TEXT_SELECTOR,
    computeScrambleFrame,
    resolveClickableTextTarget
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (typeof window !== 'undefined') {
    window.TextFx = api;
  }
})();
