// Page bootstrap logic (formerly the inline <script> blocks in index.html).
// The legacy libraries (jQuery, select2, slickgrid, DMI/*) are still loaded as
// classic scripts from index.html and expose globals; module scripts are
// deferred, so they have all run by the time this file executes.

declare const $: any;

/** Set (or replace) a query-string parameter. Reloads the page. */
function insertParam(key: string, value: string): void {
	key = encodeURI(key);
	value = encodeURI(value);
	const kvp = document.location.search.substring(1).split('&').filter(Boolean);

	const i = kvp.findIndex((pair) => pair.split('=')[0] === key);
	if (i >= 0) {
		kvp[i] = [key, value].join('=');
	} else {
		kvp.push([key, value].join('='));
	}

	// this will reload the page, it's likely better to store this until finished
	document.location.search = kvp.join('&');
}

/** Get a query-string parameter value from a url (defaults to the current page). */
function gup(name: string, url: string = location.href): string | null {
	const escaped = name.replace(/[[\]]/g, '\\$&');
	const results = new RegExp('[\\?&]' + escaped + '=([^&#]*)').exec(url);
	return results?.[1] ?? null;
}

// "Load Events" checkbox: reflect the url state and reload when toggled.
const loadEvents = document.getElementById('loadEvents') as HTMLInputElement | null;
if (loadEvents) {
	loadEvents.checked = gup('loadEvents') === '1';
	loadEvents.addEventListener('click', () => {
		insertParam('loadEvents', loadEvents.checked ? '1' : '0');
	});
}

$(document).ready(() => {
	const $nation = $('#nation');
	$nation.select2({ placeholder: 'any nation' });

	$nation.append(new Option('any nation', 'any nation', true, true)).trigger('change');
	$nation.append(new Option('Early era', 'EA', false, false)).trigger('change');
	$nation.append(new Option('Middle era', 'MA', false, false)).trigger('change');
	$nation.append(new Option('Late era', 'LA', false, false)).trigger('change');
});

export {};
