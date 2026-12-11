#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, '.github', 'src');
const CSS_OUT = path.join(ROOT, 'assets', 'css');
const JS_OUT = path.join(ROOT, 'assets', 'js');

const BANNER = '/*! © 2026 Mohammad Khalid (MD Khalid) — https://khalidengineer.github.io/ | All rights reserved. */';

function runEsbuild(inputPath, outputPath) {
  const isWin = process.platform === 'win32';
  const npxCmd = isWin ? 'npx.cmd' : 'npx';
  const args = [
    '--yes',
    'esbuild',
    `"${inputPath}"`,
    `--outfile="${outputPath}"`,
    '--minify',
    '--legal-comments=none',
    '--charset=utf8'
  ];
  execFileSync(npxCmd, args, {
    cwd: os.tmpdir(),
    stdio: 'inherit',
    shell: isWin
  });
  const minified = fs.readFileSync(outputPath, 'utf8');
  fs.writeFileSync(outputPath, BANNER + '\n' + minified, 'utf8');
}

function minifyHtmlSafe(html) {
  const copyrightBanner = '<!-- © 2026 Mohammad Khalid (MD Khalid) | https://khalidengineer.github.io/ | All rights reserved. -->';

  let out = html.replace(/<!--[\s\S]*?-->/g, (comment) => {
    return comment.includes('© 2026 Mohammad Khalid') ? copyrightBanner : '';
  });

  out = out.replace(
    /(<script\s+type=["']application\/ld\+json["']>)([\s\S]*?)(<\/script>)/gi,
    (_, open, jsonBody, close) => {
      try {
        return open + JSON.stringify(JSON.parse(jsonBody)) + close;
      } catch {
        return open + jsonBody.trim() + close;
      }
    }
  );

  const lines = out
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  return lines.join('\n') + '\n';
}

function main() {
  fs.mkdirSync(CSS_OUT, { recursive: true });
  fs.mkdirSync(JS_OUT, { recursive: true });

  // Clean unminified or stale map files from public assets/
  for (const dir of [CSS_OUT, JS_OUT]) {
    for (const file of fs.readdirSync(dir)) {
      if (file.endsWith('.map') || (!file.endsWith('.min.css') && !file.endsWith('.min.js'))) {
        fs.unlinkSync(path.join(dir, file));
      }
    }
  }

  runEsbuild(path.join(SRC_DIR, 'style.css'), path.join(CSS_OUT, 'style.min.css'), 'css');
  runEsbuild(path.join(SRC_DIR, 'bento.css'), path.join(CSS_OUT, 'bento.min.css'), 'css');
  runEsbuild(path.join(SRC_DIR, 'main.js'), path.join(JS_OUT, 'main.min.js'), 'js');
  runEsbuild(path.join(SRC_DIR, 'cursor-swarm.js'), path.join(JS_OUT, 'cursor-swarm.min.js'), 'js');
  runEsbuild(path.join(SRC_DIR, 'bento.js'), path.join(JS_OUT, 'bento.min.js'), 'js');
  runEsbuild(path.join(SRC_DIR, 'shield.js'), path.join(JS_OUT, 'shield.min.js'), 'js');

  // Ensure .github/src/bento-portfolio.html uses external CSS/JS if still inline
  const bentoSrcPath = path.join(SRC_DIR, 'bento-portfolio.html');
  let bentoHtml = fs.readFileSync(bentoSrcPath, 'utf8');
  if (/<style>[\s\S]*?<\/style>/.test(bentoHtml)) {
    bentoHtml = bentoHtml.replace(/  <style>[\s\S]*?<\/style>/, '  <link rel="stylesheet" href="assets/css/bento.min.css">');
  }
  if (/<script defer>[\s\S]*?<\/script>/.test(bentoHtml)) {
    bentoHtml = bentoHtml.replace(
      /  <script defer>[\s\S]*?<\/script>\s*<script src="assets\/js\/cursor-swarm\.js" defer><\/script>/,
      '  <script src="assets/js/bento.min.js" defer></script>\n  <script src="assets/js/cursor-swarm.min.js" defer></script>\n  <script src="assets/js/shield.min.js" defer></script>'
    );
  }
  fs.writeFileSync(bentoSrcPath, bentoHtml, 'utf8');

  const indexHtml = fs.readFileSync(path.join(SRC_DIR, 'index.html'), 'utf8');
  fs.writeFileSync(path.join(ROOT, 'index.html'), minifyHtmlSafe(indexHtml), 'utf8');
  fs.writeFileSync(path.join(ROOT, 'bento-portfolio.html'), minifyHtmlSafe(bentoHtml), 'utf8');

  console.log('Production build completed.');
}

main();
