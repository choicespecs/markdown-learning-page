import { readFileSync, writeFileSync } from 'node:fs';
import MarkdownIt from 'markdown-it';

const markdown = new MarkdownIt({ html: true });
const renderFence = markdown.renderer.rules.fence;

markdown.renderer.rules.fence = (tokens, index, options, env, renderer) => {
  const token = tokens[index];
  if (token.info.trim() === 'mermaid') {
    return `<pre class="mermaid">${markdown.utils.escapeHtml(token.content)}</pre>\n`;
  }
  const code = renderFence(tokens, index, options, env, renderer);
  return `<div class="snippet">${code}</div>\n`;
};

markdown.renderer.rules.heading_open = (tokens, index, options, env, renderer) => {
  const heading = tokens[index + 1].content
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
  tokens[index].attrSet('id', heading);
  return renderer.renderToken(tokens, index, options);
};

const guide = markdown.render(readFileSync('README.md', 'utf8'));

writeFileSync('index.html', `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Learn Markdown, document functions, and draw Mermaid diagrams with copyable examples.">
  <title>Markdown from scratch</title>
  <link rel="stylesheet" href="style.css">
  <script type="module" src="guide.js"></script>
</head>
<body>
  <main>${guide}</main>
  <footer><a href="https://github.com/choicespecs/markdown-learning-page">View the Markdown source on GitHub</a></footer>
</body>
</html>
`);
