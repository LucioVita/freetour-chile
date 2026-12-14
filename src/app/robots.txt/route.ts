export function GET() {
  const body = `User-agent: *
Allow: /
Disallow: /api/
Content-Signal: search=yes, ai-train=no

Sitemap: https://freewalkingtoursantiago.cl/sitemap.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
