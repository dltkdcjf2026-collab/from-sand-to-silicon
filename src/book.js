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

export const CHAPTERS = [
  { title: '1장. 모래가 웨이퍼가 되기까지', pages: chapterOne, quiz: quizOne },
  { title: '2장. 칩을 만드는 8대 공정', pages: chapterTwo, quiz: quizTwo },
];

export const UPCOMING = [
  '3장. DRAM, NAND, HBM은 무엇이 다른가',
  '4장. 패키징과 테스트',
  '5장. 칩은 어떻게 포장되어 운반되나',
  '6장. 산업 지도: Samsung, SK hynix, Micron',
];
