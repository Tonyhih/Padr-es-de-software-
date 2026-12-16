# Padrão estrutural: Adapter nas analytics da Inven!RA

## O padrão

O Adapter (GoF) converte a interface de uma classe noutra interface que o cliente espera.
Permite que classes com interfaces incompatíveis trabalhem em conjunto sem alterar nenhuma delas.

No Activity Provider (AP) usei a variante *object adapter*: o Adapter recebe o objeto
adaptado por composição, em vez de herdar dele.

| Papel | Classe | Ficheiro |
|---|---|---|
| Target | `FornecedorAnalyticsInvenira` | `analytics-invenira.js` |
| Adapter | `AdaptadorAnalyticsInvenira` | `analytics-invenira.js` |
| Adaptee | `RepositorioResultados` | `repositorio-resultados.js` |
| Client | rotas `GET /analytics-list` e `POST /analytics` | `server.js` |

Diagramas: [componentes](diagrama-componentes.puml), [sequência do `POST /analytics`](diagrama-sequencia.puml)
e [versões Mermaid](DIAGRAMAS.md).

## O problema que resolve no AP

O AP guarda os resultados de cada aluno num formato pensado para o questionário:
`{ inveniraStdID, certas, total, tempo }`. A Inven!RA exige outro formato, com listas
`quantAnalytics` e `qualAnalytics` de pares `{ name, value }`, e os nomes têm de coincidir
com os anunciados em `GET /analytics-list`.

Antes, a rota `POST /analytics` lia os dados de exemplo e montava o JSON ali mesmo, e os
nomes das analytics estavam escritos duas vezes (em `/analytics-list` e em `/analytics`).
Isto tinha dois problemas:

- o modelo interno e o contrato com a Inven!RA estavam misturados no handler HTTP;
- se alguém mudasse um nome num endpoint e não no outro, a Inven!RA deixava de associar os
  valores às analytics, sem nenhum erro visível.

Com o Adapter:

- as rotas só falam com o Target, já no formato da Inven!RA;
- a conversão está num único sítio, o Adapter, e os nomes, tipos e a forma de calcular cada
  valor estão definidos uma só vez;
- quando os dados de exemplo forem substituídos por resultados reais do questionário, só o
  Adaptee muda. Os testes mostram isso com uma fonte falsa que tem a mesma interface.

O contrato com a Inven!RA não mudou: URLs, métodos HTTP e JSON são exatamente os mesmos.
O teste `test/contrato-invenira.test.js` foi escrito antes da refatoração e continua a passar.

## Alternativas postas de parte

- **Façade** (um ponto único para os cinco serviços da Inven!RA): os subsistemas são pequenos
  e três dos cinco métodos da fachada seriam reencaminhamentos de uma linha. Seria estrutura
  sem ganho, ou seja, sobre-engenharia.
- **Composite** (questionário como composição de perguntas): o questionário é uma lista
  plana, sem secções. Não há árvore que o justifique, e não toca na integração com a Inven!RA.
- **Proxy, Decorator, Bridge e Flyweight**: não há acesso remoto ou controlo de acesso a
  mediar, responsabilidades a acrescentar dinamicamente, duas hierarquias a separar nem
  objetos repetidos em quantidade.

## Dificuldades e dilemas

- **Adapter ou simples função de conversão?** Com três alunos de exemplo, uma função
  `paraFormatoInvenira(alunos)` faria o mesmo. O que justifica as classes é separar
  explicitamente as duas interfaces (Target e Adaptee) e poder trocar a fonte de dados sem
  tocar nas rotas. Mesmo assim, é uma fronteira ténue.
- **Object adapter ou class adapter?** Em JavaScript não há herança múltipla, e herdar do
  repositório ligaria o Adapter a uma fonte concreta. A composição foi a escolha natural.
- **O URL base do pedido.** O URL do relatório depende do endereço público do AP, que vem
  do pedido HTTP (ou de `BASE_URL`). Para não pôr detalhes HTTP na interface do Target, o
  Adapter recebe o URL base no construtor e é criado por pedido.
- **`/analytics-list` pertence ao Adapter?** A lista não precisa de dados do Adaptee. Ficou no
  Target para que os nomes anunciados e os nomes dos valores venham da mesma definição; o
  custo é o Target ter um método que não delega no Adaptee.

## Como verificar

```bash
npm install
npm test          # inclui o teste de contrato e os testes do Adapter
BASE_URL=http://localhost:3000 npm start
```

Noutro terminal:

```bash
curl http://localhost:3000/analytics-list

curl -X POST http://localhost:3000/analytics \
  -H "Content-Type: application/json" \
  -d '{"activityID": "abc"}'

# Sem activityID continua a dar 400:
curl -i -X POST http://localhost:3000/analytics \
  -H "Content-Type: application/json" -d '{}'
```
