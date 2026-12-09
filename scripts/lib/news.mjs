// 뉴스 RSS를 읽어 정리하는 순수 함수 모음 (네트워크·파일 접근 없음)

// publish: 이용 조건상 공개 사이트에 실을 수 있는 출처 (docs/source-terms.md)
export const SOURCES = [
  { id: 'samsung', name: '삼성전자 반도체 뉴스룸', type: 'official', lang: 'ko', company: 'samsung', publish: true,
    url: 'https://news.samsungsemiconductor.com/kr/feed/', hosts: ['news.samsungsemiconductor.com'] },
  { id: 'skhynix', name: 'SK hynix 뉴스룸', type: 'official', lang: 'ko', company: 'skhynix', publish: true,
    url: 'https://news.skhynix.co.kr/feed/', hosts: ['news.skhynix.co.kr'] },
  { id: 'micron', name: 'Micron 보도자료', type: 'official', lang: 'en', company: 'micron',
    url: 'https://investors.micron.com/rss/pressrelease.aspx', hosts: ['investors.micron.com'] },
  { id: 'thelec', name: 'The Elec', type: 'press', lang: 'ko', filter: 'title+description',
    url: 'https://www.thelec.kr/rss/allArticle.xml', hosts: ['www.thelec.kr'] },
  { id: 'trendforce', name: 'TrendForce', type: 'research', lang: 'en',
    url: 'https://www.trendforce.com/feed/Semiconductors.html', hosts: ['www.trendforce.com'] },
];

export const sourcesFor = (publicOnly) => (publicOnly ? SOURCES.filter((s) => s.publish) : SOURCES);

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

export function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code) => {
    if (code[0] === '#') {
      const n = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return n <= 0x10ffff ? String.fromCodePoint(n) : whole;
    }
    return NAMED[code.toLowerCase()] ?? whole;
  });
}

function field(block, tag) {
  const match = block.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`));
  if (!match) return '';
  const raw = match[1].trim();
  const cdata = raw.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  const inner = cdata ? cdata[1] : raw;
  return decodeEntities(inner.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
}

export function parseFeed(xml) {
  const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/g) ?? [];
  return blocks.map((block) => ({
    title: field(block, 'title'),
    link: field(block, 'link'),
    date: field(block, 'pubDate'),
    description: field(block, 'description'),
  }));
}

// 시간대 표기가 없는 날짜(The Elec)는 한국 시간으로 본다
export function parseDate(text) {
  const plain = text.match(/^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2})$/);
  const date = new Date(plain ? `${plain[1]}T${plain[2]}+09:00` : text);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

// 원문 링크는 해당 매체의 https 주소만 허용한다
export function safeLink(link, hosts) {
  try {
    const url = new URL(link);
    if (url.protocol === 'http:') url.protocol = 'https:';
    return url.protocol === 'https:' && hosts.includes(url.hostname) ? url.href : null;
  } catch {
    return null;
  }
}

const KOREAN_KEYWORDS = /반도체|D램|디램|낸드|HBM|파운드리|웨이퍼|메모리|후공정|첨단 ?패키징|하이닉스|마이크론|EUV|팹리스|AI ?칩/;

export function isRelevant(item, source) {
  if (!source.filter) return true;
  return KOREAN_KEYWORDS.test(`${item.title} ${item.description}`);
}

const COMPANY_PATTERNS = {
  samsung: /삼성전자|Samsung(?! (Display|SDI|Biologics))|삼성(?!전기|디스플레이|SDI|SDS|바이오|물산|중공업|생명|화재|증권|카드|E&A)/,
  skhynix: /하이닉스|SK ?hynix/i,
  micron: /마이크론|Micron\b/,
};

export function companiesOf(title, source) {
  return Object.keys(COMPANY_PATTERNS).filter(
    (key) => source.company === key || COMPANY_PATTERNS[key].test(title),
  );
}

export function toItems(xml, source, limit = 15) {
  const items = [];
  for (const raw of parseFeed(xml)) {
    const link = safeLink(raw.link, source.hosts);
    const date = parseDate(raw.date);
    if (!raw.title || !link || !date || !isRelevant(raw, source)) continue;
    items.push({
      sourceId: source.id,
      source: source.name,
      type: source.type,
      lang: source.lang,
      title: raw.title,
      link,
      date,
      companies: companiesOf(raw.title, source),
      description: raw.description.slice(0, 500),
    });
  }
  // 같은 출처에서 제목이 같은 글은 가장 최근 것 하나만 남긴다
  const titles = new Set();
  return items
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((item) => !titles.has(item.title) && titles.add(item.title))
    .slice(0, limit);
}

// PC에서 받은 공개 가능 목록. 일부 사이트는 GitHub 서버의 접속을 거부하므로 이 목록으로 대신한다.
export function makeSnapshot(items, previous = []) {
  const publishable = sourcesFor(true);
  return publishable.flatMap((source) => {
    const fresh = items.filter((item) => item.sourceId === source.id);
    const list = fresh.length ? fresh : previous.filter((item) => item.sourceId === source.id);
    return list.map(({ description, ...item }) => item);
  });
}
