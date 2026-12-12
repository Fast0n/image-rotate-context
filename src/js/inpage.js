"use strict";
/*global chrome: true*/

let targetElement = null;

document.addEventListener("mousedown", e => {
	if (e.button === 2)
		targetElement = e.target;
}, true);

chrome.runtime.onMessage.addListener(r => {
	if (!targetElement || !r || !targetElement.style)
		return;

	const step = parseInt(r.dir, 10);
	if (Number.isNaN(step))
		return;

	// Angolo corrente salvato sull'elemento: "0" azzera, gli altri si sommano
	const current = parseInt(targetElement.dataset.ircAngle || "0", 10);
	const angle = step === 0 ? 0 : (current + step) % 360;
	targetElement.dataset.ircAngle = String(angle);

	// Sostituisce solo rotate(...) lasciando intatte le altre trasformazioni della pagina
	const others = (targetElement.style.transform || "").replace(/rotate\([^)]*\)/g, "").trim();
	targetElement.style.transform = (others + " rotate(" + angle + "deg)").trim();
});
