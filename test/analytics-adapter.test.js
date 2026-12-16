'use strict';

// Testes do padrão Adapter (analytics-invenira.js), sem HTTP.

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const {
  FornecedorAnalyticsInvenira,
  AdaptadorAnalyticsInvenira,
} = require('../analytics-invenira');
const { RepositorioResultados } = require('../repositorio-resultados');

describe('Target: FornecedorAnalyticsInvenira', () => {
  it('não pode ser usado diretamente: os métodos têm de ser implementados', () => {
    const target = new FornecedorAnalyticsInvenira();
    assert.throws(() => target.obterListaAnalytics(), /implementado/);
    assert.throws(() => target.obterAnalytics('a'), /implementado/);
  });

  it('o Adapter é um Target', () => {
    const adaptador = new AdaptadorAnalyticsInvenira(new RepositorioResultados(), 'https://ap.test');
    assert.ok(adaptador instanceof FornecedorAnalyticsInvenira);
  });
});

describe('Adapter: AdaptadorAnalyticsInvenira', () => {
  // Adaptee falso: outra fonte com a mesma interface listarResultados().
  const fonteFalsa = {
    pedidos: [],
    listarResultados(activityID) {
      this.pedidos.push(activityID);
      return [{ inveniraStdID: 7, certas: 3, total: 4, tempo: 60 }];
    },
  };

  it('converte os registos internos para o formato da Inven!RA', () => {
    const adaptador = new AdaptadorAnalyticsInvenira(fonteFalsa, 'https://ap.test');
    assert.deepEqual(adaptador.obterAnalytics('act/1'), [
      {
        inveniraStdID: 7,
        quantAnalytics: [
          { name: 'Respostas certas', value: 3 },
          { name: 'Tempo total (s)', value: 60 },
        ],
        qualAnalytics: [
          { name: 'Relatório do aluno', value: 'https://ap.test/relatorio?id=act%2F1&aluno=7' },
        ],
      },
    ]);
    // O Adapter delega no Adaptee com o mesmo activityID.
    assert.deepEqual(fonteFalsa.pedidos, ['act/1']);
  });

  it('os nomes da lista de analytics coincidem com os nomes dos valores', () => {
    const adaptador = new AdaptadorAnalyticsInvenira(new RepositorioResultados(), 'https://ap.test');
    const lista = adaptador.obterListaAnalytics();
    for (const aluno of adaptador.obterAnalytics('a')) {
      assert.deepEqual(aluno.quantAnalytics.map((a) => a.name), lista.quantAnalytics.map((a) => a.name));
      assert.deepEqual(aluno.qualAnalytics.map((a) => a.name), lista.qualAnalytics.map((a) => a.name));
    }
  });

  it('um repositório sem resultados dá uma lista vazia', () => {
    const adaptador = new AdaptadorAnalyticsInvenira(new RepositorioResultados([]), 'https://ap.test');
    assert.deepEqual(adaptador.obterAnalytics('a'), []);
  });
});

describe('Adaptee: RepositorioResultados', () => {
  it('devolve cópias, para o Adapter não alterar os dados internos', () => {
    const dados = [{ inveniraStdID: 1, certas: 1, total: 1, tempo: 1 }];
    const repositorio = new RepositorioResultados(dados);
    repositorio.listarResultados('a')[0].certas = 99;
    assert.equal(dados[0].certas, 1);
  });
});
