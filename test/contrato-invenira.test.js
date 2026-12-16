'use strict';

// Teste de contrato com a Inven!RA: fixa o JSON exato de /analytics-list e de
// /analytics. Foi escrito antes de introduzir o padrão Adapter, para provar que
// a refatoração não muda nada do que a Inven!RA recebe.

const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');

const app = require('../server');

let servidor;
let base;

before(async () => {
  process.env.BASE_URL = 'https://ap.exemplo.test';
  await new Promise((resolve) => {
    servidor = app.listen(0, resolve);
  });
  base = `http://127.0.0.1:${servidor.address().port}`;
});

after(() => {
  servidor.close();
  delete process.env.BASE_URL;
});

/** Resposta esperada de POST /analytics para um aluno de exemplo. */
function aluno(id, certas, tempo) {
  return {
    inveniraStdID: id,
    quantAnalytics: [
      { name: 'Respostas certas', value: certas },
      { name: 'Tempo total (s)', value: tempo },
    ],
    qualAnalytics: [
      {
        name: 'Relatório do aluno',
        value: `https://ap.exemplo.test/relatorio?id=act%201&aluno=${id}`,
      },
    ],
  };
}

describe('Contrato com a Inven!RA', () => {
  it('GET /analytics-list devolve exatamente a lista combinada', async () => {
    const res = await fetch(`${base}/analytics-list`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), {
      qualAnalytics: [{ name: 'Relatório do aluno', type: 'URL' }],
      quantAnalytics: [
        { name: 'Respostas certas', type: 'integer' },
        { name: 'Tempo total (s)', type: 'integer' },
      ],
    });
  });

  it('POST /analytics devolve exatamente as analytics dos alunos', async () => {
    const res = await fetch(`${base}/analytics`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ activityID: 'act 1' }),
    });
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type'), /application\/json/);
    assert.deepEqual(await res.json(), [
      aluno(1001, 4, 312),
      aluno(1002, 2, 455),
      aluno(1003, 5, 198),
    ]);
  });

  it('POST /analytics sem activityID continua a dar 400', async () => {
    const res = await fetch(`${base}/analytics`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}',
    });
    assert.equal(res.status, 400);
  });
});
