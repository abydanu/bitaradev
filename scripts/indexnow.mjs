#!/usr/bin/env node
/**
 * Kirim URL baru / berubah / dihapus ke IndexNow (Bing, Copilot, dan mesin pencari peserta IndexNow).
 * IndexNow tidak mengirim ke Google.
 *
 * Pemakaian (manual, hanya saat ada konten yang benar-benar berubah):
 *   npm run indexnow -- https://bitaradev.web.id/portofolio/slug-baru
 *   npm run indexnow -- --all      # semua URL di sitemap.xml produksi
 */
const HOST = 'bitaradev.web.id';
const KEY = '4ba5a49175d4ec7cbb145e63c23f249d';
const ORIGIN = `https://${HOST}`;

const args = process.argv.slice(2);
let urls = args.filter((arg) => arg.startsWith(ORIGIN));

if (args.includes('--all')) {
  const xml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

if (urls.length === 0) {
  console.error(`Beri satu atau lebih URL berawalan ${ORIGIN}, atau gunakan --all.`);
  process.exit(1);
}

const response = await fetch('https://api.indexnow.org/IndexNow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList: urls }),
});

console.log(`IndexNow: ${response.status} ${response.statusText} untuk ${urls.length} URL`);
process.exit(response.ok || response.status === 202 ? 0 : 1);