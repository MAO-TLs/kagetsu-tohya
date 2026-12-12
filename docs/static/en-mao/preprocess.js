/** Structural fixes required by Tsukiweb's Kagetsu Tohya converter. */
function kt_raw_fixes(text) {
	return text
		.replace(/` How did you get here?@\v*` This is an error…\\/, "")
		.replaceAll(
			/^if %eroskip<1 skip 2\r?\n[ \t]*gosub \*eroskipeffect:(?:bg [^\r\n]*:)?goto \*s\d+eroend[ \t]*\r?$/gm,
			"",
		)
		.replaceAll(/^\*s\d+eroend[ \t]*\r?$/gm, "")
		.replaceAll(/(image\\[^"\r\n]+)_en\.jpg/g, "$1.jpg")
		.replaceAll("“", '"')
		.replaceAll("”", '"')
}

const block_fixes = {}

// These markers implement the player's optional adult-content skip control;
// they do not remove or alter any English text in the converted scenes.
const eroskip_pages = {
	s256: [[10, 43]],
	s511: [[7, 76]],
	s544: [[1, 31]],
	s545: [[12, 39]],
	s546: [[5, 69]],
}

export {kt_raw_fixes as fullscript_fixes, block_fixes, eroskip_pages}
