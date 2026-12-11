import { readFileSync, writeFileSync } from 'node:fs';
import MarkdownIt from 'markdown-it';

const markdown = new MarkdownIt({ html: true });
const renderFence = markdown.renderer.rules.fence;

function headingId(heading) {
  return heading.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
}

markdown.renderer.rules.fence = (tokens, index, options, env, renderer) => {
  const token = tokens[index];
  if (token.info.trim() === 'mermaid') {
    return `<pre class="mermaid">${markdown.utils.escapeHtml(token.content)}</pre>\n`;
  }
  const code = renderFence(tokens, index, options, env, renderer);
  return `<div class="snippet">${code}</div>\n`;
};

markdown.renderer.rules.heading_open = (tokens, index, options, env, renderer) => {
  tokens[index].attrSet('id', headingId(tokens[index + 1].content));
  return renderer.renderToken(tokens, index, options);
};

const chapters = [
  { heading: '1. Markdown basics', title: 'Markdown basics', path: 'markdown-basics.html', description: 'Write headings, lists, links, and tables.' },
  { heading: 'Markdown tables', title: 'Markdown tables', path: 'markdown-tables.html', description: 'Align columns, escape pipes, and create grouped headers.' },
  { heading: '2. Code and functions', title: 'Code and functions', path: 'code-and-functions.html', description: 'Show code examples and explain a function’s inputs and return value.' },
  { heading: '3. Mermaid diagrams', title: 'Mermaid diagrams', path: 'mermaid-diagrams.html', description: 'Draw your first flowchart and sequence diagram.' },
  { heading: 'Building complex Mermaid graphs', title: 'Building complex Mermaid graphs', path: 'complex-mermaid-graphs.html', description: 'Add decisions, subgraphs, and a retry loop to a photo-upload flowchart.' },
  { heading: 'References', title: 'References', path: 'references.html', description: 'Find the official Markdown and Mermaid documentation.' },
];

const env = {};
const tokens = markdown.parse(readFileSync('README.md', 'utf8'), env);
const chapterStarts = chapters.map(({ heading }) => {
  const start = tokens.findIndex((token, index) =>
    token.type === 'heading_open' && token.tag === 'h2' &&
    token.level === 0 && tokens[index + 1].content === heading);
  if (start < 0) throw new Error(`Missing chapter heading: ${heading}`);
  return start;
});

const sourceLink = 'https://github.com/choicespecs/markdown-learning-page';

function writePage(path, title, content, navigation = '') {
  writeFileSync(path, `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Learn Markdown, document functions, and draw Mermaid diagrams with copyable examples.">
  <title>${title}</title>
  <link rel="stylesheet" href="style.css">
  <script type="module" src="guide.js"></script>
</head>
<body>
  <main>
${content}
${navigation}
  </main>
  <footer><a href="${sourceLink}">View the Markdown source on GitHub</a></footer>
</body>
</html>
`);
}

const chapterList = chapters.map(({ heading, title, path, description }) => `
      <li><a data-former-anchor="${headingId(heading)}" href="${path}">${title}</a><p>${description}</p></li>`).join('');

writePage('index.html', 'Markdown from scratch', `
    <h1>Markdown from scratch</h1>
    <p>Write a clear README, explain a function, and turn a few lines of text into a diagram.</p>
    <nav aria-label="Chapters">
      <ul class="chapter-list">${chapterList}
      </ul>
    </nav>`);

for (const [index, chapter] of chapters.entries()) {
  const chapterTokens = tokens.slice(chapterStarts[index], chapterStarts[index + 1]);
  const body = markdown.renderer.render(chapterTokens.slice(3), markdown.options, env)
    .replace('href="#map-database-tables-with-a-mermaid-er-diagram"',
      'href="mermaid-diagrams.html#map-database-tables-with-a-mermaid-er-diagram"');
  const previous = chapters[index - 1];
  const next = chapters[index + 1];
  const navigation = `
    <nav class="chapter-navigation" aria-label="Adjacent chapters">
      ${previous ? `<a rel="prev" href="${previous.path}">← ${previous.title}</a>` : '<a href="./">← All chapters</a>'}
${next ? `      <a rel="next" href="${next.path}">${next.title} →</a>` : ''}
    </nav>`;
  writePage(chapter.path, `${chapter.title} | Markdown from scratch`, `
    <nav class="chapter-home" aria-label="Guide"><a href="./">← All chapters</a></nav>
    <h1>${chapter.title}</h1>
${body}`, navigation);
}
