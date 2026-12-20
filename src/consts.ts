export const SITE_TITLE = 'Engineering Notes';
export const SITE_DESCRIPTION = 'Notes on software architecture and systems engineering.';

export function withBase(path: string): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	if (path === '/') {
		return `${base}/`;
	}
	return `${base}/${path.replace(/^\//, '')}`;
}
