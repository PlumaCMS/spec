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

		// Drop-downs: one open at a time. Escape, or leaving the item, closes it.
		const items = [...menu.querySelectorAll('.has-submenu')];
		const show = (item, open) => {
			item.classList.toggle('open', open);
			item.querySelector('.submenu-button').setAttribute('aria-expanded', String(open));
		};
		for (const item of items) {
			const toggle = item.querySelector('.submenu-button');
			toggle.disabled = false;
			toggle.addEventListener('click', () => {
				const open = !item.classList.contains('open');
				items.forEach((other) => show(other, other === item && open));
			});
			item.addEventListener('keydown', (event) => {
				if (event.key === 'Escape' && item.classList.contains('open')) {
					event.stopPropagation();
					show(item, false);
					toggle.focus();
				}
			});
			item.addEventListener('focusout', (event) => event.relatedTarget && !item.contains(event.relatedTarget) && show(item, false));
		}
		addEventListener('click', (event) => items.forEach((item) => item.contains(event.target) || show(item, false)));
	}
}
