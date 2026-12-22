// Home page demo: stress a word and show the reading it produces.
// The page is complete without this file. "cancel" is stressed in the HTML.
for (const pad of document.querySelectorAll('[data-stress]')) {
	const words = [...pad.querySelectorAll('[data-heard]')];
	const reading = pad.querySelector('[data-heard-as]');
	for (const word of words) {
		word.addEventListener('click', () => {
			for (const other of words) other.setAttribute('aria-pressed', String(other === word));
			reading.textContent = word.dataset.heard;
		});
	}
}
