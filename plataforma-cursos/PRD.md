# PRD — Vanuza Cursos: plataforma de venda de cursos online

> **Estado:** rascunho v0.2, com D1 e D2 decididas; restantes decisões à espera de aprovação
> **Fonte de verdade** para o agente de código. Qualquer alteração de âmbito tem de ficar registada aqui.
> Convenções: **[PRESSUPOSTO]** marca algo que assumimos e que deve ser confirmado. **[DECISÃO Dn]** marca algo que tem de ser aprovado antes de avançar (ver secção 13).

---

## 1. Visão geral

Uma plataforma web para vender e dar cursos em vídeo. Tem duas partes:

1. **Landing page pública**, ligada às redes sociais. Apresenta a marca e a formadora, mostra os cursos e leva o visitante a comprar.
2. **Aplicação de cursos**, onde o aluno se regista, compra, assiste às aulas e acompanha o seu progresso, e onde a administradora gere cursos, pedidos e alunos.

Os vídeos ficam alojados no YouTube. O front-end é publicado no GitHub Pages, a API no Render e a base de dados no MongoDB Atlas, tudo nos planos gratuitos.

O visual segue a imagem de referência (`docs/referencia-design.jpg`): fundo creme, dourado, serifas elegantes, fotografia de qualidade e um tom sofisticado.

**Marca: Vanuza Cursos** (decidido, D1). A plataforma é de uma só marca e uma só formadora, com cursos como os de etiqueta social e à mesa da imagem. Não é um marketplace com vários formadores.

**[PRESSUPOSTO]** O público está sobretudo em **Angola**: língua português, moeda **Kwanza (Kz)**, contactos +244, acesso maioritariamente por **telemóvel** com dados móveis.

---

## 2. Problema e proposta de valor

### Problema
- Hoje os cursos e workshops são divulgados com cartazes nas redes sociais e as inscrições fazem-se por telefone ou WhatsApp. Isto obriga a tratar tudo à mão, não chega a quem está fora da cidade e não deixa vender o mesmo conteúdo várias vezes.
- Os interessados não têm um sítio único e de confiança para ver os cursos, comprar e assistir quando lhes der jeito.

### Proposta de valor
- **Para a formadora:** vender cursos gravados a qualquer hora e para qualquer lugar, com uma imagem profissional coerente com a marca e custo de infraestrutura zero.
- **Para o aluno:** ver o que cada curso ensina, comprar de forma simples, pagar com os meios que já usa em Angola e assistir às aulas no telemóvel, ao seu ritmo.

### Utilizadores-alvo

| Perfil | Descrição | Objetivo principal |
|--------|-----------|--------------------|
| **Visitante** | Chega pela rede social, por um link partilhado ou pelo WhatsApp. Ainda não tem conta. | Perceber o que é oferecido e se vale a pena. |
| **Aluno** | Adulto com conta. Pode comprar cursos para si. **[PRESSUPOSTO]** Cursos para crianças são comprados por um responsável adulto, na conta dele. | Comprar e concluir cursos. |
| **Administradora** | A dona da marca ou a sua equipa (1 a 3 pessoas). | Publicar cursos, confirmar pagamentos e acompanhar alunos. |

---

## 3. Jornadas principais

### J1 — Descobrir e decidir (Visitante)
1. Toca num link no Instagram, Facebook, TikTok ou WhatsApp e abre a landing page.
2. Vê a proposta, quem é a formadora e os cursos em destaque.
3. Abre a página de um curso: o que vai aprender, programa (módulos e aulas), duração, preço em Kz e vídeo de apresentação.
4. Toca em **"Inscrever-me"**.

### J2 — Registar e comprar (Visitante → Aluno)
1. Cria conta (nome, e-mail, telefone, palavra-passe) ou entra.
2. Confirma o pedido do curso escolhido. A plataforma cria o pedido com uma referência única e o estado **"Pendente"**.
3. Toca em **"Combinar pagamento no WhatsApp"**. Abre-se uma conversa com o WhatsApp da Vanuza Cursos, com a mensagem já escrita: nome, curso, valor e referência do pedido.
4. A forma de pagamento combina-se na conversa, e o aluno paga fora da plataforma (decidido, D2).
5. A administradora regista na plataforma que recebeu o pagamento e confirma o pedido. O curso aparece em "Os meus cursos" e o aluno é avisado. **[DECISÃO D5]**

### J3 — Estudar (Aluno)
1. Entra e abre "Os meus cursos".
2. Escolhe um curso e continua na última aula vista.
3. Vê a aula (vídeo do YouTube incorporado), lê a descrição e os materiais em texto.
4. Marca a aula como concluída e passa à seguinte. A barra de progresso atualiza.

### J4 — Gerir cursos (Administradora)
1. Entra na área de administração.
2. Cria um curso: título, descrição, imagem de capa, preço, público, vídeo de apresentação.
3. Acrescenta módulos e aulas, cada aula com o link de um vídeo do YouTube.
4. Pré-visualiza e publica (ou deixa em rascunho).

### J5 — Confirmar pagamentos (Administradora)
1. Recebe a mensagem no WhatsApp com a referência do pedido e combina o pagamento com o aluno.
2. Abre o pedido na plataforma (pesquisa pela referência), indica a forma de pagamento usada e **confirma** (o aluno passa a ter acesso) ou **rejeita/cancela** com um motivo.
3. Se for preciso, concede acesso manualmente, por exemplo a quem pagou em mão.

---

## 4. Histórias de utilizador

### Visitante
- **US-01** Como visitante, quero ver numa só página o que a marca oferece, para decidir se me interessa.
- **US-02** Como visitante, quero ver a lista de cursos publicados com preço e capa, para escolher um.
- **US-03** Como visitante, quero ver o programa e um vídeo de apresentação de cada curso antes de comprar.
- **US-04** Como visitante, quero abrir as redes sociais da marca e falar por WhatsApp com um toque.
- **US-05** Como visitante, quero partilhar um curso nas redes sociais com uma pré-visualização bonita (imagem e título).

### Aluno
- **US-06** Como aluno, quero criar conta e entrar com e-mail e palavra-passe.
- **US-07** Como aluno, quero recuperar a palavra-passe se a esquecer. **[DECISÃO D4]**
- **US-08** Como aluno, quero fazer um pedido de compra e falar logo com a Vanuza Cursos no WhatsApp para combinar o pagamento.
- **US-09** Como aluno, quero ver o estado do meu pedido (pendente, confirmado, rejeitado).
- **US-10** Como aluno, quero ver os cursos a que tenho acesso e continuar onde parei.
- **US-11** Como aluno, quero assistir às aulas no telemóvel e marcá-las como concluídas.
- **US-12** Como aluno, quero ver a minha percentagem de progresso em cada curso.
- **US-13** Como aluno, quero editar o meu nome e telefone e mudar a palavra-passe.

### Administradora
- **US-14** Como administradora, quero criar, editar, publicar e despublicar cursos.
- **US-15** Como administradora, quero organizar as aulas em módulos e mudar a ordem.
- **US-16** Como administradora, quero colar um link do YouTube numa aula e ver logo se é válido.
- **US-17** Como administradora, quero ver os pedidos pendentes e confirmá-los ou rejeitá-los.
- **US-18** Como administradora, quero conceder ou retirar acesso a um curso manualmente.
- **US-19** Como administradora, quero ver a lista de alunos, os seus cursos e o progresso.
- **US-20** Como administradora, quero editar os textos e links da landing page (redes sociais, WhatsApp, "sobre"). **[PRESSUPOSTO]** No MVP estes conteúdos ficam numa configuração editável na área de administração, não num editor visual.

---

## 5. Funcionalidades e requisitos funcionais

Prioridade: **M** = obrigatório no MVP, **S** = desejável no MVP se couber, **F** = futuro.

### 5.1 Landing page
| ID | Requisito | Prior. |
|----|-----------|--------|
| RF-01 | Secção principal (hero) com título, subtítulo, fotografia e botão "Ver cursos". | M |
| RF-02 | Secção "Sobre a formadora" com foto e texto curto. | M |
| RF-03 | Cursos em destaque (dados vindos da API) com capa, título, público e preço. | M |
| RF-04 | Secção "Como funciona" (escolher, pagar, assistir), em 3 passos. | M |
| RF-05 | Links para as redes sociais (Instagram, Facebook, TikTok, YouTube) e botão flutuante de WhatsApp. | M |
| RF-06 | Etiquetas Open Graph e Twitter Card na landing e em cada curso, para pré-visualizações nas redes sociais. | M |
| RF-07 | Botões de partilha de curso (WhatsApp, Facebook, copiar link). | S |
| RF-08 | Perguntas frequentes (pagamento, acesso, duração do acesso). | S |
| RF-09 | Testemunhos de alunos. **[PRESSUPOSTO]** Só se existirem testemunhos reais. | F |

**[DECISÃO D3]** "Ligada às redes sociais" é entendido como: links, botão de WhatsApp, partilha e pré-visualizações bonitas. Mostrar o feed do Instagram dentro da página fica **fora do MVP**, porque exige tokens da Meta que expiram e dão manutenção.

### 5.2 Catálogo
| ID | Requisito | Prior. |
|----|-----------|--------|
| RF-10 | Lista de cursos publicados. | M |
| RF-11 | Página do curso: capa, descrição, o que vai aprender, público-alvo, programa (módulos e títulos das aulas, sem vídeo), duração total, preço, vídeo de apresentação e botão "Inscrever-me". | M |
| RF-12 | Se o aluno já tem acesso, o botão passa a "Continuar curso". Se tem pedido pendente, mostra "Pagamento em confirmação". | M |
| RF-13 | Uma aula pode ser marcada como **gratuita (amostra)** e fica visível a qualquer pessoa. | S |

### 5.3 Contas
| ID | Requisito | Prior. |
|----|-----------|--------|
| RF-14 | Registo com nome, e-mail, telefone e palavra-passe (mínimo 8 caracteres) e aceitação da política de privacidade. | M |
| RF-15 | Entrar e sair. A sessão mantém-se entre visitas até expirar. | M |
| RF-16 | Recuperação de palavra-passe. **[DECISÃO D4]** | M |
| RF-17 | Perfil: editar nome e telefone, mudar palavra-passe. | M |
| RF-18 | O e-mail é único. Não se permite mudar o e-mail no MVP. | M |

### 5.4 Compra e acesso
| ID | Requisito | Prior. |
|----|-----------|--------|
| RF-19 | Criar pedido de compra de um curso, com referência única (ex.: `CUR-2026-000123`). | M |
| RF-20 | Depois de criar o pedido, mostrar o resumo (curso, valor, referência) e o botão "Combinar pagamento no WhatsApp", que abre `wa.me` com o número configurado e uma mensagem preenchida (nome, curso, valor, referência). A plataforma **não mostra dados bancários** nem recebe pagamentos. | M |
| RF-21 | O mesmo botão está disponível em "Os meus pedidos" enquanto o pedido estiver pendente. | M |
| RF-22 | Ao confirmar, a administradora indica a forma de pagamento (`transferência`, `Multicaixa Express`, `numerário`, `outro`) e, se quiser, uma nota interna. O aluno não vê a nota interna. | M |
| RF-23 | Estados do pedido: `pendente` → `confirmado` ou `rejeitado`; também `cancelado` pelo aluno enquanto estiver pendente. | M |
| RF-24 | Ao confirmar, cria-se a inscrição e o aluno tem acesso logo. | M |
| RF-25 | Um aluno não pode ter dois pedidos pendentes nem pedir um curso a que já tem acesso. | M |
| RF-26 | O preço fica gravado no pedido no momento em que é criado. Mudar o preço do curso depois não altera pedidos existentes. | M |
| RF-27 | Duração do acesso: **[PRESSUPOSTO]** vitalício enquanto a plataforma existir. **[DECISÃO D6]** | M |
| RF-28 | Pagamento automático por gateway (Multicaixa/referência EMIS, AppyPay, etc.). | F |

### 5.5 Área do aluno
| ID | Requisito | Prior. |
|----|-----------|--------|
| RF-29 | "Os meus cursos": cartões com capa, progresso (%) e botão "Continuar". | M |
| RF-30 | "Os meus pedidos": lista com estado, valor, data e motivo de rejeição, se houver. | M |
| RF-31 | Leitor de aula: vídeo do YouTube incorporado, título, descrição em texto e lista lateral de módulos e aulas com indicação das concluídas. | M |
| RF-32 | Botões "Marcar como concluída", "Aula anterior" e "Aula seguinte". | M |
| RF-33 | Retomar na última aula aberta. | M |
| RF-34 | Só os alunos inscritos (e a administradora) recebem da API os IDs dos vídeos das aulas pagas. | M |
| RF-35 | Certificado de conclusão em PDF. | F **[DECISÃO D7]** |

### 5.6 Administração
| ID | Requisito | Prior. |
|----|-----------|--------|
| RF-36 | Painel com totais: pedidos pendentes, alunos, inscrições, receita confirmada no mês (Kz). | M |
| RF-37 | CRUD de cursos com estado `rascunho` / `publicado` / `arquivado`. Um curso com alunos inscritos não pode ser apagado, só arquivado. | M |
| RF-38 | CRUD de módulos e aulas, com reordenação (subir/descer). | M |
| RF-39 | Campo do vídeo aceita os formatos de URL do YouTube (`youtube.com/watch?v=`, `youtu.be/`, `youtube.com/shorts/`), extrai o ID e mostra a pré-visualização. | M |
| RF-40 | Imagem de capa do curso indicada por URL. **[PRESSUPOSTO]** No MVP não há upload de ficheiros (ver D8). | M |
| RF-41 | Lista de pedidos com filtro por estado, e ações confirmar e rejeitar (com motivo). | M |
| RF-42 | Lista de alunos com pesquisa por nome, e-mail ou telefone; detalhe com cursos e progresso. | M |
| RF-43 | Conceder e retirar acesso a um curso manualmente, com registo de quem o fez e quando. | M |
| RF-44 | Configurações: número de WhatsApp, texto da mensagem pré-preenchida, links das redes sociais e texto "sobre". | M |
| RF-45 | Desativar a conta de um aluno (deixa de conseguir entrar). | S |

---

## 6. Requisitos não funcionais

| ID | Área | Requisito |
|----|------|-----------|
| RNF-01 | **Custo** | Funciona inteiramente nos planos gratuitos do GitHub Pages, Render (Web Service gratuito) e MongoDB Atlas (cluster M0, 512 MB). Nenhuma funcionalidade do MVP pode exigir um serviço pago. |
| RNF-02 | **Arranque a frio** | No plano gratuito, o Render adormece a API depois de cerca de 15 minutos sem uso, e o primeiro pedido pode demorar 30 a 60 segundos. A landing page tem de **carregar e mostrar conteúdo sem esperar pela API** (conteúdo principal estático e cursos com um estado de carregamento elegante). A aplicação mostra uma mensagem clara ("A preparar a plataforma…") em vez de parecer avariada. |
| RNF-03 | **Desempenho** | Landing page com LCP abaixo de 2,5 s em 4G no telemóvel, com a API já acordada. Imagens otimizadas (WebP, tamanhos responsivos, carregamento diferido). |
| RNF-04 | **Mobile-first** | Pensado primeiro para ecrãs a partir de 360 px. Tudo utilizável com o polegar. |
| RNF-05 | **Segurança** | HTTPS em tudo. Palavras-passe com hash forte (bcrypt). Autorização verificada sempre na API. Limite de tentativas no login. Validação de todas as entradas. Nenhum segredo no front-end nem no repositório. |
| RNF-06 | **Privacidade** | Cumprir a Lei n.º 22/11 de Protecção de Dados Pessoais de Angola: recolher só os dados necessários, ter política de privacidade e permitir ao aluno pedir a eliminação da conta (no MVP, por contacto com a administradora). |
| RNF-07 | **Acessibilidade** | WCAG 2.1 nível AA: contraste suficiente (atenção ao dourado sobre creme), navegação por teclado, textos alternativos, campos com etiquetas. |
| RNF-08 | **Língua e formato** | Interface em português. Moeda no formato `20.000 Kz`. Datas `dd/mm/aaaa`. Fuso horário `Africa/Luanda`. |
| RNF-09 | **SEO** | Landing page e páginas de curso indexáveis, com título, descrição e etiquetas sociais. |
| RNF-10 | **Disponibilidade** | Sem SLA (planos gratuitos). A plataforma tem de recuperar sozinha depois de a API adormecer ou reiniciar. |
| RNF-11 | **Armazenamento** | Os dados têm de caber folgadamente em 512 MB: nada de ficheiros binários na base de dados. |
| RNF-12 | **Browsers** | As duas últimas versões do Chrome, Safari (iOS), Samsung Internet, Firefox e Edge. |

---

## 7. Páginas e ecrãs

### Públicas
| Página | Conteúdo |
|--------|----------|
| `/` Landing | Hero, sobre, cursos em destaque, como funciona, perguntas frequentes, redes sociais, rodapé com contactos. |
| `/cursos` | Lista de cursos publicados. |
| `/cursos/:slug` | Detalhe do curso. |
| `/entrar` | Login. |
| `/registar` | Criar conta. |
| `/recuperar` e `/redefinir` | Recuperação de palavra-passe (depende de D4). |
| `/privacidade` e `/termos` | Política de privacidade e termos de uso. |
| 404 | Página não encontrada, com links úteis. |

### Aluno (com sessão)
| Página | Conteúdo |
|--------|----------|
| `/checkout/:slug` | Resumo do pedido (curso, valor, referência) e botão "Combinar pagamento no WhatsApp". |
| `/conta/cursos` | Os meus cursos. |
| `/conta/pedidos` | Os meus pedidos. |
| `/conta/perfil` | Perfil e palavra-passe. |
| `/aprender/:slug/:aulaId` | Leitor de aula. |

### Administração (só administradora)
| Página | Conteúdo |
|--------|----------|
| `/admin` | Painel com totais. |
| `/admin/cursos` e `/admin/cursos/:id` | Lista e editor do curso (dados, módulos, aulas). |
| `/admin/pedidos` | Pedidos com filtros e ações. |
| `/admin/alunos` e `/admin/alunos/:id` | Lista e detalhe do aluno. |
| `/admin/configuracoes` | Pagamento, WhatsApp, redes sociais, texto "sobre". |

**[PRESSUPOSTO]** O "aplicativo" é uma **aplicação web responsiva** que se abre no browser do telemóvel. Não há app nativa nas lojas. Pode ser instalável como PWA numa fase futura. **[DECISÃO D9]**

---

## 8. Perfis e permissões

| Ação | Visitante | Aluno | Administradora |
|------|:---------:|:-----:|:--------------:|
| Ver landing, catálogo e detalhe de curso publicado | ✅ | ✅ | ✅ |
| Ver aulas de amostra gratuitas | ✅ | ✅ | ✅ |
| Criar conta / entrar | ✅ | — | — |
| Criar pedido de compra | — | ✅ (próprio) | ✅ |
| Ver pedidos | — | só os seus | todos |
| Ver vídeos de aulas pagas | — | só cursos com inscrição ativa | todos |
| Marcar progresso | — | só nos seus cursos | — |
| Editar perfil | — | só o seu | o seu + desativar alunos |
| Gerir cursos, módulos e aulas | — | — | ✅ |
| Confirmar/rejeitar pedidos, conceder/retirar acesso | — | — | ✅ |
| Ver lista de alunos e progresso | — | — | ✅ |
| Alterar configurações | — | — | ✅ |

Regras:
- Há apenas dois papéis com sessão: `aluno` e `admin`.
- A primeira conta de administradora é criada por um script de configuração inicial, nunca pelo registo público.
- Todas as verificações de papel e de posse (o pedido é deste aluno? este aluno está inscrito neste curso?) são feitas na API.

---

## 9. Requisitos de dados

Modelo concetual. O esquema detalhado fica no `DATABASE.md`.

| Entidade | Dados principais | Notas |
|----------|------------------|-------|
| **Utilizador** | nome, e-mail (único), telefone, hash da palavra-passe, papel, ativo, data de aceitação da privacidade, datas | Dados pessoais: proteger e não expor noutros contextos. |
| **Curso** | slug (único), título, descrição curta e longa, "o que vai aprender", público-alvo, imagem de capa (URL), vídeo de apresentação (ID YouTube), preço (Kz, inteiro), estado, destaque, ordem | |
| **Módulo** | curso, título, ordem | Pode ficar embutido no curso. |
| **Aula** | curso, módulo, título, descrição, ID do vídeo YouTube, duração (min), gratuita (sim/não), ordem | O ID do vídeo de uma aula paga é dado protegido. |
| **Pedido** | referência (única), aluno, curso, valor gravado, estado, forma de pagamento (registada pela administradora), nota interna, motivo de rejeição, quem confirmou e quando, datas | Histórico financeiro: nunca se apaga. |
| **Inscrição** | aluno, curso, origem (pedido ou manual), pedido, ativa, concedida por, datas | Única por aluno e curso. |
| **Progresso** | aluno, curso, aulas concluídas, última aula aberta, datas | |
| **Configurações** | WhatsApp, modelo da mensagem, redes sociais, texto "sobre" | Um só documento. |
| **Token de recuperação** | utilizador, hash do token, expiração, usado | Só se D4 incluir e-mail. |

Retenção: os pedidos e as inscrições guardam-se enquanto a conta existir. Se uma conta for eliminada, os dados pessoais são anonimizados, mas os registos financeiros mantêm-se.

---

## 10. Integrações

| Integração | Uso | Notas |
|------------|-----|-------|
| **YouTube (IFrame embed)** | Reproduzir aulas e vídeos de apresentação. | Não precisa de chave de API. Usa `youtube-nocookie.com`. **[DECISÃO D2-bis]** sobre a proteção dos vídeos (ver abaixo). |
| **Redes sociais** | Links, partilha e etiquetas Open Graph. | Sem API nem tokens. |
| **WhatsApp (click-to-chat `wa.me`)** | Contacto geral e combinação do pagamento de cada pedido. | Sem API: só links `wa.me` com mensagem pré-preenchida. |
| **MongoDB Atlas (M0)** | Base de dados. | Gratuito, 512 MB. |
| **Render (Web Service gratuito)** | API. | Adormece por inatividade (RNF-02). |
| **GitHub Pages** | Front-end estático (landing + aplicação). | **[PRESSUPOSTO]** O repositório tem de ser **público** para o Pages ser gratuito. |
| **E-mail transacional** | Recuperação de palavra-passe e, se aprovado, avisos de pedido confirmado. | Só se D4/D5 o aprovarem, com um fornecedor com plano gratuito (ex.: Brevo ou Resend). |

### Limitação importante dos vídeos no YouTube
O YouTube não tem forma de restringir um vídeo a quem pagou na nossa plataforma:
- **Não listado:** quem tiver o link consegue ver o vídeo, e um aluno pode partilhá-lo.
- **Privado:** só funciona convidando cada aluno pela conta Google, um a um, com um limite de 50 pessoas por vídeo. Não é viável.

**Proposta para o MVP:** vídeos **não listados**, sem o ID enviado a quem não tem acesso (RF-34), com incorporação a partir de `youtube-nocookie`, e uma nota nos termos de uso a proibir a partilha. Isto **dificulta** o acesso não autorizado, mas **não o impede**. **[DECISÃO D2-bis]**

---

## 11. Estados de carregamento, vazio e erro

| Contexto | Carregamento | Vazio | Erro |
|----------|-------------|-------|------|
| API a acordar (arranque a frio) | Mensagem "A preparar a plataforma… pode demorar até um minuto" com indicador animado discreto, depois de 3 s sem resposta. | — | Depois de 90 s: "Não foi possível ligar. Tentar de novo." |
| Cursos na landing | Esqueletos dos cartões. | Secção escondida e botão "Fala connosco no WhatsApp". | Esconder a secção, sem partir a página. |
| Catálogo | Esqueletos. | "Ainda não há cursos publicados. Volta em breve." | Mensagem e botão "Tentar de novo". |
| Detalhe de curso | Esqueleto. | — | 404 se o curso não existir ou não estiver publicado. |
| Os meus cursos | Esqueletos. | "Ainda não tens cursos." e botão "Ver cursos". | Mensagem e "Tentar de novo". |
| Os meus pedidos | Esqueletos. | "Ainda não fizeste pedidos." | Mensagem e "Tentar de novo". |
| Leitor de aula | Espaço do vídeo com proporção fixa e indicador. | Curso sem aulas: "As aulas estão a ser preparadas." | Sem acesso: 403 com link para o curso. Vídeo indisponível no YouTube: "Este vídeo não está disponível. Avisa a formadora." |
| Formulários | Botão desativado com "A enviar…". | — | Erros por campo, junto ao campo, e mensagem geral no topo. Os dados escritos não se perdem. |
| Admin: pedidos | Esqueletos. | "Não há pedidos pendentes." | Mensagem e "Tentar de novo". |
| Sessão expirada | — | — | Ir para `/entrar` com a mensagem "A tua sessão expirou." e voltar à página onde estava depois de entrar. |
| Sem internet | — | — | Faixa "Sem ligação à internet". |

---

## 12. Âmbito

### Dentro do MVP
- Landing page com redes sociais, WhatsApp, partilha e etiquetas Open Graph.
- Catálogo e detalhe de cursos.
- Contas de aluno (registo, entrar, sair, perfil, recuperação conforme D4).
- Compra com **pagamento combinado por WhatsApp** e confirmação pela administradora na plataforma.
- Área do aluno com leitor de aulas YouTube e progresso.
- Administração: cursos, módulos, aulas, pedidos, alunos e configurações.
- Páginas de privacidade e termos.

### Fora do MVP
- Gateway de pagamento automático.
- Venda de workshops **presenciais** e gestão de lugares e eventos (como o da imagem de referência). **[DECISÃO D10]**
- Certificados (D7).
- Questionários, exercícios, comentários e fóruns.
- Cupões, descontos, pacotes de cursos e subscrições.
- Vários formadores ou marketplace.
- App nativa e PWA instalável.
- Feed do Instagram incorporado.
- Upload de ficheiros (capas, materiais em PDF).
- Várias línguas.
- Login com Google ou Facebook.
- Aulas em direto.
- Proteção forte de vídeos (DRM ou alojamento próprio).

### Critérios de sucesso

**Lançamento** (verificável antes de publicar):
1. Um visitante consegue ir da landing page à compra, a administradora confirma, e o aluno vê a primeira aula **em menos de 5 minutos de interação** (sem contar o tempo do pagamento bancário).
2. Nenhum pedido à API devolve o ID de vídeo de uma aula paga a quem não está inscrito (verificado com testes).
3. A landing page carrega e é utilizável com a API adormecida.
4. Lighthouse no telemóvel com pontuação ≥ 90 em Acessibilidade e Boas práticas e ≥ 80 em Desempenho na landing page.
5. Custo mensal de infraestrutura: **0 Kz**.

**Negócio** (primeiros 3 meses, a validar com a dona do projeto):
- Taxa de conversão de visita ao curso em pedido: ≥ 3 %. **[PRESSUPOSTO]**
- Pedidos confirmados em menos de 24 h: ≥ 90 %.
- Alunos que concluem pelo menos 50 % do curso: ≥ 40 %. **[PRESSUPOSTO]**

---

## 13. Decisões que precisam de aprovação

| ID | Decisão | Proposta |
|----|---------|----------|
| **D1** | Marca | ✅ **Decidido:** Vanuza Cursos, uma só marca e formadora. Domínio próprio fica para depois (usa-se o endereço do GitHub Pages). |
| **D2** | Como se paga? | ✅ **Decidido:** o aluno faz o pedido e combina o pagamento pelo WhatsApp; a administradora confirma na plataforma. |
| **D2-bis** | Proteção dos vídeos no YouTube | Vídeos não listados, com o risco aceite de que podem ser partilhados. |
| **D3** | O que é "ligada às redes sociais"? | Links, WhatsApp, partilha e Open Graph. Sem feed incorporado. Quais são as redes e os perfis? |
| **D4** | Recuperação de palavra-passe | (a) por e-mail com um fornecedor gratuito (Brevo ou Resend), **recomendado**; ou (b) a administradora gera um link de redefinição e envia-o por WhatsApp. |
| **D5** | Avisar o aluno quando o pedido é confirmado | Mostrar na plataforma; e-mail só se D4 = (a). |
| **D6** | Duração do acesso a um curso | Vitalício. |
| **D7** | Certificados | Fora do MVP. |
| **D8** | Imagens de capa e da landing page | Ficheiros no próprio repositório do front-end ou URL externo. Sem upload no MVP. |
| **D9** | App nativa ou web | Web responsiva. PWA numa fase futura. |
| **D10** | Workshops presenciais (como o da imagem) | Fora do MVP. Só cursos em vídeo. |
| **D11** | Onde vive o código | Repositório **novo e público**, dedicado à plataforma (necessário para o GitHub Pages gratuito). Até lá, os documentos ficam em `plataforma-cursos/` neste repositório. |
| **D12** | Fotografia e textos da landing page | Usar as fotografias e textos fornecidos pela marca. A imagem de referência serve só de guia visual. |
