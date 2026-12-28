// 책 내용. 글을 고칠 때는 이 파일만 바꾸면 된다.

export const GLOSSARY = {
  conductor: ['도체', '구리처럼 전기가 잘 통하는 물질.'],
  insulator: ['부도체(절연체)', '고무나 유리처럼 전기가 거의 통하지 않는 물질.'],
  semiconductor: ['반도체', '조건에 따라 전기가 통하는 정도를 조절할 수 있는 물질. 흔히 이 물질로 만든 칩도 반도체라고 부른다.'],
  silicon: ['실리콘(Si, 규소)', '반도체 칩의 가장 대표적인 재료. 실리콘 고무(silicone)와는 다른 것이다.'],
  doping: ['도핑', '순수한 실리콘에 다른 원소를 아주 조금, 정해진 양만큼 넣어 전기 성질을 바꾸는 일.'],
  transistor: ['트랜지스터', '전기 신호로 켜고 끄는 아주 작은 스위치. 칩 하나에 아주 많이 들어간다.'],
  polysilicon: ['폴리실리콘', '매우 높은 순도로 정제한 실리콘. 작은 결정이 여러 방향으로 모여 있다.'],
  ingot: ['잉곳', '원자가 한 방향으로 가지런히 배열된 원기둥 모양의 실리콘 덩어리.'],
  wafer: ['웨이퍼', '잉곳을 얇게 잘라 거울처럼 다듬은 원판. 이 위에 칩을 만든다.'],
  die: ['다이(Die)', '웨이퍼 위에 만든 네모난 칩 하나하나. 나중에 잘라서 사용한다.'],
  oxide: ['산화막', '실리콘이 산소와 만나 생기는 얇은 이산화규소 막. 웨이퍼를 보호하고 전기를 막는다.'],
  photoresist: ['감광액', '빛을 받으면 성질이 변하는 액체. 회로 밑그림을 그릴 때 바른다.'],
  mask: ['마스크', '회로 모양이 담긴 원판. 빛이 이 모양대로 지나간다.'],
  exposure: ['노광', '마스크를 거쳐 웨이퍼에 빛을 비추는 일.'],
  etching: ['식각(Etching)', '필요 없는 부분을 깎아내는 일.'],
  deposition: ['증착', '웨이퍼 위에 아주 얇은 막을 입히는 일.'],
  implant: ['이온 주입', '원소를 이온 상태로 만들어 실리콘 속에 넣는 일.'],
  interconnect: ['금속 배선', '칩 속 부품들을 금속 선으로 잇는 일.'],
  eds: ['EDS(전기적 다이 선별)', '웨이퍼 상태에서 칩을 하나씩 전기로 검사해 좋은 칩을 가려내는 일.'],
  yield: ['수율', '웨이퍼 한 장에 설계한 칩 수 가운데 좋은 칩이 나온 비율.'],
  packaging: ['패키징', '칩을 보호하고 바깥과 연결할 수 있게 포장하는 일.'],
  memory: ['메모리 반도체', '데이터를 기억하는 반도체.'],
  dram: ['DRAM(D램)', '빠르지만 전원을 끄면 내용이 사라지는 메모리.'],
  nand: ['NAND(낸드플래시)', '전원을 꺼도 내용이 남는 저장용 메모리.'],
  capacitor: ['커패시터', '전하를 잠깐 담아 두는 아주 작은 그릇 같은 부품.'],
  refresh: ['리프레시', 'D램의 내용이 사라지지 않게 주기적으로 다시 채워 주는 일.'],
  volatile: ['휘발성 / 비휘발성', '전원을 끄면 내용이 사라지면 휘발성, 남으면 비휘발성.'],
  nand3d: ['3D 낸드', '기억 칸을 위로 여러 층 쌓은 낸드플래시.'],
  hbm: ['HBM(고대역폭 메모리)', 'D램을 여러 층 쌓아 한 번에 많은 데이터를 주고받게 만든 메모리.'],
  tsv: ['TSV(실리콘 관통 전극)', '칩을 위아래로 뚫어 층끼리 잇는 아주 가는 전기 통로.'],
  interposer: ['인터포저', '여러 칩을 한 패키지 안에서 이어 주는 바닥판.'],
  dicing: ['다이싱', '웨이퍼를 잘라 칩을 하나씩 나누는 일.'],
  dieattach: ['다이 접착', '잘라 낸 칩을 받침에 붙이는 일.'],
  wirebond: ['와이어 본딩', '가는 금속선으로 칩과 받침을 잇는 일.'],
  flipchip: ['플립칩', '칩을 뒤집어 작은 돌기로 받침에 바로 붙이는 방식.'],
  molding: ['몰딩', '칩을 단단한 수지로 감싸 보호하는 일.'],
  pkgtest: ['패키지 테스트', '포장을 마친 칩의 기능을 마지막으로 확인하는 검사.'],
  burnin: ['번인(Burn-in)', '높은 온도 등에서 미리 작동시켜 일찍 고장 날 부품을 걸러내는 일.'],
  stick: ['스틱(튜브)', '칩을 한 줄로 넣는 긴 관 모양의 용기.'],
  tray: ['트레이', '칸마다 칩을 하나씩 놓는 넓적한 판 모양의 용기.'],
  carriertape: ['캐리어 테이프', '칩이 하나씩 들어가는 오목한 칸이 줄지어 있는 띠.'],
  covertape: ['커버 테이프', '캐리어 테이프의 칸 위를 덮어 봉하는 얇은 띠.'],
  reel: ['릴', '테이프를 감아 두는 둥근 틀.'],
  esd: ['정전기 방전(ESD)', '쌓인 정전기가 한순간에 흐르는 현상.'],
  mbb: ['방습 봉투', '습기가 거의 통하지 않는 포장 봉투.'],
  desiccant: ['건조제', '습기를 빨아들이는 재료.'],
  hic: ['습도 지시 카드', '색이 변해 봉투 안 습기를 알려 주는 카드.'],
  emboss: ['엠보스 방식', '띠를 볼록하게 성형해 부품이 들어갈 칸을 만드는 방식.'],
  punch: ['펀치 방식', '띠에 구멍을 뚫어 칸을 만들고 아래를 따로 막는 방식.'],
  sprocket: ['이송 구멍', '기계가 톱니를 걸어 테이프를 일정하게 보내는 둥근 구멍.'],
  peel: ['박리 강도', '커버 테이프를 떼어낼 때 필요한 힘.'],
  cavity: ['캐비티(부품 칸)', '캐리어 테이프에서 부품이 하나씩 들어가는 칸.'],
  pitch: ['피치', '칸이나 구멍이 되풀이되는 간격.'],
  leader: ['리더', '테이프 시작 부분의 부품 없는 여유 구간.'],
  trailer: ['트레일러', '테이프 끝 부분의 부품 없는 여유 구간.'],
  idm: ['종합 반도체 회사(IDM)', '설계와 생산을 모두 하는 회사.'],
  fabless: ['팹리스', '공장 없이 설계에 집중하는 회사.'],
  foundry: ['파운드리', '다른 회사가 설계한 칩을 만들어 주는 곳.'],
  osat: ['OSAT', '패키징과 테스트를 맡아 하는 회사.'],
};

const term = (key, label) => `<button type="button" class="term" data-term="${key}" aria-expanded="false">${label ?? GLOSSARY[key][0]}</button>`;

const spectrum = `
<figure>
<svg viewBox="0 0 600 130" role="img" aria-label="도체, 반도체, 부도체 비교">
  <rect class="box" x="10" y="20" width="180" height="90" rx="10"/>
  <rect class="box" x="210" y="20" width="180" height="90" rx="10"/>
  <rect class="box" x="410" y="20" width="180" height="90" rx="10"/>
  <text x="100" y="55">도체</text><text class="small" x="100" y="82">항상 잘 통함 (구리)</text>
  <text x="300" y="55">반도체</text><text class="small" x="300" y="82">조절 가능 (실리콘)</text>
  <text x="500" y="55">부도체</text><text class="small" x="500" y="82">거의 안 통함 (고무)</text>
</svg>
<figcaption>전기가 통하는 정도로 나눈 세 가지 물질</figcaption>
</figure>`;

const process = `
<figure>
<svg viewBox="0 0 600 150" role="img" aria-label="규석에서 웨이퍼까지 네 단계">
  <path class="shape" d="M20 95 L45 50 L70 65 L95 95 Z"/>
  <g class="shape"><circle cx="210" cy="80" r="16"/><circle cx="240" cy="85" r="13"/><circle cx="225" cy="62" r="14"/></g>
  <path class="shape" d="M375 35 L390 52 L390 95 Q375 105 360 95 L360 52 Z"/>
  <g class="stroke"><ellipse cx="535" cy="58" rx="42" ry="12"/><ellipse cx="535" cy="76" rx="42" ry="12"/><ellipse cx="535" cy="94" rx="42" ry="12"/></g>
  <text x="135" y="82">→</text><text x="300" y="82">→</text><text x="455" y="82">→</text>
  <text x="57" y="130">규석</text><text x="225" y="130">폴리실리콘</text><text x="375" y="130">잉곳</text><text x="535" y="130">웨이퍼</text>
</svg>
<figcaption>돌에서 거울 같은 원판이 되기까지</figcaption>
</figure>`;

// 장마다 끝에 붙는 용어 풀이 쪽과 퀴즈 쪽
const closingPages = (number, keys) => [
  {
    title: `${number}장 용어 풀이`,
    html: `<dl>${keys.map((key) => `<dt>${GLOSSARY[key][0]}</dt><dd>${GLOSSARY[key][1]}</dd>`).join('')}</dl>`,
  },
  {
    title: `${number}장 확인 퀴즈`,
    html: '<p>답을 누르면 바로 정답과 이유를 알려 드립니다.</p><div id="quiz"></div>',
  },
];

const chapterOne = [
  {
    title: '반도체란 무엇일까?',
    html: `
<p>스마트폰, 자동차, 냉장고, AI 서버에는 모두 반도체 칩이 들어 있습니다. 그런데 "반도체"는 원래 칩이 아니라 <strong>물질의 성질</strong>을 부르는 말입니다.</p>
<p>구리 같은 ${term('conductor')}는 전기가 잘 통하고, 고무 같은 ${term('insulator', '부도체')}는 거의 통하지 않습니다. ${term('semiconductor')}는 그 사이에 있으면서, <strong>사람이 원하는 대로 조절할 수 있는</strong> 물질입니다.</p>
${spectrum}
<div class="analogy"><strong>쉬운 비유 — 수도꼭지</strong><br>도체는 늘 물이 흐르는 뚫린 파이프, 부도체는 막힌 벽입니다. 반도체는 <strong>수도꼭지</strong>입니다. 필요할 때 열고, 필요 없을 때 잠글 수 있습니다.</div>
<p>"흐른다 / 안 흐른다"를 마음대로 바꿀 수 있으면 컴퓨터의 언어인 <strong>1과 0</strong>을 만들 수 있습니다. 이것이 반도체가 중요한 이유입니다.</p>`,
    sources: [
      ['NIST(미국 국립표준기술연구소): 반도체 용어집', 'https://www.nist.gov/semiconductors/semiconductor-glossary'],
      ['Wikipedia: 반도체', 'https://en.wikipedia.org/wiki/Semiconductor'],
      ['Wikipedia: 스위치로 쓰는 트랜지스터', 'https://en.wikipedia.org/wiki/Transistor'],
    ],
  },
  {
    title: '왜 하필 실리콘일까?',
    html: `
<p>반도체 재료는 여러 가지가 있지만 가장 많이 쓰는 것은 ${term('silicon', '실리콘')}입니다.</p>
<ul>
  <li><strong>흔합니다.</strong> 지구 겉껍질(지각)에서 산소 다음으로 많은 원소입니다.</li>
  <li><strong>보호막을 만들기 좋습니다.</strong> 산소와 만나면 전기가 통하지 않는 얇은 막(이산화규소)이 생겨 칩 속의 칸막이로 쓸 수 있습니다.</li>
  <li><strong>열에 비교적 잘 견딥니다.</strong> 초기에 쓰던 게르마늄보다 높은 온도에서도 잘 작동합니다.</li>
</ul>
<h2>성질을 바꾸는 요리법, 도핑</h2>
<p>아주 순수한 실리콘은 전기가 잘 통하지 않습니다. 여기에 다른 원소를 조금 넣는 것이 ${term('doping')}입니다. 인(P)이나 비소(As)를 넣으면 전자가 남는 <strong>N형</strong>, 붕소(B)를 넣으면 전자의 빈자리가 생기는 <strong>P형</strong>이 됩니다.</p>
<p>N형과 P형을 알맞게 배치하면 전기로 켜고 끄는 스위치, ${term('transistor')}를 만들 수 있습니다.</p>
<div class="analogy"><strong>쉬운 비유 — 국의 간</strong><br>맹물에 소금을 아주 조금 넣으면 맛이 확 달라지듯, 실리콘도 아주 적은 양의 원소로 성질이 크게 달라집니다. 대신 양을 정확히 맞춰야 합니다.</div>`,
    sources: [
      ['영국 왕립화학회: 실리콘', 'https://periodic-table.rsc.org/element/14/silicon'],
      ['미국 컴퓨터역사박물관: 실리콘 트랜지스터와 온도', 'https://www.computerhistory.org/siliconengine/silicon-transistors-offer-superior-operating-characteristics/'],
      ['Wikipedia: 이산화규소 절연막', 'https://en.wikipedia.org/wiki/Silicon_dioxide'],
      ['HyperPhysics(조지아주립대): 도핑', 'https://hyperphysics.gsu.edu/hbase/Solids/dope.html'],
    ],
  },
  {
    title: '모래에서 웨이퍼까지',
    html: `
<p>흔히 "반도체는 모래로 만든다"고 합니다. 모래의 주성분과 같은 <strong>이산화규소</strong>가 출발점이라는 뜻입니다. 다만 반도체용으로는 아무 모래나 쓰지 않고, 순도가 높은 <strong>규석</strong>을 골라 씁니다.</p>
${process}
<ol class="steps">
  <li><strong>산소 떼어내기</strong> — 규석을 탄소와 함께 전기로에서 아주 뜨겁게 가열하면 순도 약 98~99%의 금속 실리콘이 됩니다.</li>
  <li><strong>불순물 걸러내기</strong> — 트리클로로실란이라는 액체로 바꿔 증류(끓였다가 다시 모으기)로 불순물을 걸러낸 뒤, 뜨겁게 달군 실리콘 막대에 다시 고체로 쌓으면 ${term('polysilicon')}이 됩니다. 반도체용은 99.999999999%(9가 11개) 수준까지 정제합니다.</li>
  <li><strong>결정 키우기</strong> — 폴리실리콘을 약 1,414℃ 이상에서 녹이고, 작은 씨앗 결정을 담갔다가 돌리면서 천천히 끌어올리면 ${term('ingot')}이 됩니다. 이 방법을 <em>초크랄스키법</em>이라고 합니다.</li>
  <li><strong>얇게 자르고 닦기</strong> — 잉곳을 톱으로 얇게 자른 뒤, 갈아 내고 약품으로 다듬고 거울처럼 연마하면 ${term('wafer')}가 완성됩니다.</li>
</ol>
<figure class="photo">
  <img src="assets/photos/ingot.jpg" alt="전시대 위의 실리콘 잉곳" loading="lazy">
  <figcaption>전시된 잉곳 — 가운데 끝이 뾰족한 검은 원기둥입니다<br><span class="credit">사진: ArticCynda, <a href="https://commons.wikimedia.org/wiki/File:Monocrystalline_silicon_ingot.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">CC0</a> (크기를 줄임)</span></figcaption>
</figure>
<figure class="photo">
  <img src="assets/photos/wafer.jpg" alt="무지갯빛이 도는 12인치 웨이퍼" loading="lazy">
  <figcaption>12인치 웨이퍼 — 회로를 새긴 뒤의 모습이라 작은 네모가 가득합니다<br><span class="credit">사진: Peellden, <a href="https://commons.wikimedia.org/wiki/File:12-inch_silicon_wafer.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a> (크기를 줄임)</span></figcaption>
</figure>
<p>지름 300mm(12인치) 웨이퍼의 일반적인 두께는 약 0.775mm입니다. 이 원판 하나에 ${term('die', '다이')} 여러 개를 한꺼번에 만듭니다.</p>
<div class="analogy"><strong>숫자로 느껴 보기</strong><br>순도 99.999999999%를 단순히 계산하면, <strong>1,000억</strong> 가운데 불순물이 1 정도라는 뜻입니다.</div>`,
    sources: [
      ['Shin-Etsu: 원료 규석과 11N 폴리실리콘', 'https://www.shinetsu.co.jp/en/products/electronics-materials/silicon-wafers/'],
      ['WACKER: 폴리실리콘 정제 과정', 'https://www.wacker.com/cms/en-us/products/insights/pure-purer-wacker-poly.html'],
      ['SUMCO: 잉곳과 웨이퍼 제조 공정', 'https://www.sumcosi.com/english/products/process/'],
      ['영국 왕립화학회: 실리콘의 녹는점', 'https://periodic-table.rsc.org/element/14/silicon'],
      ['Wikipedia: 초크랄스키법', 'https://en.wikipedia.org/wiki/Czochralski_method'],
      ['Wikipedia: 웨이퍼 두께와 다이 자르기', 'https://en.wikipedia.org/wiki/Wafer_(electronics)'],
    ],
  },
  ...closingPages(1, ['conductor', 'insulator', 'semiconductor', 'silicon', 'doping', 'transistor', 'polysilicon', 'ingot', 'wafer', 'die']),
];

const quizOne = [
  { question: '반도체의 가장 중요한 특징은?', choices: ['전기가 항상 잘 통한다', '전기가 통하는 정도를 조절할 수 있다', '전기가 전혀 통하지 않는다'], answer: 1,
    reason: '조절할 수 있어서 1과 0을 만드는 스위치가 됩니다.' },
  { question: '순수한 실리콘에 다른 원소를 조금 넣는 일은?', choices: ['도핑', '연마', '증류'], answer: 0,
    reason: '도핑으로 N형과 P형 실리콘을 만듭니다.' },
  { question: '웨이퍼를 만드는 순서로 맞는 것은?', choices: ['잉곳 → 폴리실리콘 → 웨이퍼', '폴리실리콘 → 웨이퍼 → 잉곳', '폴리실리콘 → 잉곳 → 웨이퍼'], answer: 2,
    reason: '정제한 폴리실리콘을 녹여 잉곳을 키우고, 얇게 잘라 웨이퍼를 만듭니다.' },
];

// 삼성전자 반도체의 공정 해설 (주소가 길어 한곳에 모아 둔다)
const SAMSUNG = 'https://semiconductor.samsung.com/kr/support/tools-resources/fabrication-process/';
const SAMSUNG_NEWS = 'https://news.samsungsemiconductor.com/kr/';

// 감광액 바르기 → 빛 쬐기 → 현상 → 식각을 옆에서 본 단면
const layers = (x, { resistGap, oxideGap }) => {
  const layer = (y, height, className, gap, opacity = 1) => (gap
    ? [[x, 45], [x + 85, 45]] : [[x, 130]]
  ).map(([left, width]) => `<rect class="${className}" x="${left}" y="${y}" width="${width}" height="${height}" opacity="${opacity}"/>`).join('');
  return layer(95, 20, 'shape', false, 0.35) + layer(81, 14, 'shape', oxideGap) + layer(63, 18, 'box', resistGap);
};

const patterning = `
<figure>
<svg viewBox="0 0 600 150" role="img" aria-label="감광액 바르기, 빛 쬐기, 현상, 식각을 옆에서 본 그림">
  ${layers(10, {})}
  ${layers(160, {})}<rect class="shape" x="160" y="24" width="45" height="7"/><rect class="shape" x="245" y="24" width="45" height="7"/><text x="225" y="50">↓↓</text>
  ${layers(310, { resistGap: true })}
  ${layers(460, { resistGap: true, oxideGap: true })}
  <text x="75" y="140">① 바르기</text><text x="225" y="140">② 빛 쬐기</text><text x="375" y="140">③ 현상</text><text x="525" y="140">④ 식각</text>
</svg>
<figcaption>위에서부터 감광액(테두리가 있는 층), 산화막, 실리콘</figcaption>
</figure>`;

const chapterTwo = [
  {
    title: '8대 공정 한눈에 보기',
    html: `
<p>1장에서 만든 ${term('wafer')}는 아직 아무것도 그려지지 않은 원판입니다. 이 위에 회로를 만들고 칩으로 완성하는 과정을 흔히 <strong>8대 공정</strong>으로 나누어 설명합니다.</p>
<ol class="steps">
  <li><strong>웨이퍼 제조</strong> — 바탕이 되는 원판 만들기 (1장)</li>
  <li><strong>산화</strong> — 표면에 보호막 입히기</li>
  <li><strong>포토</strong> — 빛으로 회로 밑그림 그리기</li>
  <li><strong>식각</strong> — 필요 없는 부분 깎아내기</li>
  <li><strong>증착·이온 주입</strong> — 얇은 막을 쌓고 전기 성질 넣기</li>
  <li><strong>금속 배선</strong> — 전기 신호가 다닐 길 잇기</li>
  <li><strong>EDS</strong> — 칩마다 전기 검사하기</li>
  <li><strong>패키징</strong> — 잘라서 보호하고 연결하기</li>
</ol>
<p>한 번씩만 하고 끝나는 것이 아닙니다. 막을 입히고, 그리고, 깎고, 씻는 일을 <strong>여러 번 반복</strong>하며 회로를 층층이 쌓아 올립니다.</p>
<div class="analogy"><strong>쉬운 비유 — 아파트 짓기</strong><br>아파트를 1층부터 한 층씩 올리듯, 칩도 아래층 회로를 만든 뒤 그 위에 다음 층을 올립니다.</div>`,
    sources: [
      ['삼성전자 반도체: 8대 공정 한눈에 보기', `${SAMSUNG}semiconductor-encyclopedia-the-eight-essential-semiconductor-fabrication-processes-at-a-glance/`],
    ],
  },
  {
    title: '산화와 포토: 보호막을 입히고 밑그림 그리기',
    html: `
<h2>산화 — 보호막 입히기</h2>
<p>800~1,200℃의 뜨거운 환경에서 웨이퍼에 산소나 수증기를 보내면 표면에 ${term('oxide')}이 생깁니다. 이 막은 오염 물질로부터 웨이퍼를 지키고, 회로끼리 합선되지 않게 갈라 놓습니다.</p>
<h2>포토 — 빛으로 밑그림 그리기</h2>
<ol class="steps">
  <li><strong>바르기</strong> — 빛에 반응하는 액체인 ${term('photoresist')}을 웨이퍼에 얇게 바릅니다.</li>
  <li><strong>빛 쬐기</strong> — 회로 모양이 담긴 ${term('mask')}를 거쳐 빛을 비춥니다. 이 일을 ${term('exposure')}이라고 합니다.</li>
  <li><strong>현상</strong> — 약품으로 감광액의 일부를 녹여 내면 회로 모양이 남습니다. 감광액 종류에 따라 빛을 받은 곳이 없어지기도 하고, 남기도 합니다.</li>
</ol>
<figure class="photo">
  <img src="assets/photos/photomask.jpg" alt="검은 틀의 포토마스크" loading="lazy">
  <figcaption>포토마스크 — 유리판에 회로 밑그림이 담겨 있습니다<br><span class="credit">사진: Peellden, <a href="https://commons.wikimedia.org/wiki/File:Semiconductor_photomask.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a> (크기를 줄임)</span></figcaption>
</figure>
<p>더 가는 선을 그리려고 파장이 아주 짧은 빛인 <strong>EUV(극자외선)</strong>를 쓰기도 합니다.</p>
<div class="analogy"><strong>쉬운 비유 — 그림자 놀이</strong><br>손 모양대로 벽에 그림자가 생기듯, 마스크의 모양대로 빛이 닿는 곳과 닿지 않는 곳이 나뉩니다.</div>`,
    sources: [
      ['삼성전자 반도체 뉴스룸: 산화공정', `${SAMSUNG_NEWS}%EB%B0%98%EB%8F%84%EC%B2%B4-8%EB%8C%80-%EA%B3%B5%EC%A0%95-2%ED%83%84-%EC%9B%A8%EC%9D%B4%ED%8D%BC-%ED%91%9C%EB%A9%B4%EC%9D%84-%EB%B3%B4%ED%98%B8%ED%95%98%EB%8A%94-%EC%82%B0%ED%99%94%EA%B3%B5%EC%A0%95/`],
      ['삼성전자 반도체: 포토공정', `${SAMSUNG}eight-essential-semiconductor-fabrication-processes-part-4-photolithography-laying-the-blueprint/`],
      ['Wikipedia(영어): EUV 노광', 'https://en.wikipedia.org/wiki/Extreme_ultraviolet_lithography'],
    ],
  },
  {
    title: '식각, 증착, 이온 주입: 깎고, 쌓고, 넣기',
    html: `
<h2>식각 — 깎아내기</h2>
<p>${term('etching')}은 남은 감광액을 가리개 삼아, 가려지지 않은 부분을 벗겨 내는 일입니다.</p>
${patterning}
<p>용액을 쓰는 <strong>습식</strong>과 반응성 기체·이온을 쓰는 <strong>건식</strong>이 있습니다. 건식은 비용이 더 들지만, 회로가 가늘어지면서 쓰임이 늘었습니다.</p>
<h2>증착 — 얇은 막 쌓기</h2>
<p>${term('deposition')}은 1㎛(1,000분의 1mm)보다 얇은 막을 웨이퍼에 입히는 일입니다. 기체의 화학 반응을 이용하는 방법(CVD)과, 화학 반응 없이 물질을 붙이는 방법(PVD)이 있습니다.</p>
<h2>이온 주입 — 전기 성질 넣기</h2>
<p>1장에서 본 도핑을 실제로 하는 방법 중 하나가 ${term('implant')}입니다. 인, 비소, 붕소 같은 원소를 이온 상태로 만들어 원하는 깊이까지 넣습니다.</p>`,
    sources: [
      ['삼성전자 반도체: 식각공정', `${SAMSUNG}eight-essential-semiconductor-fabrication-processes-part-5-etching-a-circuit-pattern/`],
      ['삼성전자 반도체 뉴스룸: 증착과 이온 주입', `${SAMSUNG_NEWS}%EB%B0%98%EB%8F%84%EC%B2%B4-8%EB%8C%80-%EA%B3%B5%EC%A0%95-6%ED%83%84-%EB%B0%98%EB%8F%84%EC%B2%B4%EC%97%90-%EC%A0%84%EA%B8%B0%EC%A0%81-%ED%8A%B9%EC%84%B1%EC%9D%84-%EC%9E%85%ED%9E%88%EB%8B%A4/`],
    ],
  },
  {
    title: '배선, 검사, 포장: 칩으로 완성하기',
    html: `
<h2>금속 배선 — 길 잇기</h2>
<p>웨이퍼에 만든 수많은 부품은 서로 이어져야 일을 합니다. ${term('interconnect')}은 전기 신호가 다닐 금속 길을 까는 일입니다. 알루미늄, 티타늄, 텅스텐 등을 쓰며, 알루미늄보다 전기가 잘 통하는 구리도 씁니다.</p>
<h2>EDS — 칩마다 검사하기</h2>
<p>아직 자르지 않은 웨이퍼에 바늘이 달린 장치를 대고 칩 하나하나를 전기로 검사하는 것이 ${term('eds')}입니다. 고칠 수 있는 칩은 고치고, 고칠 수 없는 칩은 다음 단계에서 뺍니다.</p>
<div class="analogy"><strong>숫자로 느껴 보기 — 수율</strong><br>웨이퍼 한 장에 칩 자리가 500개인데 좋은 칩이 450개라면 ${term('yield')}은 90%입니다. (이해를 돕기 위한 가상의 숫자입니다.)</div>
<h2>패키징 — 자르고 포장하기</h2>
<p>웨이퍼를 낱개의 ${term('die', '다이')}로 자른 뒤 ${term('packaging')}을 합니다. 칩을 바깥 환경으로부터 보호하고, 바깥과 신호를 주고받을 수 있게 연결합니다. 자세한 내용은 4장에서 다룹니다.</p>`,
    sources: [
      ['삼성전자 반도체: 금속 배선 공정', `${SAMSUNG}eight-essential-semiconductor-fabrication-processes-part-7-metal-interconnects-electrical-highways/`],
      ['Wikipedia(영어): 구리 배선', 'https://en.wikipedia.org/wiki/Copper_interconnects'],
      ['삼성전자 반도체: EDS공정', `${SAMSUNG}eight-essential-semiconductor-fabrication-processes-part-8-eds-electrical-die-sorting-for-the-perfect-chips/`],
      ['삼성전자 반도체: 패키징 공정', `${SAMSUNG}eight-essential-semiconductor-fabrication-processes-part-9-packaging-to-protect-the-chips-from-external-elements/`],
    ],
  },
  ...closingPages(2, ['oxide', 'photoresist', 'mask', 'exposure', 'etching', 'deposition', 'implant', 'interconnect', 'eds', 'yield', 'packaging']),
];

const quizTwo = [
  { question: '빛을 이용해 회로 밑그림을 그리는 공정은?', choices: ['식각', '포토', '증착'], answer: 1,
    reason: '감광액을 바르고 마스크를 거쳐 빛을 비춘 뒤 현상합니다.' },
  { question: '식각 공정이 하는 일은?', choices: ['필요 없는 부분을 깎아낸다', '얇은 막을 새로 입힌다', '칩을 포장한다'], answer: 0,
    reason: '남은 감광액이 가리지 않은 부분을 벗겨 냅니다.' },
  { question: '웨이퍼 한 장에서 좋은 칩이 나온 비율을 무엇이라 할까?', choices: ['순도', '도핑', '수율'], answer: 2,
    reason: '수율이 높을수록 같은 웨이퍼에서 쓸 수 있는 칩이 많습니다.' },
];

// HBM을 옆에서 본 그림: 바닥판(인터포저) 위에 GPU와 쌓은 D램
const hbmFigure = `
<figure>
<svg viewBox="0 0 600 180" role="img" aria-label="바닥판 위에 GPU와, D램을 여러 층 쌓은 HBM이 나란히 놓인 그림">
  <rect class="box" x="40" y="125" width="520" height="20"/>
  <rect class="box" x="80" y="75" width="190" height="50"/>
  <rect class="box" x="340" y="105" width="180" height="20"/>
  <rect class="box" x="340" y="85" width="180" height="20"/>
  <rect class="box" x="340" y="65" width="180" height="20"/>
  <rect class="box" x="340" y="45" width="180" height="20"/>
  <path class="stroke" d="M380 45V125 M430 45V125 M480 45V125"/>
  <text x="175" y="105">GPU(계산)</text><text x="430" y="30">HBM = 쌓은 D램</text><text x="300" y="168">바닥판(인터포저) · 세로선은 TSV</text>
</svg>
<figcaption>계산하는 칩 바로 옆에 메모리를 층층이 쌓아 둔 모습 (층수는 단순하게 그렸습니다)</figcaption>
</figure>`;

const chapterThree = [
  {
    title: '메모리 반도체란?',
    html: `
<p>반도체 칩은 하는 일에 따라 크게 나누어 볼 수 있습니다. <strong>계산하는 칩</strong>(CPU, GPU 등)과 <strong>기억하는 칩</strong>, 즉 ${term('memory')}입니다. Samsung, SK hynix, Micron은 메모리를 만드는 대표적인 회사들입니다.</p>
<p>이 장에서는 자주 듣는 세 이름을 살펴봅니다.</p>
<ul>
  <li><strong>DRAM(D램)</strong> — 빠르지만 전원을 끄면 지워지는 작업 공간</li>
  <li><strong>NAND(낸드플래시)</strong> — 전원을 꺼도 남는 저장 공간</li>
  <li><strong>HBM</strong> — D램을 높이 쌓아 한 번에 많이 주고받게 만든 것</li>
</ul>
<div class="analogy"><strong>쉬운 비유 — 책상과 서랍</strong><br>D램은 <strong>책상 위</strong>입니다. 펼쳐 놓고 바로 일하지만 자리를 뜨면 치워집니다. 낸드는 <strong>서랍</strong>입니다. 꺼내는 데 시간이 걸리지만 넣어 둔 것이 그대로 남습니다.</div>`,
    sources: [
      ['SK hynix 뉴스룸: D램과 낸드플래시의 차이', 'https://news.skhynix.co.kr/dram-and-nand-flash/'],
      ['삼성전자 반도체: AI 반도체와 HBM', 'https://semiconductor.samsung.com/kr/news-events/tech-blog/part-1-the-evolution-of-ai-and-ai-chips-and-the-hbm-that-powers-them/'],
    ],
  },
  {
    title: 'DRAM: 빠른 작업 공간',
    html: `
<p>${term('dram')}의 기억 칸 하나는 <strong>${term('transistor')} 1개와 ${term('capacitor')} 1개</strong>로 되어 있습니다. 커패시터에 전하가 차 있는지 비어 있는지로 1과 0을 구분합니다.</p>
<p>그런데 커패시터에 담긴 전하는 조금씩 새어 나갑니다. 그래서 지워지기 전에 주기적으로 다시 채워 줘야 하는데, 이것을 ${term('refresh')}라고 합니다. 전원을 끄면 내용이 사라지므로 ${term('volatile')} 메모리라고 부릅니다.</p>
<p>대신 읽고 쓰는 속도가 낸드보다 훨씬 빨라, 컴퓨터와 스마트폰이 지금 하는 일을 올려 두는 <strong>주기억장치</strong>로 씁니다.</p>
<figure class="photo">
  <img src="assets/photos/dram-module.jpg" alt="포장 용기에 담긴 D램 모듈 두 개" loading="lazy">
  <figcaption>D램 모듈 두 개 — 초록 기판 위의 검은 네모가 칩입니다<br><span class="credit">사진: Dsimic, <a href="https://commons.wikimedia.org/wiki/File:Two_8_GB_DDR4-2133_ECC_1.2_V_RDIMMs.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> (크기를 줄임)</span></figcaption>
</figure>
<div class="analogy"><strong>쉬운 비유 — 구멍 난 물컵</strong><br>물(전하)이 조금씩 새는 컵이라 계속 다시 채워 줘야 "가득 참"을 기억할 수 있습니다.</div>`,
    sources: [
      ['SK hynix 뉴스룸: D램과 낸드플래시의 차이', 'https://news.skhynix.co.kr/dram-and-nand-flash/'],
      ['Wikipedia(영어): D램', 'https://en.wikipedia.org/wiki/Dynamic_random-access_memory'],
    ],
  },
  {
    title: 'NAND: 꺼도 남는 저장 공간',
    html: `
<p>${term('nand')}는 기억 칸 하나가 <strong>트랜지스터 1개</strong>입니다. 트랜지스터 안에 전자를 가두어 두는 방이 있어, 전원을 꺼도 내용이 남습니다. 그래서 ${term('volatile', '비휘발성')} 메모리라고 하며 스마트폰, USB 메모리, SSD에 씁니다.</p>
<h2>한 칸에 몇 비트를 담을까</h2>
<p>한 칸에 1비트를 담으면 SLC, 2비트는 MLC, 3비트는 TLC, 4비트는 QLC라고 부릅니다. 많이 담을수록 같은 크기에 더 많이 저장하지만, 대체로 느려지고 수명이 짧아집니다.</p>
<h2>위로 쌓기 — 3D 낸드</h2>
<p>옆으로 칸을 늘리기 어려워지자 칸을 <strong>위로 여러 층</strong> 쌓는 ${term('nand3d')}가 쓰입니다.</p>
<div class="analogy"><strong>쉬운 비유 — 아파트</strong><br>땅이 좁으면 건물을 높이 올리듯, 저장 칸을 층층이 올려 용량을 늘립니다.</div>`,
    sources: [
      ['삼성전자 반도체: 플래시 메모리', 'https://semiconductor.samsung.com/kr/support/tools-resources/dictionary/semiconductor-glossary-flash-memory/'],
      ['SK hynix 뉴스룸: D램과 낸드플래시의 차이', 'https://news.skhynix.co.kr/dram-and-nand-flash/'],
      ['Wikipedia(영어): 플래시 메모리', 'https://en.wikipedia.org/wiki/Flash_memory'],
    ],
  },
  {
    title: 'HBM: 높이 쌓은 D램',
    html: `
<p>AI 계산을 하는 GPU는 한꺼번에 많은 데이터를 받아야 합니다. 계산이 빨라도 데이터가 늦게 오면 기다리게 됩니다. 이 문제를 줄이려고 만든 것이 ${term('hbm')}입니다.</p>
${hbmFigure}
<ol class="steps">
  <li><strong>쌓기</strong> — D램 ${term('die', '다이')} 여러 개를 위로 쌓습니다.</li>
  <li><strong>뚫어 잇기</strong> — 칩을 관통하는 전극인 ${term('tsv')}로 층끼리 연결합니다.</li>
  <li><strong>가까이 두기</strong> — ${term('interposer')} 같은 연결 기술로 GPU 옆에, 하나의 ${term('packaging', '패키지')} 안에 둡니다.</li>
</ol>
<p>핵심은 <strong>데이터가 다니는 길이 많다</strong>는 점입니다. 삼성전자 자료 기준으로 HBM3E는 1,024개, 다음 세대인 HBM4는 2,048개입니다.</p>
<div class="analogy"><strong>쉬운 비유 — 고속도로 차선</strong><br>차 한 대를 더 빨리 달리게 하는 대신, 차선을 아주 많이 늘려 한 번에 많이 지나가게 합니다.</div>`,
    sources: [
      ['삼성전자 반도체: HBM 제품 소개', 'https://semiconductor.samsung.com/kr/dram/hbm/'],
      ['삼성전자 반도체: AI 반도체와 HBM', 'https://semiconductor.samsung.com/kr/news-events/tech-blog/part-1-the-evolution-of-ai-and-ai-chips-and-the-hbm-that-powers-them/'],
      ['SK hynix 뉴스룸: AI와 HBM', 'https://news.skhynix.co.kr/jeonginseong-column-ai-2/'],
    ],
  },
  ...closingPages(3, ['memory', 'dram', 'nand', 'capacitor', 'refresh', 'volatile', 'nand3d', 'hbm', 'tsv', 'interposer']),
];

const quizThree = [
  { question: '전원을 끄면 내용이 사라지는 메모리는?', choices: ['DRAM', 'NAND', '둘 다 남는다'], answer: 0,
    reason: 'D램은 휘발성, 낸드는 비휘발성입니다.' },
  { question: 'DRAM에 "리프레시"가 필요한 이유는?', choices: ['화면을 새로 그리려고', '커패시터의 전하가 새어 나가서', '저장 용량을 늘리려고'], answer: 1,
    reason: '새기 전에 주기적으로 다시 채워 줍니다.' },
  { question: 'HBM을 가장 잘 설명한 것은?', choices: ['낸드를 작게 만든 것', '계산을 대신하는 칩', 'D램을 쌓아 데이터 길을 늘린 것'], answer: 2,
    reason: '쌓은 D램을 TSV로 잇고 GPU 가까이에 둡니다.' },
];

const HYNIX = 'https://news.skhynix.co.kr/';
const WIKI = 'https://en.wikipedia.org/wiki/';
const TI_PACKING = ['Texas Instruments(영어 PDF): 반도체 포장 방법', 'https://www.ti.com/lit/an/szza021c/szza021c.pdf'];

const chapterFour = [
  {
    title: '패키징: 칩에 옷과 다리 달기',
    html: `
<p>웨이퍼 위의 ${term('die', '다이')}는 아주 얇고 약합니다. ${term('packaging')}은 이 칩을 <strong>보호</strong>하고, 바깥 기판과 <strong>전기로 연결</strong>하는 일입니다.</p>
<figure class="photo">
  <img src="assets/photos/die.jpg" alt="금색 받침 가운데에 놓인 작은 다이" loading="lazy">
  <figcaption>뚜껑을 연 옛날 칩 — 가운데 작은 네모가 다이입니다<br><span class="credit">사진: Analogdesigner, <a href="https://commons.wikimedia.org/wiki/File:Fairchild_uA741_opamp_6920.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> (크기를 줄임)</span></figcaption>
</figure>
<ol class="steps">
  <li><strong>뒷면 갈기</strong> — 웨이퍼를 원하는 두께가 될 때까지 갈아 냅니다.</li>
  <li><strong>자르기</strong> — 톱날이나 레이저로 칩을 하나씩 나눕니다. 이것이 ${term('dicing')}입니다.</li>
  <li><strong>붙이기</strong> — 칩을 받침(기판이나 리드프레임)에 접착제로 붙이는 ${term('dieattach')}를 합니다.</li>
  <li><strong>연결하기</strong> — 칩과 받침을 전기로 잇습니다.</li>
  <li><strong>감싸기</strong> — 단단한 수지로 덮는 ${term('molding')}으로 충격과 화학 물질을 막습니다.</li>
  <li><strong>마무리</strong> — 제품 정보를 새기고, 필요한 경우 바깥과 닿는 작은 납땜 구슬(솔더볼)을 붙입니다.</li>
</ol>
<p>제품 종류에 따라 순서와 방법은 달라집니다.</p>`,
    sources: [
      ['SK hynix 뉴스룸: 컨벤셔널 패키지 공정', `${HYNIX}seominsuk-column-types-of-packages-6/`],
    ],
  },
  {
    title: '연결 방식: 와이어 본딩과 플립칩',
    html: `
<h2>와이어 본딩 — 가는 금속선으로 잇기</h2>
<p>${term('wirebond')}은 칩의 연결 자리와 받침을 아주 가는 금속선으로 잇는 방법입니다. 금선을 많이 씁니다.</p>
<figure class="photo">
  <img src="assets/photos/wire-bonding.jpg" alt="칩 가장자리를 금선으로 이은 모습" loading="lazy">
  <figcaption>와이어 본딩 — 칩 가장자리에서 금색 선이 뻗어 있습니다<br><span class="credit">사진: Ashkananisi7, <a href="https://commons.wikimedia.org/wiki/File:The_bonding_wire_of_a_typical_chip..jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> (크기를 줄임)</span></figcaption>
</figure>
<h2>플립칩 — 뒤집어서 바로 붙이기</h2>
<p>${term('flipchip')}은 칩 표면에 작은 돌기(범프)를 만들고, 칩을 뒤집어 받침에 바로 붙입니다. 전기가 가는 길이 짧아져 빠른 동작에 유리합니다.</p>
<div class="analogy"><strong>쉬운 비유 — 전선과 콘센트</strong><br>와이어 본딩은 긴 전선을 한 가닥씩 꽂는 것, 플립칩은 플러그를 콘센트에 바로 끼우는 것과 비슷합니다.</div>`,
    sources: [
      ['SK hynix 뉴스룸: 와이어 본딩', `${HYNIX}wire-bonding/`],
      ['SK hynix 뉴스룸: 패키징의 연결 기술', `${HYNIX}interconnection-for-advanced-packaging/`],
      ['SK hynix 뉴스룸: 반도체 패키지의 종류', `${HYNIX}seominsuk-column-types-of-packages-1/`],
    ],
  },
  {
    title: '테스트: 내보내기 전에 확인하기',
    html: `
<p>검사는 한 번으로 끝나지 않습니다. 2장에서 본 ${term('eds')}가 <strong>자르기 전</strong> 검사라면, ${term('pkgtest')}는 <strong>포장을 마친 뒤</strong> 전기 기능과 동작을 마지막으로 확인합니다.</p>
<p>전자 부품에는 높은 온도에서(때로는 전압도 높여) 미리 작동시켜, 일찍 고장 날 것을 걸러내는 ${term('burnin')}을 하기도 합니다.</p>
<div class="analogy"><strong>쉬운 비유 — 새 신발 길들이기 검사</strong><br>손님에게 보내기 전에 일부러 힘든 조건에서 써 보아, 약한 것은 미리 드러나게 합니다.</div>`,
    sources: [
      ['SK hynix 뉴스룸: 패키징 순서와 최종 검사', `${HYNIX}hyschool_30/`],
      ['Wikipedia(영어): 번인', `${WIKI}Burn-in`],
    ],
  },
  ...closingPages(4, ['packaging', 'dicing', 'dieattach', 'wirebond', 'flipchip', 'molding', 'pkgtest', 'burnin']),
];

const quizFour = [
  { question: '웨이퍼를 낱개의 칩으로 나누는 일은?', choices: ['몰딩', '다이싱', '도핑'], answer: 1, reason: '톱날이나 레이저로 자릅니다.' },
  { question: '칩을 뒤집어 돌기로 바로 붙이는 방법은?', choices: ['플립칩', '와이어 본딩', '식각'], answer: 0, reason: '전기가 가는 길이 짧아집니다.' },
  { question: '패키지 테스트는 언제 할까?', choices: ['웨이퍼를 만들기 전', '회로를 그리기 전', '포장을 마친 뒤'], answer: 2, reason: '완성된 제품의 기능을 마지막으로 확인합니다.' },
];

// 담는 방법 세 가지를 위에서 본 그림
const packingFigure = `
<figure>
<svg viewBox="0 0 600 150" role="img" aria-label="스틱, 트레이, 테이프와 릴">
  <rect class="box" x="20" y="55" width="160" height="34" rx="6"/>
  <path class="shape" d="M32 62h26v20H32z M66 62h26v20H66z M100 62h26v20h-26z M134 62h26v20h-26z"/>
  <rect class="box" x="220" y="25" width="160" height="90" rx="6"/>
  <path class="shape" d="M235 38h30v26h-30z M285 38h30v26h-30z M335 38h30v26h-30z M235 76h30v26h-30z M285 76h30v26h-30z M335 76h30v26h-30z"/>
  <circle class="box" cx="485" cy="70" r="48"/><circle class="stroke" cx="485" cy="70" r="14"/>
  <path class="stroke" d="M485 118H575"/>
  <text x="100" y="140">스틱(튜브)</text><text x="300" y="140">트레이</text><text x="500" y="140">테이프 &amp; 릴</text>
</svg>
<figcaption>반도체를 담는 대표적인 세 가지 방법 (단순하게 그렸습니다)</figcaption>
</figure>`;

// 두 가지 캐리어 테이프를 옆에서 본 그림 (직접 그린 개념도)
const tapeFigure = `
<figure>
<svg viewBox="0 0 600 140" role="img" aria-label="엠보스 방식과 펀치 방식의 단면 비교">
  <path class="stroke" d="M30 45H60V90H120V45H170V90H230V45H270"/>
  <path class="stroke" d="M30 36H270"/>
  <rect class="shape" x="68" y="62" width="44" height="24"/><rect class="shape" x="178" y="62" width="44" height="24"/>
  <path class="box" d="M330 45H360V90H330Z M420 45H470V90H420Z M530 45H570V90H530Z"/>
  <path class="stroke" d="M330 36H570 M330 98H570"/>
  <rect class="shape" x="368" y="62" width="44" height="24"/><rect class="shape" x="478" y="62" width="44" height="24"/>
  <text x="150" y="125">엠보스: 눌러서 만든 칸</text><text x="450" y="125">펀치: 뚫고 아래를 막은 칸</text>
</svg>
<figcaption>옆에서 본 모습 (이해를 돕는 개념도이며 규격 도면이 아닙니다)</figcaption>
</figure>`;

const EIA_SOURCES = [['EIA-481-F 표준 판매 안내 (원문은 유료)', 'https://www.dinmedia.de/en/standard/eia-481-f/346304094']];
const EIA_NOTE = '<p class="note">EIA-481-F의 요점을 직접 풀어 쓴 것입니다. 치수·허용오차·시험값은 싣지 않았으니, 실제 업무에는 정식으로 구입한 원문의 최신판을 확인하세요.</p>';

// 테이프 개념도 (직접 그림, 실제 비율 아님): 위에서 본 모습, 옆에서 자른 모습, 구부린 모습
const dimH = (x1, x2, y) => `<path class="stroke" d="M${x1} ${y}H${x2} M${x1} ${y - 6}v12 M${x2} ${y - 6}v12"/>`;
const dimV = (x, y1, y2) => `<path class="stroke" d="M${x} ${y1}V${y2} M${x - 6} ${y1}h12 M${x - 6} ${y2}h12"/>`;
const guide = (d) => `<path class="stroke" stroke-dasharray="4 4" opacity="0.6" d="${d}"/>`;

const tapeTopFigure = `
<figure>
<svg viewBox="0 0 600 320" role="img" aria-label="캐리어 테이프를 위에서 본 개념도: W, P0, P1, P2, F, E1, D0, D1, A0, B0, S1">
  <rect class="box" x="55" y="45" width="475" height="220"/>
  ${[100, 180, 260, 340, 420, 500].map((x) => `<circle class="stroke" cx="${x}" cy="80" r="11"/>`).join('')}
  ${[220, 350, 480].map((x) => `<rect class="shape" x="${x - 35}" y="125" width="70" height="90" opacity="0.35"/><circle class="stroke" cx="${x}" cy="170" r="7"/>`).join('')}
  ${guide('M40 45H55 M40 80H89 M530 45H575 M530 265H575 M260 25V69 M340 25V69 M180 91V108 M220 108V163 M145 170H213 M350 177V292 M480 177V292 M315 215V238 M385 215V238')}
  ${dimH(260, 340, 28)}<text x="300" y="18">P0</text>
  <path class="stroke" d="M507 71L528 34"/><text x="536" y="28">D0</text>
  ${dimV(562, 45, 265)}<text x="584" y="160">W</text>
  ${dimV(42, 45, 80)}<text x="20" y="68">E1</text>
  ${dimV(150, 80, 170)}<text x="134" y="132">F</text>
  ${dimH(180, 220, 108)}<text x="162" y="113">P2</text>
  ${dimV(400, 125, 215)}<text x="418" y="175">B0</text>
  <path class="stroke" d="M485 165L505 147"/><text x="512" y="143">D1</text>
  ${dimH(315, 385, 235)}<text x="350" y="255">A0</text>
  ${dimV(285, 215, 265)}<text x="301" y="245">S1</text>
  ${dimH(350, 480, 288)}<text x="415" y="309">P1</text>
</svg>
<figcaption>① 위에서 본 모습 — 둥근 것이 이송 구멍, 네모가 부품 칸입니다</figcaption>
</figure>
<figure>
<svg viewBox="0 0 600 140" role="img" aria-label="칸을 옆에서 자른 개념도: T, T1, T2, K0">
  <path class="box" d="M60 40H230V100H370V40H540V52H382V112H218V52H60Z"/>
  <rect class="shape" x="190" y="31" width="220" height="7"/>
  <path class="stroke" d="M400 31L425 16"/><text x="441" y="16">T1</text>
  ${dimV(95, 40, 52)}<text x="95" y="72">T</text>
  ${dimV(300, 40, 100)}<text x="320" y="75">K0</text>
  ${guide('M370 112H560 M540 40H560')}
  ${dimV(555, 40, 112)}<text x="578" y="81">T2</text>
</svg>
<figcaption>② 옆에서 자른 모습 — 위의 얇은 띠가 커버 테이프입니다</figcaption>
</figure>
<figure>
<svg viewBox="0 0 600 150" role="img" aria-label="테이프를 구부린 개념도: R">
  <path class="stroke" d="M130 75Q300 -5 470 75"/>
  ${guide('M180 57L300 135L420 57')}
  <path class="stroke" d="M300 135V35 M293 47L300 35L307 47"/>
  <text x="318" y="95">R</text>
</svg>
<figcaption>③ 구부린 모습 — R은 구부림 반지름입니다</figcaption>
</figure>`;

// 칸을 네 구역으로 나누어 방향을 말하는 방법
const quadrantFigure = `
<figure>
<svg viewBox="0 0 600 180" role="img" aria-label="부품 칸을 네 구역으로 나눈 그림">
  <g class="stroke"><circle cx="220" cy="25" r="8"/><circle cx="265" cy="25" r="8"/><circle cx="310" cy="25" r="8"/><circle cx="355" cy="25" r="8"/></g>
  <rect class="box" x="230" y="45" width="120" height="100"/>
  <path class="stroke" d="M290 45V145 M230 95H350"/>
  <text x="260" y="76">1</text><text x="320" y="76">2</text><text x="260" y="126">3</text><text x="320" y="126">4</text>
  <text x="460" y="100">→ 풀리는 방향</text><text x="290" y="170">둥근 이송 구멍을 위에 두고 본 모습</text>
</svg>
<figcaption>"1번 핀이 1구역"처럼 말하면 방향을 헷갈리지 않습니다</figcaption>
</figure>`;

const tapeStandardPages = [
  {
    title: 'EIA-481 ① 무엇을 정한 규격인가',
    html: `
<p>부품 회사와 조립 공장의 기계가 서로 달라도 테이프를 걸면 바로 돌아가야 합니다. 그 약속 가운데 대표적인 것이 <strong>EIA-481</strong>입니다. 여기서 다루는 판은 2021년 8월의 F판입니다. 목적은 표면 실장 부품을 <strong>기계가 자동으로 다룰 수 있게</strong> 치수와 허용 범위를 정하는 것입니다.</p>
${tapeFigure}
<h2>다루는 테이프</h2>
<ul>
  <li>${term('emboss')}: 좁은 폭(4, 8, 12, 16, 24mm)부터 넓은 폭(32mm~200mm)까지</li>
  <li>${term('punch')}: 8mm와 12mm</li>
</ul>
<p>규격은 캐리어 테이프, 커버 테이프, 릴, 테이프에 담긴 부품 모두에 적용됩니다.</p>
<h2>주문서·견적 요청서에 적을 것</h2>
<ol class="steps">
  <li>따르는 규격의 이름과 번호</li>
  <li>테이핑 품질 조건 (빠진 부품을 몇 개까지 허용하는지 포함)</li>
  <li>용기와 릴의 표시 방법(필요하면 바코드), 릴 지름</li>
  <li>운송 조건, 보관 조건과 보관 기간</li>
  <li>부품을 담은 릴의 무게 — 너무 무거우면 공급 장치에 안 맞거나 사람이 들기 어렵습니다</li>
</ol>
<h2>함께 보는 문서</h2>
<p>바코드 라벨, ${term('esd')} 대책 재료, 습기에 약한 부품의 포장 재료, JEDEC 부품 외형 등록 자료 등을 함께 봅니다. 아주 작은 부품이나 얇은 칩은 EIA-726, 747, 763, 971 같은 보충 규격이 따로 있습니다.</p>
${EIA_NOTE}`,
    sources: EIA_SOURCES,
  },
  {
    title: 'EIA-481 ② 테이프 도면 읽기',
    html: `
<p>도면에는 영문 기호가 많지만 뜻을 알면 어렵지 않습니다.</p>
${tapeTopFigure}
<dl>
  <dt>W</dt><dd>테이프 폭</dd>
  <dt>P0</dt><dd>${term('sprocket')} 사이 간격. 여러 칸을 합친 누적 오차도 관리합니다.</dd>
  <dt>P1</dt><dd>부품 칸 사이 간격 (${term('pitch')})</dd>
  <dt>P2, F</dt><dd>구멍 중심에서 칸 중심까지의 거리 (P2는 길이 방향, F는 폭 방향)</dd>
  <dt>D0, D1</dt><dd>이송 구멍 지름, 칸 바닥 구멍 지름. 바닥 구멍은 규격상 꼭 있어야 하는 것은 아닙니다.</dd>
  <dt>E1</dt><dd>테이프 가장자리에서 이송 구멍까지의 거리</dd>
  <dt>A0, B0, K0</dt><dd>${term('cavity')} 안쪽의 가로, 세로, 깊이. 부품에 맞춰 정하므로 고정된 값이 없습니다.</dd>
  <dt>T, T1, T2</dt><dd>띠의 두께, 커버 테이프 두께, 칸까지 포함한 전체 두께</dd>
  <dt>R</dt><dd>이 반지름으로 구부려도 손상되지 않아야 합니다</dd>
  <dt>S1</dt><dd>커버 테이프를 붙일 가장자리 여유</dd>
</dl>
<p>32mm 이상의 넓은 테이프는 양쪽에 이송 구멍이 있고, 한쪽은 길쭉한 구멍입니다.</p>
<p>테이프가 옆으로 휘는 정도(캠버)도 일정 길이를 기준으로 재서 제한합니다.</p>
${EIA_NOTE}`,
    sources: EIA_SOURCES,
  },
  {
    title: 'EIA-481 ③ 칸 안에서 부품 지키기',
    html: `
<p>${term('cavity')}은 너무 크면 부품이 돌아다니고, 너무 작으면 꺼낼 수 없습니다. 그래서 A0, B0, K0를 정할 때 다음을 만족해야 합니다.</p>
<ol class="steps">
  <li><strong>튀어나오지 않기</strong> — 부품이 테이프 표면 밖으로 나오지 않아야 합니다.</li>
  <li><strong>곧게 꺼내지기</strong> — 커버 테이프를 벗기면 걸림 없이 위로 들어 올릴 수 있어야 합니다.</li>
  <li><strong>돌아가는 각도 제한</strong> — 칸 안에서 비틀어지는 각도에 한도가 있습니다. 위에서 본 각도와 옆으로 기운 각도를 모두 봅니다.</li>
  <li><strong>옆으로 밀림 제한</strong> — 좌우·앞뒤로 움직이는 거리에도 한도가 있습니다.</li>
</ol>
<p>한도는 <strong>테이프 폭에 따라 다르고</strong>, 4mm 테이프는 부품 크기에 따라서도 다릅니다. 각도와 밀림 중에서는 <strong>각도(회전)를 우선</strong>해 관리합니다.</p>
<p>검사 등을 위해 부품을 꺼낼 때는 칸의 아래쪽을 째서 꺼낼 수 있지만, 부품 기능에 영향을 주면 안 됩니다.</p>
<div class="analogy"><strong>쉬운 비유 — 달걀판</strong><br>칸이 헐거우면 달걀이 구르고, 빡빡하면 꺼내다 깨집니다.</div>
${EIA_NOTE}`,
    sources: EIA_SOURCES,
  },
  {
    title: 'EIA-481 ④ 부품 방향 정하기',
    html: `
<p>기판에 붙이는 기계는 부품이 <strong>늘 같은 방향</strong>으로 나온다고 믿고 집습니다. 그래서 방향 규칙이 있습니다.</p>
${quadrantFigure}
<p>기준은 <strong>1번 단자</strong>(1번 핀·볼)입니다. 따로 정해져 있지 않으면 점 표시, 깎인 모서리, 홈, 넓은 단자 같은 특징을 씁니다. 다리나 볼이 있는 부품(SOIC, BGA 등)은 단자가 칸 바닥을 향하게 담습니다.</p>
<p>자주 쓰는 부품 모양은 규격에 방향 표가 있고, 표에 없으면 아래 순서로 정합니다.</p>
<h2>직사각형 부품</h2>
<ul>
  <li>긴 쪽을 테이프 길이와 <strong>직각</strong>으로 놓습니다.</li>
  <li>단자가 가장 많은 변이 있으면 그 변을 1·3구역 쪽에 둡니다. 안 되면 둥근 이송 구멍 쪽에 둡니다.</li>
  <li>그런 변이 없으면 방향 표시를 둥근 이송 구멍 가까이에 둡니다.</li>
</ul>
<h2>정사각형 부품</h2>
<ul>
  <li>단자가 가장 많은 변이 있으면 1·3구역 쪽에 둡니다.</li>
  <li>없고 방향 표시가 한 변에 가까우면, 그 변을 둥근 이송 구멍 쪽에 둡니다.</li>
  <li>둘 다 아니면 방향 표시를 <strong>1구역</strong>에 둡니다.</li>
</ul>
<p>폭 4mm 테이프는 긴 쪽을 직각으로 놓고, 극성이 있는 부품은 한 방향으로 맞춥니다. 단자가 2개면 음극(캐소드)을 이송 구멍 쪽에 둡니다.</p>
${EIA_NOTE}`,
    sources: EIA_SOURCES,
  },
  {
    title: 'EIA-481 ⑤ 커버 테이프, 품질, 문제 예방',
    html: `
<h2>품질 요구</h2>
<ul>
  <li><strong>알맞게 떼어지기</strong> — ${term('peel')}를 테이프 폭별 범위로 정하고, 당기는 각도와 속도를 맞춰 시험합니다.</li>
  <li><strong>방해하지 않기</strong> — 커버 테이프가 감고 푸는 작업에 걸리면 안 됩니다.</li>
  <li><strong>들러붙지 않기</strong> — 릴에 겹친 층끼리 붙으면 안 됩니다.</li>
  <li><strong>부품에 해 없기</strong> — 포장 재료와 공정이 부품의 성능이나 표시를 해치면 안 됩니다.</li>
  <li><strong>보관해도 괜찮기</strong> — 단자를 오염시키거나 납땜을 어렵게 하는 물질·기체가 나오면 안 되고, 커버가 저절로 벗겨지거나 종이 띠가 삭아 끊어지면 안 됩니다.</li>
  <li><strong>연속 빈칸 없기</strong> — 어떤 이유로든 부품이 연달아 빠져 있으면 안 됩니다.</li>
</ul>
<h2>치수가 맞아도 생길 수 있는 문제</h2>
<ul>
  <li>테이프가 두껍거나 칸이 깊거나, 칸 간격이 아주 좁거나 넓거나, 릴이 크면 공급 장치에서 걸릴 수 있어 미리 협의합니다.</li>
  <li>가장자리 여유(S1)가 좁으면 커버 테이프가 제대로 붙지 않을 수 있습니다.</li>
  <li>커버를 벗길 때 생긴 정전기로 가벼운 부품이 달라붙거나 튀어 <strong>집기 실패</strong>가 날 수 있습니다.</li>
  <li>긴 안내 통로를 지날 때 테이프가 휘어 있으면 걸릴 수 있습니다.</li>
</ul>
${EIA_NOTE}`,
    sources: EIA_SOURCES,
  },
  {
    title: 'EIA-481 ⑥ 리더, 트레일러, 릴',
    html: `
<h2>리더와 트레일러</h2>
<p>테이프의 앞과 뒤에는 부품이 없는 여유 구간을 둡니다. 앞쪽의 ${term('leader')}는 기계에 끼우는 데 쓰고, 뒤쪽의 ${term('trailer')}는 마지막 부품까지 안전하게 쓰게 해 줍니다. 둘 다 최소 길이가 정해져 있고 이송 구멍이 있어야 합니다. 테이프 끝은 릴 중심에서 <strong>손상 없이 빠져야</strong> 합니다. 버려지는 양을 줄이려고 이 길이를 줄이자는 권고도 실려 있습니다.</p>
<h2>릴</h2>
<ul>
  <li>정하는 항목: 바깥 지름, 가운데 심(허브) 지름, 축 구멍, 안쪽·바깥쪽 폭</li>
  <li>구동 구멍이 있는 형태와 없는 형태가 있습니다.</li>
  <li>부품을 담은 테이프가 심에 감겨도 손상되지 않아야 합니다.</li>
  <li>지워지지 않는 <strong>재활용 표시</strong>를 합니다.</li>
  <li>바코드 라벨을 붙일 때는 <strong>둥근 이송 구멍의 반대쪽</strong> 릴 면에 붙입니다.</li>
</ul>
${EIA_NOTE}`,
    sources: EIA_SOURCES,
  },
];

const chapterFive = [
  {
    title: '칩을 담는 세 가지 방법',
    html: `
<p>완성된 칩은 작고 예민해서 아무 상자에나 담을 수 없습니다. 운반하면서 보호하고, 받는 곳의 기계가 꺼내 쓰기 좋아야 합니다.</p>
${packingFigure}
<ul>
  <li><strong>${term('stick')}</strong> — 긴 관 안에 칩을 한 줄로 넣습니다.</li>
  <li><strong>${term('tray')}</strong> — 바둑판처럼 나뉜 칸에 하나씩 놓습니다. 여러 장을 쌓아 단단히 묶습니다.</li>
  <li><strong>테이프와 릴</strong> — 긴 띠의 오목한 칸에 하나씩 담아 둥글게 감습니다.</li>
</ul>
<figure class="photo">
  <img src="assets/photos/product-ic-tray.jpg" alt="여러 색의 IC 트레이" loading="lazy">
  <figcaption>IC 트레이 — 색과 칸 크기가 여러 가지입니다</figcaption>
</figure>
<p>칩의 모양과 크기, 받는 곳의 작업 방식에 따라 고릅니다.</p>`,
    sources: [TI_PACKING],
  },
  {
    title: '트레이와 테이프·릴 자세히 보기',
    html: `
<h2>트레이</h2>
<p>트레이는 업계 표준인 <strong>JEDEC</strong> 규격의 바깥 크기로 만들고, 그 안에 같은 간격의 칸을 둡니다. 습기를 빼려고 트레이째 굽는 경우에는 높은 온도를 견디는 것을 씁니다.</p>
<h2>테이프와 릴</h2>
<ol class="steps">
  <li><strong>${term('carriertape')}</strong> — 칩이 들어갈 오목한 칸이 줄지어 있는 띠입니다.</li>
  <li><strong>${term('covertape')}</strong> — 칸 위를 덮어 붙여 칩이 빠지지 않게 합니다.</li>
  <li><strong>${term('reel')}</strong> — 이 띠를 감아 두는 둥근 틀입니다.</li>
</ol>
<figure class="photo">
  <img src="assets/photos/product-carrier-tape.jpg" alt="릴에 감긴 검은 캐리어 테이프" loading="lazy">
  <figcaption>캐리어 테이프 — 오목한 칸이 줄지어 있습니다</figcaption>
</figure>
<figure class="photo">
  <img src="assets/photos/product-cover-tape.jpg" alt="둥글게 감긴 커버 테이프 여러 개" loading="lazy">
  <figcaption>커버 테이프 — 칸 위를 덮는 얇은 띠입니다</figcaption>
</figure>
<figure class="photo">
  <img src="assets/photos/product-plastic-reel.jpg" alt="크기가 다른 검은 플라스틱 릴" loading="lazy">
  <figcaption>릴 — 테이프를 감는 둥근 틀입니다</figcaption>
</figure>
<figure class="photo">
  <img src="assets/photos/product-protect-band.jpg" alt="검은 보호 밴드와 릴" loading="lazy">
  <figcaption>보호 밴드 — 릴에 감은 테이프의 바깥을 감싸 보호합니다</figcaption>
</figure>
<p>테이프와 릴의 치수는 <strong>EIA-481</strong> 같은 규격으로 정해 두어, 부품을 자동으로 집어 올리는 기계에 맞춥니다.</p>
<div class="analogy"><strong>쉬운 비유 — 알약 포장</strong><br>알약이 한 칸에 하나씩 들어 있고 위를 얇은 막이 덮은 모습과 닮았습니다.</div>`,
    sources: [TI_PACKING, ['Wikipedia(영어): 표면 실장 기술', `${WIKI}Surface-mount_technology`]],
  },
  ...tapeStandardPages,
  {
    title: '정전기와 습기 막기',
    html: `
<h2>정전기</h2>
<p>손끝에서 느끼는 ${term('esd')}도 칩에는 큰 손상을 줄 수 있습니다. 그래서 전기를 천천히 흘려보내거나 막아 주는 재료로 만든 용기와 봉투를 씁니다.</p>
<h2>습기</h2>
<p>플라스틱 패키지는 공기 속 습기를 머금습니다. 그 상태로 납땜의 높은 열을 받으면 속의 물이 수증기가 되어 <strong>패키지가 갈라질</strong> 수 있습니다. 습기에 약한 칩은 이렇게 포장합니다.</p>
<ul>
  <li>${term('mbb')}에 넣고</li>
  <li>습기를 빨아들이는 ${term('desiccant')}를 함께 넣고</li>
  <li>봉투 안 습기를 알려 주는 ${term('hic')}를 넣습니다.</li>
</ul>
<figure class="photo">
  <img src="assets/photos/humidity-card.jpg" alt="여섯 개의 점이 있는 습도 표시 카드" loading="lazy">
  <figcaption>습도 표시 카드 — 동그라미 색이 바뀐 것을 보고 습기를 확인합니다<br><span class="credit">사진: Egandolfo, <a href="https://commons.wikimedia.org/wiki/File:6_Spot_Humidity_Indicator_Card.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a> (크기를 줄임)</span></figcaption>
</figure>
<p>겉에는 바코드 라벨과, 습기에 주의하라는 표시를 붙입니다.</p>`,
    sources: [TI_PACKING, ['Wikipedia(영어): 정전기 방전', `${WIKI}Electrostatic_discharge`], ['Wikipedia(영어): 습기 민감 등급', `${WIKI}Moisture_sensitivity_level`]],
  },
  ...closingPages(5, ['stick', 'tray', 'carriertape', 'covertape', 'reel', 'emboss', 'punch', 'sprocket', 'peel', 'cavity', 'pitch', 'leader', 'trailer', 'esd', 'mbb', 'desiccant', 'hic']),
];

const quizFive = [
  { question: '캐리어 테이프의 칸 위를 덮어 칩이 빠지지 않게 하는 것은?', choices: ['트레이', '커버 테이프', '건조제'], answer: 1, reason: '칸 위에 붙여 봉합니다.' },
  { question: '습기를 머금은 패키지가 납땜 열을 받으면?', choices: ['갈라질 수 있다', '더 튼튼해진다', '아무 일도 없다'], answer: 0, reason: '속의 물이 수증기가 되어 부풀기 때문입니다.' },
  { question: '칩을 정전기에서 지키려면?', choices: ['물에 적신다', '그냥 종이에 싼다', '정전기 대책이 된 재료로 포장한다'], answer: 2, reason: '전기를 천천히 흘리거나 막는 재료를 씁니다.' },
  { question: 'EIA-481에서 A0, B0, K0는 무엇의 크기일까?', choices: ['릴', '부품 칸', '이송 구멍'], answer: 1, reason: '칸 안쪽의 가로, 세로, 깊이이며 부품에 맞춰 정합니다.' },
  { question: '테이프에서 부품 방향을 정할 때 기준은?', choices: ['1번 단자', '부품 색', '릴 지름'], answer: 0, reason: '1번 핀이나 볼의 위치로 방향을 맞춥니다.' },
];

const chapterSix = [
  {
    title: '누가 무엇을 할까',
    html: `
<p>칩 하나가 나오기까지 여러 회사가 일을 나눕니다. 뉴스에 자주 나오는 이름들입니다.</p>
<dl>
  <dt>${term('idm')}</dt><dd>설계와 생산을 모두 하는 회사</dd>
  <dt>${term('fabless')}</dt><dd>설계만 하고 생산은 맡기는 회사 (예: NVIDIA, Qualcomm)</dd>
  <dt>${term('foundry')}</dt><dd>남이 설계한 칩을 만들어 주는 곳 (예: TSMC)</dd>
  <dt>${term('osat')}</dt><dd>패키징과 테스트를 맡아 하는 회사 (예: ASE, Amkor)</dd>
  <dt>장비·재료 회사</dt><dd>공장에 필요한 기계와 재료를 대는 회사 (예: 장비의 ASML, 웨이퍼의 Shin-Etsu)</dd>
</dl>
<div class="analogy"><strong>쉬운 비유 — 책 만들기</strong><br>작가(팹리스)가 글을 쓰고, 인쇄소(파운드리)가 찍고, 제본소(OSAT)가 묶어 냅니다. 모두 직접 하는 출판사는 IDM에 해당합니다.</div>`,
    sources: [
      ['Wikipedia(영어): 반도체 산업', `${WIKI}Semiconductor_industry`],
      ['Wikipedia(영어): 파운드리 모델', `${WIKI}Foundry_model`],
      ['Wikipedia(영어): 반도체 제조', `${WIKI}Semiconductor_device_fabrication`],
      ['Wikipedia(영어): ASE', `${WIKI}ASE_Group`],
      ['Wikipedia(영어): Amkor', `${WIKI}Amkor_Technology`],
      ['Shin-Etsu: 실리콘 웨이퍼', 'https://www.shinetsu.co.jp/en/products/electronics-materials/silicon-wafers/'],
    ],
  },
  {
    title: 'Samsung, SK hynix, Micron',
    html: `
<p>세 회사는 ${term('memory')} 분야의 "빅3"로 불립니다. 2026년 12월에 확인한 큰 그림입니다.</p>
<dl>
  <dt>Samsung Electronics (한국 수원)</dt><dd>DRAM, NAND, HBM 같은 메모리와 함께 파운드리, 시스템 반도체 설계도 합니다.</dd>
  <dt>SK hynix (한국 이천)</dt><dd>메모리가 중심입니다. DRAM, HBM, NAND를 만들며 이천·청주와 중국에 생산 시설이 있습니다.</dd>
  <dt>Micron Technology (미국 보이시)</dt><dd>DRAM, NAND, HBM, SSD를 만듭니다.</dd>
</dl>
<p>회사의 순위나 점유율은 분기마다 바뀌므로 이 책에는 적지 않았습니다. 최근 소식은 <a href="#/news">최신 뉴스</a>에서 확인하세요.</p>`,
    sources: [
      ['Wikipedia(영어): Samsung Electronics', `${WIKI}Samsung_Electronics`],
      ['삼성전자 반도체', 'https://semiconductor.samsung.com/kr/'],
      ['Wikipedia(영어): SK hynix', `${WIKI}SK_Hynix`],
      ['Wikipedia(영어): Micron Technology', `${WIKI}Micron_Technology`],
    ],
  },
  {
    title: '반도체 뉴스 읽는 법',
    guide: true, // 사실 설명이 아닌 안내 쪽이라 근거 링크가 없다
    html: `
<p>이제 뉴스에 나오는 말을 이 책의 장과 연결해 볼 수 있습니다.</p>
<ul>
  <li><strong>"웨이퍼", "12인치"</strong> → <a href="#/ch1/3">1장</a></li>
  <li><strong>"EUV", "수율"</strong> → <a href="#/ch2/2">2장</a></li>
  <li><strong>"HBM4", "D램 가격"</strong> → <a href="#/ch3/4">3장</a></li>
  <li><strong>"후공정", "패키징 투자"</strong> → <a href="#/ch4/1">4장</a></li>
</ul>
<h2>읽을 때 살펴볼 것</h2>
<ul>
  <li>회사가 <strong>직접 발표한 것</strong>인지, 업계의 <strong>추정</strong>인지</li>
  <li>"개발", "양산", "공급"은 서로 다른 단계라는 점</li>
  <li>기사가 나온 <strong>날짜</strong></li>
</ul>
<p class="note">이 책은 공부용이며 투자 판단을 돕는 자료가 아닙니다.</p>`,
  },
  ...closingPages(6, ['idm', 'fabless', 'foundry', 'osat']),
];

const quizSix = [
  { question: '설계만 하고 생산은 맡기는 회사는?', choices: ['파운드리', '팹리스', 'OSAT'], answer: 1, reason: '공장 없이 설계에 집중합니다.' },
  { question: '남이 설계한 칩을 만들어 주는 곳은?', choices: ['파운드리', '팹리스', '장비 회사'], answer: 0, reason: 'TSMC가 대표적인 예입니다.' },
  { question: 'Samsung, SK hynix, Micron이 함께 "빅3"로 불리는 분야는?', choices: ['장비', '설계 도구', '메모리'], answer: 2, reason: '세 회사 모두 D램과 낸드를 만듭니다.' },
];

export const CHAPTERS = [
  { title: '1장. 모래가 웨이퍼가 되기까지', pages: chapterOne, quiz: quizOne },
  { title: '2장. 칩을 만드는 8대 공정', pages: chapterTwo, quiz: quizTwo },
  { title: '3장. DRAM, NAND, HBM은 무엇이 다른가', pages: chapterThree, quiz: quizThree },
  { title: '4장. 패키징과 테스트', pages: chapterFour, quiz: quizFour },
  { title: '5장. 칩은 어떻게 포장되어 운반되나', pages: chapterFive, quiz: quizFive },
  { title: '6장. 산업 지도: Samsung, SK hynix, Micron', pages: chapterSix, quiz: quizSix },
];

export const UPCOMING = [];
