// 뉴스를 가져와 data/news.json(앱에서 공개)과 data/feed-notes.json(요약 작업용, 비공개)을 만든다
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { makeSnapshot, sourcesFor, toItems } from './lib/news.mjs';

// --public: 공개 사이트용. 이용 조건상 실을 수 있는 출처만 가져온다
const publicOnly = process.argv.includes('--public');
const sources = sourcesFor(publicOnly);

const dataDir = new URL('../data/', import.meta.url);

async function readJson(name, fallback) {
  try {
    return JSON.parse(await readFile(new URL(name, dataDir), 'utf8'));
  } catch {
    return fallback;
  }
}

async function fetchSource(source) {
  const response = await fetch(source.url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; news-reader)' },
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const items = toItems(await response.text(), source);
  if (items.length === 0) throw new Error('읽을 수 있는 기사가 없음');
  return items;
}

const previous = await readJson('news.json', { items: [] });
const previousNotes = await readJson('feed-notes.json', {});
const snapshot = await readJson('public-snapshot.json', []);
const results = await Promise.allSettled(sources.map(fetchSource));

const items = [];
const status = [];
results.forEach((result, index) => {
  const source = sources[index];
  const ok = result.status === 'fulfilled';
  // 실패한 출처는 지난번 목록을, 없으면 PC에서 올린 목록을 쓴다
  const kept = previous.items.filter((item) => item.sourceId === source.id);
  const list = ok ? result.value : kept.length ? kept : snapshot.filter((item) => item.sourceId === source.id);
  items.push(...list);
  status.push({ id: source.id, name: source.name, ok, count: list.length });
  console.log(`${ok ? '성공' : '실패'}  ${source.name}: ${list.length}건${ok ? '' : ` (${result.reason.message})`}`);
});

if (status.every((s) => !s.ok)) {
  console.error('모든 출처에서 가져오지 못했습니다. 기존 파일을 바꾸지 않습니다.');
  process.exit(1);
}

items.sort((a, b) => b.date.localeCompare(a.date));

const notes = {};
const publicItems = items.map(({ description, ...item }) => {
  notes[item.link] = { title: item.title, source: item.source, description: description ?? previousNotes[item.link]?.description ?? '' };
  return item;
});

await mkdir(dataDir, { recursive: true });
await writeFile(new URL('news.json', dataDir), JSON.stringify({ updatedAt: new Date().toISOString(), status, items: publicItems }, null, 1));
await writeFile(new URL('feed-notes.json', dataDir), JSON.stringify(notes, null, 1));
console.log(`총 ${publicItems.length}건 저장`);

// PC에서 실행했을 때만, 내용이 바뀐 경우에만 올릴 목록을 고쳐 쓴다
if (!publicOnly) {
  const next = makeSnapshot(publicItems, snapshot);
  if (JSON.stringify(next) !== JSON.stringify(snapshot)) {
    await writeFile(new URL('public-snapshot.json', dataDir), `${JSON.stringify(next, null, 1)}\n`);
    console.log('공개용 목록(public-snapshot.json) 갱신');
  }
}
