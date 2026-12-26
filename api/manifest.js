// Ficha de instalação com a equipa no endereço de abertura, para o quiz instalado mostrar as escolas certas.
// Igual a manifest.webmanifest: se mudar uma, mudar a outra.
const BASE = {
  "name": "Quiz Radar: Descodifica a Pressão",
  "short_name": "Quiz Radar",
  "description": "Quiz para reconhecer a pressão. Projeto ON-RE@L.",
  "lang": "pt-PT",
  "id": "/",
  "start_url": "/?casa=1",
  "scope": "/",
  "display": "standalone",
  "background_color": "#0F1117",
  "theme_color": "#0F1117",
  "icons": [
    { "src": "/icone-192.png?v=2", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "/icone-512.png?v=2", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "/icone-512.png?v=2", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
};

export default function handler(req, res) {
  const e = String(req.query.e || '');
  const start_url = /^[a-z0-9-]{3,30}$/.test(e) ? '/?casa=1&e=' + e : BASE.start_url;
  res.setHeader('Content-Type', 'application/manifest+json');
  res.status(200).send(JSON.stringify({ ...BASE, start_url }));
}
