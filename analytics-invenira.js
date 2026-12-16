'use strict';

/**
 * analytics-invenira.js
 *
 * Implementação do padrão estrutural ADAPTER para as analytics da Inven!RA.
 *
 * Participantes do padrão:
 *   - Target ... FornecedorAnalyticsInvenira: a interface que as rotas
 *                /analytics-list e /analytics usam, já no formato da Inven!RA.
 *   - Adaptee .. RepositorioResultados (repositorio-resultados.js): a fonte
 *                interna, com registos { inveniraStdID, certas, total, tempo }.
 *   - Adapter .. AdaptadorAnalyticsInvenira: implementa o Target convertendo
 *                os registos do Adaptee. É um "object adapter": recebe o
 *                Adaptee por composição em vez de herdar dele.
 *   - Client ... as rotas em server.js, que só conhecem o Target.
 */

// ---------------------------------------------------------------------------
// Definição das analytics (fonte única)
// ---------------------------------------------------------------------------

/**
 * Cada analytic declara o nome e o tipo que a Inven!RA vê e a forma de obter
 * o valor a partir de um registo interno. Como /analytics-list e /analytics
 * usam esta mesma lista, os nomes nunca podem divergir entre os dois.
 */
const ANALYTICS_QUANTITATIVAS = [
  { name: 'Respostas certas', type: 'integer', valor: (resultado) => resultado.certas },
  { name: 'Tempo total (s)', type: 'integer', valor: (resultado) => resultado.tempo },
];

const ANALYTICS_QUALITATIVAS = [
  {
    name: 'Relatório do aluno',
    type: 'URL',
    valor: (resultado, { baseUrl, activityID }) =>
      `${baseUrl}/relatorio?id=${encodeURIComponent(activityID)}&aluno=${resultado.inveniraStdID}`,
  },
];

// ---------------------------------------------------------------------------
// Target
// ---------------------------------------------------------------------------

/**
 * TARGET: o que a Inven!RA espera de um Activity Provider em matéria de
 * analytics. As subclasses têm de implementar os dois métodos.
 */
class FornecedorAnalyticsInvenira {
  /**
   * Lista das analytics disponíveis, no formato de GET /analytics-list:
   * { qualAnalytics: [{ name, type }], quantAnalytics: [{ name, type }] }.
   * @returns {object}
   */
  obterListaAnalytics() {
    throw new Error('O método obterListaAnalytics() tem de ser implementado.');
  }

  /**
   * Analytics de uma atividade, no formato de POST /analytics:
   * [{ inveniraStdID, quantAnalytics: [{ name, value }], qualAnalytics: [{ name, value }] }].
   * @param {string} activityID
   * @returns {object[]}
   */
  // eslint-disable-next-line no-unused-vars
  obterAnalytics(activityID) {
    throw new Error('O método obterAnalytics(activityID) tem de ser implementado.');
  }
}

// ---------------------------------------------------------------------------
// Adapter
// ---------------------------------------------------------------------------

/**
 * ADAPTER: implementa o Target à custa do Adaptee (RepositorioResultados),
 * convertendo os registos internos para os pares { name, value } da Inven!RA.
 */
class AdaptadorAnalyticsInvenira extends FornecedorAnalyticsInvenira {
  /**
   * @param {{ listarResultados(activityID: string): object[] }} repositorio Adaptee.
   * @param {string} baseUrl URL público do AP, sem barra final (para os URLs de relatório).
   */
  constructor(repositorio, baseUrl) {
    super();
    this.repositorio = repositorio; // Composição: o Adapter "embrulha" o Adaptee.
    this.baseUrl = baseUrl;
  }

  obterListaAnalytics() {
    // Só nomes e tipos: não precisa do Adaptee.
    const descrever = ({ name, type }) => ({ name, type });
    return {
      qualAnalytics: ANALYTICS_QUALITATIVAS.map(descrever),
      quantAnalytics: ANALYTICS_QUANTITATIVAS.map(descrever),
    };
  }

  obterAnalytics(activityID) {
    const contexto = { baseUrl: this.baseUrl, activityID };

    // Aqui o padrão manifesta-se: a interface do Adaptee (listarResultados)
    // é traduzida para a interface do Target (formato da Inven!RA).
    return this.repositorio.listarResultados(activityID).map((resultado) => ({
      inveniraStdID: resultado.inveniraStdID,
      quantAnalytics: ANALYTICS_QUANTITATIVAS.map(({ name, valor }) => ({
        name,
        value: valor(resultado, contexto),
      })),
      qualAnalytics: ANALYTICS_QUALITATIVAS.map(({ name, valor }) => ({
        name,
        value: valor(resultado, contexto),
      })),
    }));
  }
}

module.exports = { FornecedorAnalyticsInvenira, AdaptadorAnalyticsInvenira };
