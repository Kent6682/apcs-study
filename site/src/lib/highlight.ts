// Build-time syntax highlighting for code that React components show (the
// 程式識讀 questions). Same themes and class as Astro's own code blocks, so the
// site's light/dark CSS applies.
import { codeToHtml } from 'shiki';

export function highlight(code: string, lang: 'c' | 'cpp' = 'c'): Promise<string> {
  return codeToHtml(code, {
    lang,
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false,
    transformers: [
      {
        pre(node) {
          this.addClassToHast(node, 'astro-code');
        },
      },
    ],
  });
}
