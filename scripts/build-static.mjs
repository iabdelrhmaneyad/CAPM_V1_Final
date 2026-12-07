// Post-processes the `vite build --config vite.static.config.ts` output in dist-static/
// so it can be dropped on any static web server:
//  - index.html loads only the SystemJS (legacy) bundle, which also works without
//    ES-module support and from servers with strict MIME types;
//  - one <page>.html per route that opens the matching hash route (e.g. about.html -> #/about);
//  - .nojekyll so GitHub-style hosts serve files starting with "_".
import fs from "fs";
import path from "path";

const out = path.resolve(process.argv[2] || "dist-static");
const indexPath = path.join(out, "index.html");
let html = fs.readFileSync(indexPath, "utf8");

// Drop the modern ES-module entry and its preloads; keep the legacy (SystemJS) entry.
html = html
  .replace(/<script type="module"[^>]*src="[^"]*"[^>]*><\/script>\s*/g, "")
  .replace(/<link rel="modulepreload"[^>]*>\s*/g, "")
  .replace(/<script type="module">[\s\S]*?<\/script>\s*/g, "")
  .replace(/<script nomodule/g, "<script")
  .replace(/<script\s+crossorigin\s+id=/g, "<script id=")
  .replace(/\s+crossorigin(?=[\s>])/g, "");

// Let SystemJS load chunks with <script> tags instead of fetch() (works on more servers).
html = html.replace(
  /(<script[^>]*id="vite-legacy-polyfill"[^>]*><\/script>)/,
  `$1\n    <script>if (typeof System !== 'undefined' && System.constructor) { System.constructor.prototype.shouldFetch = function () { return false; }; }</script>`
);

if (/<script type="module"|modulepreload/.test(html)) throw new Error("index.html still references an ES module entry");
if (!html.includes("vite-legacy-entry")) throw new Error("legacy entry missing from index.html");
fs.writeFileSync(indexPath, html);

const routes = [
  "about", "campus-map", "careers", "contact", "development-phases", "doctors",
  "facilities", "faq", "healthcare", "insurance", "investment", "laplaza",
  "location", "medical-tourism", "news", "partnerships", "research", "services",
];
for (const route of routes) {
  const page = html.replace(
    "</head>",
    `<script>if(!window.location.hash || window.location.hash === '#/') window.location.hash = '/${route}';</script></head>`
  );
  fs.writeFileSync(path.join(out, `${route}.html`), page);
}
fs.writeFileSync(path.join(out, ".nojekyll"), "");

console.log(`static site ready in ${out}: index.html + ${routes.length} page files`);
