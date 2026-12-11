(function () {
  'use strict';

  const OWNER = 'Mohammad Khalid (MD Khalid)';
  const CANONICAL = 'https://khalidengineer.github.io/';

  if (window.top !== window.self) {
    try {
      window.top.location.replace(window.self.location.href);
    } catch (_) {
      document.documentElement.style.display = 'none';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('img, video').forEach((media) => {
      if (!media.hasAttribute('draggable')) {
        media.setAttribute('draggable', 'false');
      }
    });
  });

  document.addEventListener('copy', (e) => {
    const active = document.activeElement;
    if (
      active &&
      (active.tagName === 'INPUT' ||
        active.tagName === 'TEXTAREA' ||
        active.tagName === 'SELECT' ||
        active.isContentEditable)
    ) {
      return;
    }

    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;

    const anchorNode = selection.anchorNode;
    const anchorEl = anchorNode && anchorNode.nodeType === 1 ? anchorNode : anchorNode?.parentElement;
    if (anchorEl && anchorEl.closest('.noc-terminal, .contact-links, .contact-pills, code, pre')) {
      return;
    }

    const text = selection.toString().trim();
    if (text.length < 120 || !e.clipboardData) return;

    const attribution = `\n\n— Source: ${OWNER} | ${CANONICAL} (© 2026 All Rights Reserved)`;
    e.clipboardData.setData('text/plain', text + attribution);
    e.preventDefault();
  });

  if (typeof console !== 'undefined' && console.info) {
    console.info(
      '%c© 2026 ' + OWNER + ' %c ' + CANONICAL + ' — Unauthorized bulk scraping or cloning is prohibited.',
      'background:#F25C05;color:#fff;font-weight:700;padding:3px 8px;border-radius:4px 0 0 4px;',
      'background:#1F140E;color:#FFF9F5;padding:3px 8px;border-radius:0 4px 4px 0;'
    );
  }
})();
