/** Public, build-generated files for search engines, crawlers and AI agents. */
export const AGENT_FILE_PATHS = {
  llms: '/llms.txt',
  llmsFull: '/llms-full.txt',
  profileJson: '/profile.json',
  feed: '/feed.xml',
} as const;

/** Markdown mirror for each live HTML route. */
export const MARKDOWN_MIRROR_PATHS = {
  '/': '/index.md',
  '/work/wenari': '/work/wenari.md',
  '/work/occibo': '/work/occibo.md',
  '/work/climatecraft': '/work/climatecraft.md',
  '/open-source/yak': '/open-source/yak.md',
} as const satisfies Record<string, string>;
