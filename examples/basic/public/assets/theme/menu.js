// Menu button for narrow screens. Without this script the menu stays open.
// The braces keep these names out of the scope that all scripts share.
{
	const button = document.querySelector('.menu-button');
	const menu = document.querySelector('.site-nav');
	if (button && menu) {
		const set = (open) => {
			button.setAttribute('aria-expanded', String(open));
			menu.classList.toggle('open', open);
		};
		button.hidden = false;
		document.documentElement.classList.add('has-menu');
		button.addEventListener('click', () => set(button.getAttribute('aria-expanded') !== 'true'));
		menu.addEventListener('click', (event) => event.target.closest('a') && set(false));
		addEventListener('keydown', (event) => event.key === 'Escape' && set(false));
	}
}
