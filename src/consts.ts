// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Dennis Lin — Engineering Notes';
export const SITE_DESCRIPTION = 'Architecture findings and engineering notes.';

export function withBase(path: string): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	if (path === '/') {
		return `${base}/`;
	}
	return `${base}/${path.replace(/^\//, '')}`;
}
