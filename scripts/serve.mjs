// 내 PC에서만 열리는 미리보기 서버. 공개 배포 대상 파일만 보여 준다.
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const root = new URL('../', import.meta.url);
const port = Number(process.env.PORT) || 8321;
const allowed = /^(index\.html|style\.css|assets\/photos\/[\w-]+\.jpg|src\/[\w-]+\.js|data\/(news|summaries|summaries\.local)\.json)$/;
const types = { html: 'text/html', css: 'text/css', js: 'text/javascript', json: 'application/json', jpg: 'image/jpeg' };

createServer(async (request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname.slice(1) || 'index.html';
  try {
    if (!allowed.test(path)) throw new Error('not allowed');
    const body = await readFile(new URL(path, root));
    response.writeHead(200, { 'Content-Type': path.endsWith('.jpg') ? types.jpg : `${types[path.split('.').pop()]}; charset=utf-8`, 'Cache-Control': 'no-store' });
    response.end(body);
  } catch {
    response.writeHead(404).end('Not found');
  }
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
