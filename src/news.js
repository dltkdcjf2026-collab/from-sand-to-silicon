// 뉴스 화면. 외부에서 온 글자는 모두 textContent로만 넣는다.

const COMPANIES = [['all', '전체 회사'], ['samsung', 'Samsung'], ['skhynix', 'SK hynix'], ['micron', 'Micron']];
const TYPES = [['all', '전체 출처'], ['official', '회사 발표'], ['press', '언론 보도'], ['research', '시장조사']];
const TYPE_LABEL = Object.fromEntries(TYPES);
// 목록에 싣지 않은 곳은 바로가기만 보여 준다
const ELSEWHERE = [
  ['micron', 'Micron 보도자료', 'https://investors.micron.com/news/default.aspx'],
  ['thelec', 'The Elec', 'https://www.thelec.kr/'],
  ['yna', '연합뉴스', 'https://www.yna.co.kr/'],
  ['trendforce', 'TrendForce', 'https://www.trendforce.com/news/category/semiconductors/'],
];
const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname);
const selected = { company: 'all', type: 'all' };

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

const day = (iso) => new Date(iso).toLocaleDateString('ko-KR', { timeZone: 'Asia/Seoul', month: 'long', day: 'numeric' });
const dayTime = (iso) => new Date(iso).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'long', timeStyle: 'short' });

async function load(path, fallback) {
  try {
    const response = await fetch(path, { cache: 'no-store' });
    return response.ok ? await response.json() : fallback;
  } catch {
    return fallback;
  }
}

function outLink(text, href) {
  const link = el('a', text);
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function elsewhere(collected) {
  const box = el('div');
  box.append(el('h2', '다른 곳에서 직접 보기'));
  const list = el('ul');
  for (const [id, name, href] of ELSEWHERE) {
    if (collected.includes(id)) continue;
    const li = el('li');
    li.append(outLink(`${name} ↗`, href));
    list.append(li);
  }
  box.append(list);
  return box;
}

function card(item, summary) {
  const li = el('li');
  const meta = el('div', '', 'meta');
  meta.append(el('span', TYPE_LABEL[item.type], `badge ${item.type}`), `${item.source} · ${day(item.date)}`);
  const title = el('h2', item.title);
  title.lang = item.lang;
  li.append(meta, title);
  if (summary) li.append(el('p', `AI 요약: ${summary.summary}`, 'summary'));
  li.append(outLink('원문 보기 ↗', item.link));
  return li;
}

export async function renderNews(root) {
  root.replaceChildren(el('h1', '최신 반도체 뉴스'), el('p', '불러오는 중…', 'note'));
  const [news, shared, mine] = await Promise.all([
    load('data/news.json', null),
    load('data/summaries.json', {}),
    isLocal ? load('data/summaries.local.json', {}) : {},
  ]);
  const summaries = { ...shared, ...mine };
  if (!location.hash.startsWith('#/news')) return;

  if (!news) {
    root.replaceChildren(el('h1', '최신 반도체 뉴스'), el('p', '아직 수집한 뉴스가 없습니다.'));
    return;
  }

  const list = el('ul', '', 'news');
  const draw = () => {
    const items = news.items.filter((item) =>
      (selected.company === 'all' || item.companies.includes(selected.company)) &&
      (selected.type === 'all' || item.type === selected.type));
    list.replaceChildren(...items.map((item) => card(item, summaries[item.link])));
    if (items.length === 0) list.append(el('li', '조건에 맞는 뉴스가 없습니다.'));
  };

  const chips = (key, options) => {
    const group = el('div', '', 'filters');
    for (const [value, label] of options) {
      const button = el('button', label, 'chip');
      button.type = 'button';
      button.setAttribute('aria-pressed', String(selected[key] === value));
      button.addEventListener('click', () => {
        selected[key] = value;
        for (const other of group.children) other.setAttribute('aria-pressed', String(other === button));
        draw();
      });
      group.append(button);
    }
    return group;
  };

  // 실제로 있는 회사·출처 종류만 버튼으로 만든다
  const present = (options, test) => options.filter(([value]) => value === 'all' || news.items.some((item) => test(item, value)));
  const companies = present(COMPANIES, (item, value) => item.companies.includes(value));
  const types = present(TYPES, (item, value) => item.type === value);

  const failed = news.status.filter((s) => !s.ok && !s.count).map((s) => s.name);
  const older = news.status.filter((s) => !s.ok && s.count).map((s) => s.name);
  root.replaceChildren(
    el('h1', '최신 반도체 뉴스'),
    el('p', `마지막 수집: ${dayTime(news.updatedAt)} (한국 시간)`, 'note'),
  );
  if (failed.length) root.append(el('p', `이번에 가져오지 못한 곳: ${failed.join(', ')}`, 'note'));
  if (older.length) root.append(el('p', `미리 받아 둔 목록을 보여 주는 곳: ${older.join(', ')}`, 'note'));
  root.append(chips('company', companies));
  if (types.length > 2) root.append(chips('type', types));
  const rest = elsewhere(news.status.map((s) => s.id));
  root.append(
    list,
    rest,
    el('p', '"회사 발표"는 회사가 직접 알린 내용이라 홍보 성격이 있습니다. AI 요약은 제목과 짧은 소개글만 보고 쓴 것이므로, 중요한 내용은 원문에서 확인하세요. 투자 조언이 아닙니다.', 'note'),
  );
  draw();
}
