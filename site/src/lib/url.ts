const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Site-relative link that respects the GitHub Pages sub-path. */
export function url(path: string): string {
  const clean = path.replace(/^\//, '');
  return `${BASE}/${clean}`;
}

export const lessonUrl = (id: string) => url(`lessons/${id}/`);
export const problemUrl = (id: string) => url(`problems/${id}/`);
