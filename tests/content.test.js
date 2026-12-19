import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { books, route, further } from '../public/books.js';
import { quizzes, score } from '../public/quiz.js';

test('catálogo contém 66 livros e a sequência cobre todos uma vez',()=>{
  assert.equal(books.length,66);
  const ids=[...route,...further].map(([id])=>id);
  assert.equal(ids.length,66);
  assert.equal(new Set(ids).size,66);
});
test('capítulos correspondem ao catálogo',async()=>{
  for (const book of books) {
    const chapters=JSON.parse(await readFile(new URL('../public/text/'+book.id+'.json',import.meta.url),'utf8'));
    assert.equal(chapters.length,book.chapters,book.name);
    assert.ok(chapters.every(c=>Array.isArray(c)&&c.length>0&&c.every(v=>typeof v==='string'&&v.length>0)),book.name);
  }
});
test('questionários têm cinco perguntas e respostas válidas',async()=>{
  for (const [key,questions] of Object.entries(quizzes)) {
    assert.equal(questions.length,5);
    const [book,ch]=key.split(':');
    const chapters=JSON.parse(await readFile(new URL('../public/text/'+book+'.json',import.meta.url),'utf8'));
    assert.ok(chapters[Number(ch)-1].length);
    assert.ok(questions.every(q=>q.answer>=0&&q.answer<q.options.length));
    assert.equal(score(questions,questions.map(q=>q.answer)),5);
    assert.equal(score(questions,questions.map(q=>(q.answer+1)%q.options.length)),0);
    assert.throws(()=>score(questions,[]));
  }
});
