const INLINE_WAIT_COMMAND = /!w\d+/gu
const STANDALONE_COLOR_COMMAND = /^[\t ]*#[0-9a-f]{6}[\t ]*(?:\r?\n|$)/gimu
const RUNTIME_PLACEHOLDER = /^[\t ]*(?:\$msgline[0-8]|\$4014|■\$4013■)[\t ]*$/u
const LINE_COMMAND = /\[line=([1-9]\d?)\/?\]/giu
const CREDIT_LAYOUT_COMMAND = /\[\/?(?:center|right|left|font|i|size|hide|noline|color)(?:=[^\]]+)?\/?\]|\[\/\]/giu
const UI_STYLE_COMMAND = /\[\/?b\]/giu

export const readerDisplayText = (text: string, kind: string): string => {
	if (kind === "script_text" && RUNTIME_PLACEHOLDER.test(text)) return ""
	const visible = text
		.replace(INLINE_WAIT_COMMAND, "")
		.replace(STANDALONE_COLOR_COMMAND, "")
		.replace(LINE_COMMAND, (_, count: string) => "—".repeat(Number(count)))
	if (kind === "credit") return visible.replace(/\[copy\/\]/giu, "©").replace(CREDIT_LAYOUT_COMMAND, "")
	if (kind === "ui") return visible.replace(UI_STYLE_COMMAND, "")
	return visible
}
