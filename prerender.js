// Runs after the client and SSR builds: injects the rendered app HTML into
// dist/index.html (English) and dist/es.html (Spanish) so the content is
// visible without JavaScript. The client bundle then hydrates it.
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));
const ssrDir = resolve(root, "dist-ssr");
const { render } = await import(
  pathToFileURL(resolve(ssrDir, "entry-server.js")).href
);

const pages = [
  { file: "dist/index.html", lang: "en", placeholder: '<div id="root"></div>' },
  {
    file: "dist/es.html",
    lang: "es",
    placeholder: '<div id="root" data-lang="es"></div>',
  },
];

for (const { file, lang, placeholder } of pages) {
  const path = resolve(root, file);
  const html = readFileSync(path, "utf8");
  if (!html.includes(placeholder)) {
    throw new Error(`prerender: ${placeholder} not found in ${file}`);
  }
  const rootOpen = placeholder.replace("</div>", "");
  writeFileSync(
    path,
    html.replace(placeholder, () => `${rootOpen}${render(lang)}</div>`),
  );
  console.log(`prerender: ${file} (${lang})`);
}

rmSync(ssrDir, { recursive: true, force: true });
