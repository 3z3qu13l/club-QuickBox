/*
 *  club-QuickBox skin for ruTorrent -- statusbar module.
 *
 *  Loaded by init.js once theWebUI is ready. Runs in global scope with
 *  theWebUI, jQuery ($, $$) and window.cqb available. The leading semicolon
 *  keeps the file safe if it is ever concatenated after another.
 *
 *  The core leaves the speed cells blank when a rate is zero, which reads as a
 *  missing value in the chip layout. Watch the up/down rate cells so an empty
 *  rate always shows an explicit zero in the active language's units.
 */
;(function () {
	"use strict";

	if (window.cqbStatusBackfill) return;
	window.cqbStatusBackfill = true;

	/* The observer runs before paint, so the blank is never visible, and writing
	 * the zero does not loop (it is not empty). */
	function zero() {
		return window.theConverter && theUILang.s ? theConverter.bytes(0) + "/" + theUILang.s : "0 B/s";
	}
	["stup_speed", "stdown_speed"].forEach(function (id) {
		var el = document.getElementById(id);
		if (!el) return;
		var fill = function () {
			if (!el.textContent.trim()) el.textContent = zero();
		};
		fill();
		new MutationObserver(fill).observe(el, { childList: true, characterData: true, subtree: true });
	});
})();
