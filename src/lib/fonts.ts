/**
 * Monaco and xterm measure characters once, when they start, so the font has to be there before they do.
 * If it cannot be loaded, they measure the fallback that the browser shows instead.
 */
export async function loadMonoFont(): Promise<void> {
	await document.fonts.load('1em "Atkinson Hyperlegible Mono Variable"').catch(() => {});
}
