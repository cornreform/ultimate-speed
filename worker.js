// Cloudflare Worker for USL Facebook Share + Image Upload
// Deploy via: npx wrangler deploy

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    // CORS headers
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: cors });
    }

    // ========================================
    // API: Upload image to R2
    // ========================================
    if (path === '/api/upload' && request.method === 'POST') {
      try {
        const formData = await request.formData();
        const file = formData.get('image');
        if (!file) {
          return jsonResponse({ error: 'No image provided' }, 400, cors);
        }

        const key = `vehicles/${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, '')}`;
        await env.USL_BUCKET.put(key, file.stream(), {
          httpMetadata: { contentType: file.type || 'image/jpeg' },
        });

        const publicUrl = `https://pub-ad34a58fec5b438293aa201cf1459f3c.r2.dev/${key}`;
        return jsonResponse({ url: publicUrl, key }, 200, cors);
      } catch (e) {
        return jsonResponse({ error: e.message }, 500, cors);
      }
    }

    // ========================================
    // Share page: Static OG meta tags
    // ========================================
    if (path.startsWith('/share/')) {
      const vehicleId = path.split('/share/')[1]?.split('/')[0] || '';
      if (!vehicleId) {
        return new Response('Not found', { status: 404 });
      }

      const title = url.searchParams.get('title') || 'Ultimate Speed Limited';
      const description = url.searchParams.get('description') || '專業平行進口電動車代理';
      const image = url.searchParams.get('image') || '';
      const price = url.searchParams.get('price') || '';
      const canonicalUrl = `https://www.ultimate-speed.hk/share/${vehicleId}`;

      const fullTitle = price ? `${title} | ${price}` : title;
      const fullDesc = description;

      const html = `<!DOCTYPE html>
<html lang="zh-HK">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(fullDesc)}">

  <!-- Open Graph / Facebook -->
  <meta property="og:title" content="${escapeHtml(fullTitle)}">
  <meta property="og:description" content="${escapeHtml(fullDesc)}">
  <meta property="og:image" content="${escapeHtml(image)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Ultimate Speed Limited">

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(fullTitle)}">
  <meta name="twitter:description" content="${escapeHtml(fullDesc)}">
  <meta name="twitter:image" content="${escapeHtml(image)}">

  <!-- Redirect human visitors -->
  <script>
    location.replace('/vehicle.html?id=${encodeURIComponent(vehicleId)}');
  </script>
  <style>
    body { background: #0D0D0D; color: #888; font-family: Inter, sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; text-align: center; }
    a { color: #00A8E0; text-decoration: none; }
  </style>
</head>
<body>
  <p>Redirecting to <a href="/vehicle.html?id=${encodeURIComponent(vehicleId)}">vehicle page</a>...</p>
</body>
</html>`;

      return new Response(html, {
        headers: { 'Content-Type': 'text/html; charset=utf-8', ...cors },
      });
    }

    return new Response('Not found', { status: 404 });
  },
};

function jsonResponse(data, status = 200, cors = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...cors },
  });
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
