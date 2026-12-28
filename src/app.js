import { CHAPTERS, GLOSSARY, UPCOMING } from './book.js';
import { renderNews } from './news.js';

const page = document.querySelector('#page');
const toc = document.querySelector('#toc');
const tocBox = document.querySelector('#toc-box');

const cover = `
<p class="kicker">비전공자를 위한 반도체 이야기</p>
<h1>From Sand to Silicon<br>모래에서 반도체까지</h1>
<p>어려운 공식 없이, 일상의 비유와 그림으로 읽는 반도체 책입니다. 한 쪽씩 넘기며 읽어 보세요.</p>
<p>책을 읽다가 <strong>점선 밑줄</strong>이 있는 낱말을 누르면 뜻이 나타납니다.</p>
<p class="note">개인이 공부용으로 만드는 비영리 시제품입니다. 내용은 계속 검토 중이며, 각 회사의 공식 자료가 아닙니다.</p>`;

// 쪽 아래에 접어 두는 근거 자료 목록
function references(sources) {
  if (!sources) return '';
  const items = sources.map(([name, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a></li>`).join('');
  return `<details class="note"><summary>이 쪽의 근거 자료 (2026년 12월 확인)</summary><ul>${items}</ul></details>`;
}

// 쪽 순서: 표지 → 1장 → 2장 …
const pages = [
  { hash: '#/cover', label: '표지', html: cover },
  ...CHAPTERS.flatMap((chapter, c) => chapter.pages.map((p, i) => ({
    hash: `#/ch${c + 1}/${i + 1}`,
    label: p.title,
    html: `<p class="kicker">${chapter.title}</p><h1>${p.title}</h1>${p.html}${references(p.sources)}`,
    sub: true,
    heading: i === 0 ? chapter.title : null,
    quiz: chapter.quiz,
  }))),
];

function tocItem(content, className) {
  const li = document.createElement('li');
  li.className = className ?? '';
  li.append(content);
  return li;
}

function buildToc() {
  for (const p of pages) {
    const a = document.createElement('a');
    a.href = p.hash;
    a.textContent = p.label;
    if (p.heading) toc.append(tocItem(p.heading, 'chapter'));
    toc.append(tocItem(a, p.sub ? 'sub' : ''));
  }
  for (const name of UPCOMING) toc.append(tocItem(`${name} (준비 중)`, 'chapter soon'));
}

function pager(index) {
  const nav = document.createElement('div');
  nav.className = 'pager';
  const add = (p, text, className) => {
    const a = document.createElement('a');
    a.href = p.hash;
    a.className = className;
    a.textContent = text;
    nav.append(a);
  };
  if (index > 0) add(pages[index - 1], '← 이전 쪽', 'prev');
  if (index < pages.length - 1) add(pages[index + 1], index === 0 ? '읽기 시작 →' : '다음 쪽 →', 'next');
  else add({ hash: '#/news' }, '최신 뉴스 보기 →', 'next');
  return nav;
}

function buildQuiz(root, questions) {
  questions.forEach((quiz, number) => {
    const set = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = `문제 ${number + 1}`;
    const question = document.createElement('p');
    question.textContent = quiz.question;
    const result = document.createElement('p');
    result.setAttribute('role', 'status');
    set.append(legend, question);
    quiz.choices.forEach((choice, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'choice';
      button.textContent = choice;
      button.addEventListener('click', () => {
        for (const other of set.querySelectorAll('.choice')) other.classList.remove('right', 'wrong');
        const correct = i === quiz.answer;
        button.classList.add(correct ? 'right' : 'wrong');
        result.textContent = correct ? `정답입니다! ${quiz.reason}` : '아쉬워요. 다시 골라 보세요.';
      });
      set.append(button);
    });
    set.append(result);
    root.append(set);
  });
}

function route() {
  const hash = location.hash || '#/cover';
  const isNews = hash === '#/news';
  const index = Math.max(0, pages.findIndex((p) => p.hash === hash));
  const current = isNews ? hash : pages[index].hash;

  for (const a of toc.querySelectorAll('a')) a.toggleAttribute('aria-current', false);
  toc.querySelector(`a[href="${current}"]`)?.setAttribute('aria-current', 'page');
  for (const a of document.querySelectorAll('nav a')) {
    if ((a.dataset.section === 'news') === isNews) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }

  if (isNews) {
    renderNews(page);
  } else {
    page.innerHTML = pages[index].html;
    const quiz = page.querySelector('#quiz');
    if (quiz) buildQuiz(quiz, pages[index].quiz);
    page.append(pager(index));
  }
  if (window.matchMedia('(max-width: 800px)').matches) tocBox.open = false;
  window.scrollTo(0, 0);
}

// 점선 낱말을 누르면 문단 아래에 뜻을 보여 주고, 다시 누르면 닫는다
page.addEventListener('click', (event) => {
  const button = event.target.closest('.term');
  if (!button) return;
  // 낱말은 문단, 목록, 기호 풀이, 비유 상자 어디에나 있을 수 있다
  const block = button.closest('p, li, dt, dd, div');
  const key = button.dataset.term;
  const open = block.querySelector(`.definition[data-for="${key}"]`);
  button.setAttribute('aria-expanded', String(!open));
  if (open) return open.remove();
  const box = document.createElement('span');
  box.className = 'definition';
  box.dataset.for = key;
  box.textContent = `${GLOSSARY[key][0]}: ${GLOSSARY[key][1]}`;
  block.append(box);
});

buildToc();
tocBox.open = !window.matchMedia('(max-width: 800px)').matches;
window.addEventListener('hashchange', route);
route();
