if (location.hash) {
  for (const link of document.querySelectorAll('[data-former-anchor]')) {
    if (location.hash === '#' + link.dataset.formerAnchor) location.replace(link.href);
  }
}

for (const snippet of document.querySelectorAll('.snippet')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Copy';
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(snippet.querySelector('code').textContent);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Select code to copy';
    }
  });
  snippet.prepend(button);
}

if (document.querySelector('.mermaid')) {
  try {
    const { default: mermaid } = await import('https://cdn.jsdelivr.net/npm/mermaid@12.4.1/dist/mermaid.esm.min.mjs');
    mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'neutral' });
    await mermaid.run({ querySelector: '.mermaid' });
  } catch {
    // The Markdown examples and diagram source remain readable if rendering fails.
  }
}
