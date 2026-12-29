// Solo transforma copias de producción. Las hojas originales siguen siendo editables.
const fs = require('node:fs');
const read = name => fs.readFileSync('build/' + name, 'utf8');
const routes = require('./vercel.json').rewrites;
const pages = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)];
for (const [, url] of pages) {
  const path = new URL(url).pathname;
  const file = (routes.find(r => r.source === path)?.destination || path).slice(1);
  if (!/^[\w-]+\.html$/.test(file) || !fs.existsSync('build/' + file)) continue;
  let html = read(file);
  // Evita viajes de red antes del primer dibujo, en el mismo orden de cascada.
  html = html.replace(/<link\b[^>]*href="\/(areas|comun|tdf-encabezado|menu|orientacion|empresas)\.css"[^>]*>/gi, (tag, name) => {
    const css = read(name + '.css');
    if (!tag.includes('rel="stylesheet"') || /@import|url\s*\((?!["\x27]?\/)|<\/style/i.test(css)) return tag;
    return '<style data-tdf="' + name + '">' + css + '</style>';
  });
  if (path === '/') {
    const hero = html.match(/<img [^>]*src="\/muralla-cartagena.webp"[^>]*>/)?.[0];
    if (hero && hero.includes('srcset=') && hero.includes('sizes=')) {
      const attrs = hero.match(/ (srcset|sizes)="[^"]+"/g).map(a => a.replace(' ', ' image')).join('');
      html = html.replace(/<meta[^>]*name="viewport"[^>]*>/i, tag => tag + '<link rel="preload" as="image" fetchpriority="high"' + attrs + '>');
    }
    html = html.replace(/<img\b(?![^>]*loading=)(?=[^>]*src="\/(?:reunion-empresas.webp|tdf-socios.webp|tdf-10.webp|tdf-miedo-insuperable.png)")/g, '<img loading="lazy" decoding="async"');
  }
  if (path === '/empresas' || path === '/nosotros' || /^\/(andres-felipe|elina-marcela)/.test(path)) {
    html = html.replace(/<img\b(?![^>]*fetchpriority=)(?=[^>]*src="\/(?:reunion-empresas.webp|tdf-nosotros-banner.webp|tdf-andres-soto.jpg|tdf-elina-merino.jpg)")/, '<img fetchpriority="high"');
  }
  fs.writeFileSync('build/' + file, html);
}
fs.copyFileSync('build/firma-inicio.html', 'build/index.html');
