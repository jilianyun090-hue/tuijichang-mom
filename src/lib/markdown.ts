/**
 * 轻量且安全的行内 Markdown 渲染器（仅用于可信编辑文章字符串）。
 * 先执行 HTML 实体转义，再解析：
 * - [文本](/path/) 或 [文本](https://...)
 * - `行内代码`
 * - **加粗文本**
 */
export function renderInlineMarkdown(input: string): string {
  const escaped = input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  return escaped
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_match, label: string, rawHref: string) => {
      const isInternal = rawHref.startsWith('/') || rawHref.startsWith('#');
      const isHttps = rawHref.startsWith('https://') || rawHref.startsWith('http://');
      if (!isInternal && !isHttps) return label;
      if (isInternal) {
        return `<a href="${rawHref}" class="text-[var(--accent-cyan)] underline decoration-[var(--accent-cyan)]/40 underline-offset-2 hover:decoration-[var(--accent-cyan)] font-medium">${label}</a>`;
      }
      return `<a href="${rawHref}" target="_blank" rel="nofollow noopener noreferrer" class="text-[var(--accent-cyan)] underline decoration-[var(--accent-cyan)]/40 underline-offset-2 hover:decoration-[var(--accent-cyan)]">${label}</a>`;
    })
    .replace(/`([^`]+)`/g, (_match, code: string) => {
      return `<code class="rounded bg-[var(--bg-primary)] px-1.5 py-0.5 font-mono-tech text-[0.88em] text-[var(--accent-cyan)] border border-[var(--border-subtle)]">${code}</code>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, (_match, strong: string) => {
      return `<strong class="font-semibold text-[var(--text-primary)]">${strong}</strong>`;
    });
}

export function stripInlineMarkdown(input: string): string {
  return input
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1');
}
