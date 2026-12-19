import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// Adds production-URL tags only when VITE_SITE_URL is set (https://example-domain, no path).
function siteUrlPlugin(siteUrl) {
  const valid = /^https:\/\/[^/\s]+$/.test(siteUrl || "");
  if (siteUrl && !valid) {
    throw new Error("VITE_SITE_URL must start with https:// and have no path, e.g. https://www.yourdomain.com");
  }
  return {
    name: "site-url",
    transformIndexHtml(html) {
      if (!valid) return html;
      const og = `${siteUrl}/og-image.png`;
      const tags =
        `    <link rel="canonical" href="${siteUrl}/" />\n` +
        `    <meta property="og:url" content="${siteUrl}/" />\n` +
        `    <meta property="og:image" content="${og}" />\n` +
        `    <meta name="twitter:image" content="${og}" />\n`;
      html = html.replace("</head>", `${tags}  </head>`);
      return html.replace(
        /(<script type="application\/ld\+json" id="ld-business">)([\s\S]*?)(<\/script>)/,
        (_, a, json, c) => {
          const data = JSON.parse(json);
          data.url = `${siteUrl}/`;
          data.image = og;
          return `${a}\n${JSON.stringify(data, null, 2)}\n    ${c}`;
        }
      );
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n${valid ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ""}`,
      });
      if (valid) {
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc></url>\n</urlset>\n`,
        });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return { plugins: [react(), siteUrlPlugin(env.VITE_SITE_URL)] };
});
