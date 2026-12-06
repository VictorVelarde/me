/**
 * Embeds de imagen de Obsidian: ![[imagen.png|pie de foto|480]]
 * (el último valor, si es un número, es el ancho; lo que haya entre el nombre y el ancho es el pie).
 */
function parseImageEmbed(content) {
	const [fileName, ...rest] = String(content || "").split(/\\?\|/);
	const last = rest.length ? rest[rest.length - 1].trim() : "";
	const hasWidth = last !== "" && !isNaN(last);
	const width = hasWidth ? last : null;
	const caption = (hasWidth ? rest.slice(0, -1) : rest).join(" ").trim();
	return { fileName: fileName.trim(), width, caption };
}

/**
 * Regla `image` de markdown-it: pone el ancho, usa el pie como texto alternativo y,
 * si hay pie, lo pinta debajo de la imagen. Se usa <span> y no <figure> porque la
 * imagen suele ir dentro de un <p>, donde <figure> no es HTML válido.
 */
function imageRule(md, defaultRule) {
	return (tokens, idx, options, env, self) => {
		const token = tokens[idx];
		const { fileName, width, caption } = parseImageEmbed(token.content);

		if (width) {
			const i = token.attrIndex("width");
			if (i < 0) token.attrPush(["width", `${width}px`]);
			else token.attrs[i][1] = `${width}px`;
		}

		const alt = caption || fileName.replace(/\.[a-z0-9]+$/i, "");
		const Text = token.children && token.children[0] ? token.children[0].constructor : token.constructor;
		const t = new Text("text", "", 0);
		t.content = alt;
		token.children = [t];

		const img = defaultRule(tokens, idx, options, env, self);
		if (!caption) return img;
		return `<span class="md-figure">${img}<span class="md-figcaption">${md.utils.escapeHtml(caption)}</span></span>`;
	};
}

module.exports = { parseImageEmbed, imageRule };
