import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CHAPTER_ONE, GLOSSARY, QUIZ } from '../src/book.js';

test('설명 쪽에는 https 근거 자료가 있다', () => {
  for (const page of CHAPTER_ONE.slice(0, 3)) {
    assert.ok(page.sources?.length, page.title);
    for (const [name, url] of page.sources) assert.ok(name && url.startsWith('https://'), url);
  }
});

test('본문의 점선 낱말은 모두 용어집에 있다', () => {
  for (const page of CHAPTER_ONE) {
    for (const [, key] of page.html.matchAll(/data-term="([^"]+)"/g)) assert.ok(GLOSSARY[key], key);
  }
});

test('퀴즈 정답 번호가 보기 안에 있다', () => {
  for (const quiz of QUIZ) assert.ok(quiz.choices[quiz.answer] && quiz.reason, quiz.question);
});
