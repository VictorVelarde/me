const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { createRequire } = require("module");
const { isHome } = require("./_home");

// Portada: la imagen del mapa de viento (Fondo.png, 366 KB, 1168×373) es el
// elemento más grande de la primera pantalla (el LCP) y en móvil tarda más en
// bajar que todo lo demás junto. El PNG no se toca (lo gestiona Digital Garden
// y es la imagen de las vistas previas Open Graph); en su lugar se sirve una
// copia WebP generada en cada build y se pide con prioridad alta:
//
//   <picture><source type="image/webp" srcset="… 800w, … 1168w" sizes="…"><img …></picture>
//
// El <img> original queda dentro como alternativa, con width/height (evita
// saltos de maquetación) y fetchpriority="high". Si algo falla (falta el PNG,
// sharp no puede leerlo) la página se queda exactamente como estaba.
const RUTA_WEB = "/img/user/Blog/Media/Fondo.png";
const ORIGEN = path.join(process.cwd(), "src", "site", "img", "user", "Blog", "Media", "Fondo.png");
const SALIDA = path.join(process.cwd(), "dist", "img", "optimized");
const ANCHOS = [800, 1168];
const CALIDAD = 90;
// Ancho real de la imagen en pantalla: la columna (≤ 780px, o casi todo el ancho en
// móvil) ampliada un 22 % por el transform de minimal.css.
const SIZES = "(max-width: 820px) 110vw, 952px";

const IMG_FONDO = /<img\s([^>]*?src="[^"]*\/Fondo\.png"[^>]*?)\s*\/?>/;

let preparado; // Promise con { archivos: [{ruta, ancho}], ancho, alto } o null

function cargarSharp() {
  try {
    return createRequire(require.resolve("@11ty/eleventy-img"))("sharp");
  } catch {
    return require("sharp");
  }
}

async function generarWebp() {
  try {
    const original = fs.readFileSync(ORIGEN);
    const sharp = cargarSharp();
    const meta = await sharp(original).metadata();
    const hash = crypto.createHash("sha256").update(original).digest("hex").slice(0, 8);
    fs.mkdirSync(SALIDA, { recursive: true });
    const archivos = [];
    for (const ancho of ANCHOS.filter((a) => a <= meta.width)) {
      const nombre = `fondo-${hash}-${ancho}.webp`;
      await sharp(original)
        .resize({ width: ancho })
        .webp({ quality: CALIDAD })
        .toFile(path.join(SALIDA, nombre));
      archivos.push({ ruta: `/img/optimized/${nombre}`, ancho });
    }
    if (!archivos.length) return null;
    return { archivos, ancho: meta.width, alto: meta.height };
  } catch (err) {
    console.warn(`[home-fondo] Sin WebP para la portada: ${err.message}`);
    return null;
  }
}

function aPicture(html, info) {
  return html.replace(IMG_FONDO, (_, atributos) => {
    if (/\bwidth=/.test(atributos)) return _; // ya dimensionada: no se toca
    const srcset = info.archivos.map((a) => `${a.ruta} ${a.ancho}w`).join(", ");
    return (
      `<picture><source type="image/webp" srcset="${srcset}" sizes="${SIZES}">` +
      `<img ${atributos} width="${info.ancho}" height="${info.alto}" fetchpriority="high" decoding="async">` +
      `</picture>`
    );
  });
}

module.exports = {
  setupEleventy(eleventyConfig) {
    eleventyConfig.addTransform("velardev-home-fondo", async function (content, outputPath) {
      if (!isHome(outputPath) || !content.includes(RUTA_WEB)) return content;
      preparado = preparado || generarWebp();
      const info = await preparado;
      return info ? aPicture(content, info) : content;
    });
  },
  aPicture,
};
