# Diagramas do padrão Adapter

Versões Mermaid dos diagramas [`diagrama-componentes.puml`](diagrama-componentes.puml) e
[`diagrama-sequencia.puml`](diagrama-sequencia.puml), para pré-visualização no GitHub.
O Mermaid não tem diagramas de componentes UML, por isso o primeiro é um fluxograma com
os mesmos elementos e relações.

## Componentes

```mermaid
flowchart LR
    Plataforma["Plataforma Inven!RA"]
    Aluno(("Aluno"))

    subgraph AP["Activity Provider (Node.js + Express)"]
        Rotas["server.js (rotas HTTP)<br/>GET /config · GET /json-params · GET /deploy<br/>GET /analytics-list · POST /analytics<br/>GET /questionario · POST /questionario/* · GET /relatorio"]
        Paginas["paginas.js<br/>(páginas HTML)"]
        subgraph MOD["analytics-invenira.js «padrão Adapter»"]
            Target(["FornecedorAnalyticsInvenira<br/>«Target»<br/>obterListaAnalytics()<br/>obterAnalytics(activityID)"])
            Adapter["AdaptadorAnalyticsInvenira<br/>«Adapter»"]
            Definicoes["Definição das analytics<br/>(nome, tipo, valor)"]
        end
        Adaptee["RepositorioResultados<br/>«Adaptee»<br/>listarResultados(activityID)"]
        Perguntas["perguntas.js<br/>(Factory Method)"]
    end

    subgraph DADOS["Camada de dados"]
        DadosExemplo[("dados-exemplo.js<br/>inveniraStdID, certas, total, tempo")]
        Banco[("banco-perguntas.js")]
    end

    Plataforma -- "HTTP GET / POST" --> Rotas
    Aluno -- "browser" --> Rotas
    Rotas -. "config, questionário, relatório" .-> Paginas
    Rotas -. "analytics (Client)" .-> Target
    Adapter -. "implementa" .-> Target
    Adapter -- "delega (composição)" --> Adaptee
    Adapter -. "converte com" .-> Definicoes
    Adaptee -- "lê" --> DadosExemplo
    Rotas -. "corrigir respostas" .-> Perguntas
    Rotas -. "perguntas do questionário" .-> Banco
    Rotas -. "relatório" .-> DadosExemplo
```

## Sequência: `POST /analytics`

```mermaid
sequenceDiagram
    actor InvenRA as Inven!RA
    participant Rota as Rota POST /analytics (server.js)
    participant Adapter as AdaptadorAnalyticsInvenira «Adapter»
    participant Adaptee as RepositorioResultados «Adaptee»
    participant Dados as dados-exemplo.js

    InvenRA->>Rota: POST /analytics { "activityID": "abc" }
    alt activityID em falta ou vazio
        Rota-->>InvenRA: 400 { erro }
    else pedido válido
        Rota->>Adapter: new AdaptadorAnalyticsInvenira(repositorio, baseUrl)
        Rota->>Adapter: obterAnalytics("abc") (interface do Target)
        Adapter->>Adaptee: listarResultados("abc") (interface do Adaptee)
        Adaptee->>Dados: ler alunos
        Dados-->>Adaptee: registos
        Adaptee-->>Adapter: [{ inveniraStdID, certas, total, tempo }]
        loop para cada registo
            Adapter->>Adapter: quantAnalytics e qualAnalytics com pares { name, value }
        end
        Adapter-->>Rota: [{ inveniraStdID, quantAnalytics, qualAnalytics }]
        Rota-->>InvenRA: 200 JSON (formato da Inven!RA)
    end
```
