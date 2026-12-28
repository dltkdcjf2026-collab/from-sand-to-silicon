import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CHAPTERS, GLOSSARY } from '../src/book.js';

const allPages = CHAPTERS.flatMap((chapter) => chapter.pages);

test('설명 쪽에는 https 근거 자료가 있다', () => {
  for (const chapter of CHAPTERS) {
    // 장 끝의 용어 풀이와 퀴즈 쪽은 빼고 본다
    for (const page of chapter.pages.slice(0, -2)) {
      if (page.guide) continue;
      assert.ok(page.sources?.length, page.title);
      for (const [name, url] of page.sources) assert.ok(name && url.startsWith('https://'), url);
    }
  }
});

test('본문의 점선 낱말은 모두 용어집에 있다', () => {
  for (const page of allPages) {
    for (const [, key] of page.html.matchAll(/data-term="([^"]+)"/g)) assert.ok(GLOSSARY[key], key);
  }
});

test('빈칸이나 잘못 들어간 값 없이 만들어진다', () => {
  for (const page of allPages) assert.doesNotMatch(page.html, /undefined|\[object|NaN|\$\{/, page.title);
});

test('장마다 퀴즈가 있고 정답 번호가 보기 안에 있다', () => {
  for (const chapter of CHAPTERS) {
    assert.ok(chapter.quiz.length, chapter.title);
    for (const quiz of chapter.quiz) assert.ok(quiz.choices[quiz.answer] && quiz.reason, quiz.question);
  }
});
