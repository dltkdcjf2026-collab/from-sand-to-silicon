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

export const CHAPTER_ONE = [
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
  {
    title: '1장 용어 풀이',
    html: `<dl>${Object.values(GLOSSARY).map(([name, meaning]) => `<dt>${name}</dt><dd>${meaning}</dd>`).join('')}</dl>`,
  },
  {
    title: '1장 확인 퀴즈',
    html: '<p>답을 누르면 바로 정답과 이유를 알려 드립니다.</p><div id="quiz"></div>',
  },
];

export const QUIZ = [
  { question: '반도체의 가장 중요한 특징은?', choices: ['전기가 항상 잘 통한다', '전기가 통하는 정도를 조절할 수 있다', '전기가 전혀 통하지 않는다'], answer: 1,
    reason: '조절할 수 있어서 1과 0을 만드는 스위치가 됩니다.' },
  { question: '순수한 실리콘에 다른 원소를 조금 넣는 일은?', choices: ['도핑', '연마', '증류'], answer: 0,
    reason: '도핑으로 N형과 P형 실리콘을 만듭니다.' },
  { question: '웨이퍼를 만드는 순서로 맞는 것은?', choices: ['잉곳 → 폴리실리콘 → 웨이퍼', '폴리실리콘 → 웨이퍼 → 잉곳', '폴리실리콘 → 잉곳 → 웨이퍼'], answer: 2,
    reason: '정제한 폴리실리콘을 녹여 잉곳을 키우고, 얇게 잘라 웨이퍼를 만듭니다.' },
];

export const UPCOMING = [
  '2장. 칩을 만드는 8대 공정',
  '3장. DRAM, NAND, HBM은 무엇이 다른가',
  '4장. 패키징과 테스트',
  '5장. 칩은 어떻게 포장되어 운반되나',
  '6장. 산업 지도: Samsung, SK hynix, Micron',
];
