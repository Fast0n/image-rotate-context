"use strict";
/*global chrome: true*/

const ANGLES = ["0", "90", "180", "270"];

// Manifest V3: i menu si creano all'installazione e il click si gestisce con
// onClicked (la proprietà onclick non è più ammessa nei service worker)
chrome.runtime.onInstalled.addListener(() => {
	chrome.contextMenus.removeAll(() => {
		chrome.contextMenus.create({
			title: "Image Rotate Context",
			contexts: ["image"],
			id: "rotate"
		});
		ANGLES.forEach(dir => {
			chrome.contextMenus.create({
				title: dir === "0" ? "0 (reset)" : dir + "°",
				contexts: ["image"],
				parentId: "rotate",
				id: "rotate" + dir
			});
		});
	});
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
	const dir = String(info.menuItemId).replace("rotate", "");
	if (!ANGLES.includes(dir) || !tab || tab.id === undefined)
		return;
	// frameId: il messaggio va al frame dove si è fatto clic destro
	chrome.tabs.sendMessage(tab.id, { dir: dir }, { frameId: info.frameId || 0 })
		.catch(() => { /* pagina senza content script (es. chrome://) */ });
});
