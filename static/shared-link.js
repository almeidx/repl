// The editor used to live at `/`, so links shared back then (`/#<code>`, `/?pkg=<name>`) still arrive there.
(function () {
	function forward() {
		if (location.pathname !== "/") return;
		if (location.hash.length > 1 || new URLSearchParams(location.search).has("pkg")) {
			location.replace(`/editor${location.search}${location.hash}`);
		}
	}

	forward();
	// Pasting such a link into a tab that already shows `/` changes the hash without loading the page.
	addEventListener("hashchange", forward);
})();
