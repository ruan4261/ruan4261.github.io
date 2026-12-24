'use strict';

// The old renderer imports a private Token module removed in markdown-it 14.
const MarkdownIt = require('markdown-it');
const anchor = require('markdown-it-anchor');
const { slugize } = require('hexo-util');
const { preset, render, anchors } = hexo.config.markdown;
const parser = new MarkdownIt(preset, render)
  .use(require('markdown-it-abbr'))
  .use(require('markdown-it-footnote'))
  .use(require('markdown-it-ins'))
  .use(require('markdown-it-sub'))
  .use(require('markdown-it-sup'))
  .use(anchor, {
    level: anchors.level,
    slugify: title => slugize(title, { transform: anchors.case, separator: anchors.separator }),
    // The Oranges theme uses these links to track the active heading.
    permalink: anchor.permalink.linkInsideHeader({ class: 'headerlink', symbol: '' })
  });

function renderMarkdown(data, options) {
  const env = { postPath: data.path };
  return options?.inline ? parser.renderInline(data.text, env) : parser.render(data.text, env);
}

for (const ext of ['md', 'markdown', 'mkd', 'mkdn', 'mdwn', 'mdtxt', 'mdtext']) {
  hexo.extend.renderer.register(ext, 'html', renderMarkdown, true);
}
