/* DACHMA — interactions minimales : menu mobile et visionneuse de la galerie projet. */
(function () {
	var toggle = document.querySelector('.nav-toggle');
	var nav = document.getElementById('navigation');
	if (toggle && nav) {
		toggle.addEventListener('click', function () {
			var open = toggle.getAttribute('aria-expanded') === 'true';
			toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
			nav.classList.toggle('is-open', !open);
			document.documentElement.classList.toggle('nav-open', !open);
		});
		document.addEventListener('keydown', function (e) {
			if (e.key === 'Escape' && nav.classList.contains('is-open')) {
				toggle.click();
				toggle.focus();
			}
		});
	}

	// Branche Dubai : apparition discrète des blocs au défilement.
	var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
	if (reveals.length) {
		if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			reveals.forEach(function (el) { el.classList.add('is-in'); });
		} else {
			var io = new IntersectionObserver(function (entries) {
				entries.forEach(function (entry) {
					if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
				});
			}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
			reveals.forEach(function (el) { io.observe(el); });
			// Sécurité : rien ne reste invisible si l'observateur ne se déclenche pas.
			window.setTimeout(function () { reveals.forEach(function (el) { el.classList.add('is-in'); }); }, 4000);
		}
	}

	var items = Array.prototype.slice.call(document.querySelectorAll('.gallery__item'));
	if (!items.length || typeof HTMLDialogElement === 'undefined') { return; }
	var lang = (document.documentElement.lang || 'fr').slice(0, 2);
	var L = { fr: ['Fermer', 'Image précédente', 'Image suivante'], de: ['Schließen', 'Vorheriges Bild', 'Nächstes Bild'], en: ['Close', 'Previous image', 'Next image'] }[lang] || ['Fermer', 'Image précédente', 'Image suivante'];
	var dialog = document.createElement('dialog');
	dialog.className = 'lightbox';
	dialog.innerHTML = '<button type="button" class="lightbox__close" aria-label="' + L[0] + '">×</button><button type="button" class="lightbox__nav lightbox__nav--prev" aria-label="' + L[1] + '">‹</button><img alt=""><button type="button" class="lightbox__nav lightbox__nav--next" aria-label="' + L[2] + '">›</button>';
	document.body.appendChild(dialog);
	var img = dialog.querySelector('img');
	var index = 0;
	function show(i) {
		index = (i + items.length) % items.length;
		img.src = items[index].href;
		var thumb = items[index].querySelector('img');
		img.alt = thumb ? thumb.alt : '';
	}
	items.forEach(function (item, i) {
		item.addEventListener('click', function (e) {
			e.preventDefault();
			show(i);
			dialog.showModal();
		});
	});
	dialog.querySelector('.lightbox__close').addEventListener('click', function () { dialog.close(); });
	dialog.querySelector('.lightbox__nav--prev').addEventListener('click', function () { show(index - 1); });
	dialog.querySelector('.lightbox__nav--next').addEventListener('click', function () { show(index + 1); });
	dialog.addEventListener('click', function (e) { if (e.target === dialog) { dialog.close(); } });
	dialog.addEventListener('keydown', function (e) {
		if (e.key === 'ArrowLeft') { show(index - 1); }
		if (e.key === 'ArrowRight') { show(index + 1); }
	});
})();
