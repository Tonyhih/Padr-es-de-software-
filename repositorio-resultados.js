'use strict';

/**
 * repositorio-resultados.js
 *
 * PADRÃO ADAPTER — papel de ADAPTEE.
 *
 * Fonte interna dos resultados dos alunos. Tem a sua própria interface,
 * pensada para o domínio do questionário (certas, total, tempo) e não para a
 * Inven!RA. É esta interface "incompatível" que o AdaptadorAnalyticsInvenira
 * converte para o formato exigido pela Inven!RA.
 *
 * Hoje lê os alunos de exemplo; numa versão real leria os resultados
 * guardados pelo questionário, sem que nada do lado da Inven!RA mude.
 */

const { alunosExemplo } = require('./dados-exemplo');

class RepositorioResultados {
  /**
   * @param {object[]} [resultados] Resultados a servir (por omissão, os de exemplo).
   */
  constructor(resultados = alunosExemplo) {
    this.resultados = resultados;
  }

  /**
   * Devolve os resultados dos alunos numa atividade, no formato interno:
   * [{ inveniraStdID, certas, total, tempo }].
   * Os dados de exemplo ainda não estão separados por atividade.
   * @param {string} activityID
   * @returns {object[]}
   */
  // eslint-disable-next-line no-unused-vars
  listarResultados(activityID) {
    return this.resultados.map((resultado) => ({ ...resultado }));
  }
}

module.exports = { RepositorioResultados };
