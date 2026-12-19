// Remembers the visitor's light or dark choice and switches it. Without this script the
// device's scheme applies and the button stays hidden.
// The braces keep these names out of the scope that all scripts share.
{
	const root = document.documentElement;
	const key = 'pluma-color-scheme';
	let stored = null;
	try {
		stored = localStorage.getItem(key);
	} catch {}
	if (stored === 'light' || stored === 'dark') {
		root.dataset.theme = stored;
	}
	const button = document.querySelector('.color-toggle');
	if (button) {
		const dark = () => (root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
		const show = () => button.setAttribute('aria-pressed', String(dark()));
		button.hidden = false;
		show();
		button.addEventListener('click', () => {
			root.dataset.theme = dark() ? 'light' : 'dark';
			try {
				localStorage.setItem(key, root.dataset.theme);
			} catch {}
			show();
		});
	}
}
