{
	const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
	// a film plays while it is on screen, unless its reader has stopped it
	const sight = new IntersectionObserver(all => {
		for (const e of all) {
			const v = e.target;
			v.seen = e.isIntersecting;
			if (v.seen && !v.held) v.play().catch(() => {});
			else v.pause();
		}
	}, {threshold: .15});
	for (const v of document.querySelectorAll('video')) {
		const b = v.parentElement.querySelector('.hold');
		const hold = on => {
			v.held = on;
			b.toggleAttribute('data-off', on);
			b.setAttribute('aria-label', on ? b.dataset.go : b.dataset.stop);
			if (on) v.pause(); else v.play().catch(() => {});
		};
		b.onclick = () => hold(!v.held);
		v.hold = hold;
		if (still) hold(true);
		sight.observe(v);
	}
	// the wheel goes with the film: what is on it at each moment
	const film = document.querySelector('.change video');
	const places = [...document.querySelectorAll('.wheel button')];
	const lines = document.querySelectorAll('.wheel line');
	const names = document.querySelectorAll('.now span');
	const AT = [3.4, 7.0, 10.6, 10.6];           // seconds: multi, fork, then echo and area together
	const show = () => {
		AT.forEach((t, i) => {
			const on = film.currentTime >= t;
			places[i].classList.toggle('in', on);
			lines[i].classList.toggle('in', on);
			names[i + 1].classList.toggle('in', on);
		});
	};
	film.ontimeupdate = film.onseeked = show;
	places.forEach((b, i) => b.onclick = () => { film.currentTime = AT[i] + .05; film.hold(false); });
}
