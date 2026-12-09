import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { SOURCES, companiesOf, makeSnapshot, parseDate, parseFeed, safeLink, sourcesFor, toItems } from '../scripts/lib/news.mjs';

const general = { id: 'general', filter: true, hosts: ['www.yna.co.kr'] };
const source = (id) => SOURCES.find((s) => s.id === id) ?? general;

const xml = `<rss><channel>
<item><title><![CDATA[SK하이닉스, HBM 생산 확대]]></title><link>https://www.yna.co.kr/view/1</link>
<pubDate>Wed, 9 Dec 2026 09:30:00 +0900</pubDate><description><![CDATA[<p>소개 &apos;글&apos;</p>]]></description></item>
<item><title>한수원, 원전 간담회</title><link>https://www.yna.co.kr/view/2</link><pubDate>Wed, 9 Dec 2026 09:00:00 +0900</pubDate></item>
<item><title>반도체 가짜 링크</title><link>javascript:alert(1)</link><pubDate>Wed, 9 Dec 2026 09:00:00 +0900</pubDate></item>
</channel></rss>`;

test('CDATA, HTML 태그, 특수문자를 정리한다', () => {
  const [first] = parseFeed(xml);
  assert.equal(first.title, 'SK하이닉스, HBM 생산 확대');
  assert.equal(first.description, "소개 '글'");
});

test('일반 매체는 반도체 기사만 남기고 위험한 링크는 버린다', () => {
  const items = toItems(xml, general);
  assert.deepEqual(items.map((i) => i.link), ['https://www.yna.co.kr/view/1']);
  assert.deepEqual(items[0].companies, ['skhynix']);
});

test('제목이 같은 글은 가장 최근 것만 남긴다', () => {
  const post = (id, hour) => `<item><title>반도체 소식</title><link>https://www.yna.co.kr/view/${id}</link><pubDate>Wed, 9 Dec 2026 ${hour}:00:00 +0900</pubDate></item>`;
  const items = toItems(post('old', '08') + post('new', '09'), general);
  assert.deepEqual(items.map((i) => i.link), ['https://www.yna.co.kr/view/new']);
});

test('시간대 없는 날짜는 한국 시간이다', () => {
  assert.equal(parseDate('2026-12-09 09:00:00'), '2026-12-09T00:00:00.000Z');
  assert.equal(parseDate('알 수 없음'), null);
});

test('링크는 해당 매체의 https 주소만 허용한다', () => {
  assert.equal(safeLink('http://investors.micron.com/a', ['investors.micron.com']), 'https://investors.micron.com/a');
  assert.equal(safeLink('https://example.com/a', ['investors.micron.com']), null);
});

test('회사 이름을 구분한다', () => {
  assert.deepEqual(companiesOf('삼성·SK하이닉스·마이크론 경쟁', general), ['samsung', 'skhynix', 'micron']);
  assert.deepEqual(companiesOf('삼성디스플레이 수상', source('thelec')), []);
  assert.deepEqual(companiesOf('New board member', source('micron')), ['micron']);
});

test('공개용 수집은 허용된 출처만 쓴다', () => {
  assert.deepEqual(sourcesFor(true).map((s) => s.id), ['samsung', 'skhynix']);
});

test('공개 요약 파일에는 허용된 출처만 있고 형식이 올바르다', async () => {
  const summaries = JSON.parse(await readFile(new URL('../data/summaries.json', import.meta.url), 'utf8'));
  for (const [link, entry] of Object.entries(summaries)) {
    assert.ok(safeLink(link, sourcesFor(true).flatMap((s) => s.hosts)), `공개할 수 없는 출처: ${link}`);
    assert.ok(entry.title && entry.summary && /^\d{4}-\d{2}-\d{2}$/.test(entry.writtenAt), link);
  }
});

test('공개용 목록에는 허용된 출처만, 소개글 없이 담는다', () => {
  const items = [{ sourceId: 'samsung', title: 'a', description: '본문' }, { sourceId: 'micron', title: 'b' }];
  const previous = [{ sourceId: 'skhynix', title: '지난 글' }];
  assert.deepEqual(makeSnapshot(items, previous), [{ sourceId: 'samsung', title: 'a' }, { sourceId: 'skhynix', title: '지난 글' }]);
});

test('올려 둔 공개용 목록에 허용되지 않은 출처가 없다', async () => {
  const snapshot = JSON.parse(await readFile(new URL('../data/public-snapshot.json', import.meta.url), 'utf8'));
  const hosts = sourcesFor(true).flatMap((s) => s.hosts);
  for (const item of snapshot) assert.ok(safeLink(item.link, hosts) && !('description' in item), item.link);
});
