import fs from "node:fs/promises"
import path from "node:path"

export const SPA_DEEP_ENTRY_DIRECTORIES = Object.freeze(["play", "script"])

export async function copySpaDeepEntries(outputDirectory) {
	const indexBytes = await fs.readFile(path.join(outputDirectory, "index.html"))
	for (const directory of SPA_DEEP_ENTRY_DIRECTORIES) {
		const destination = path.join(outputDirectory, directory)
		await fs.mkdir(destination, {recursive: true})
		await fs.writeFile(path.join(destination, "index.html"), indexBytes)
	}
}
