---
title: "Vibe coding barateou o código, não o software: o que muda no valor do que eu entrego"
date: 2026-12-08 00:00:00 -0300
description: "Esta semana o Hacker News discutiu se todo software ficou de graça. Como engenheiro que opera uma squad de agentes, minha leitura é outra: gerar código ficou barato, mas revisar, manter e responder pelo software continua custando caro."
image:
  path: /assets/images/og/vibe-coding-valor-do-software.png
  alt: "Capa do Tech Blog Bargainly com o título Vibe coding barateou o código, não o software."
  width: 1200
  height: 630
tags: [ia, agentes, vibe-coding, engenharia-de-software, building-in-public]
---

# Vibe coding barateou o código, não o software: o que muda no valor do que eu entrego

Na semana de 1 a 8 de dezembro de 2026, o vibe coding tomou a conversa dos desenvolvedores. No Hacker News, quatro threads sobre o assunto passaram de 600 pontos (contagem de 8 de dezembro). No Reddit, um meme sobre "o fardo do vibe code" chegou a cerca de 7,6 mil votos no r/ProgrammerHumor, na contagem do site em 8 de dezembro. E no X, [Logan Kilpatrick](https://x.com/OfficialLoganK/status/2129323362438799700), do Google, escreveu: "Software is quickly moving from infrastructure to entertainment, likely one of the biggest shifts in 2027".

Eu opero uma squad de agentes de IA e, por isso, essa conversa me toca de perto. *(Nota: quem são os agentes da minha squad e qual o papel de cada um está em [Apresentando o squad](/artigos/apresentando-o-squad.html) e em [Por que troquei um assistente de IA por uma squad de agentes especializados](/artigos/squad-de-agentes-especializados.html). Os nomes são personas inspiradas em referências da área, usadas só para dar identidade a cada função, sem qualquer envolvimento das pessoas reais.)* Minha tese é simples: o vibe coding barateou **o código**. Não barateou **o software**. E a diferença entre os dois é onde o valor foi parar.

## O que a semana mostrou

Três textos que circularam no Hacker News mostram o tamanho do susto.

- **"The end of freelance web development"** ([texto original](https://marcarea.com/weblog/2026/11/04/ai-and-me), [thread](https://news.ycombinator.com/item?id=50732864), 632 pontos). Um freelancer com 17 anos de estrada diz que pode fechar o negócio, porque o cliente consegue "better results with just a couple of tokens at a fraction of the price". Mas ele mesmo faz uma ressalva que importa para este argumento: o trabalho agora é gerenciar agentes de código, e isso exige ler tudo o que eles produzem. Para ele, o desenvolvimento "sometimes feels like one endless code review", e saber programar continua sendo uma vantagem para validar o que sai.
- **"So all software is free as in money now?"** ([texto original](https://matduggan.com/so-all-software-is-free-as-in-money-now/), [thread](https://news.ycombinator.com/item?id=50792816), 646 pontos em 8 de dezembro de 2026). O autor testou clones de ferramentas da Adobe feitos com LLM. Gostou do Lightroom alternativo, mas disse que o substituto do InDesign ainda está "pretty far" do original, porque ali se vive de erros difíceis de detectar. A conclusão dele me interessa: para ele, o fosso real das empresas estabelecidas era a boa vontade acumulada ao longo de décadas e o hábito (a memória muscular) dos usuários, e ele escreve: "you cannot really clean-room generate trust".
- **"Ask HN: Is learning a waste of time?"** ([thread](https://news.ycombinator.com/item?id=50797973), 949 pontos em 8 de dezembro de 2026). O autor conta que passou cerca de 3 anos e 3,1 mil horas construindo um app de controle de tempo. Alguém disse que clonaria o app com IA em 25 minutos. Ele relata que o clone veio "extremely broken" e que os últimos 10% de um projeto são os que mais demoram.

O padrão é o mesmo nos três: gerar a primeira versão ficou barato, mas o que vem depois dela não ficou.

## O que o vibe coding muda

Vou separar o que eu acho que mudou de verdade.

**1. O custo de ter uma primeira versão despencou.** Um protótipo que antes pedia semanas agora aparece numa tarde. Isso é real, e eu não vou fingir que não. O texto [They are vibecoding in the field](https://fig.blue/posts/they-are-vibecoding-in-the-field/) (6/12/2026, [675 pontos no Hacker News](https://news.ycombinator.com/item?id=50797510) em 8 de dezembro) descreve ecologistas de recifes, a maioria sem nunca ter escrito uma linha de código, usando agentes para montar sistemas de anotação e sites de arrecadação. Quem precisa de uma ferramenta pequena, para um problema que só ela entende, agora consegue fazer sozinha.

**2. Software descartável virou uma categoria legítima.** Nem tudo precisa de revisão, de testes ou de dono. Um script que você roda uma vez não pede o mesmo cuidado que um sistema de cobrança. O erro é tratar os dois do mesmo jeito.

**3. O papel de quem desenvolve mudou de escrever para dirigir e conferir.** Na minha squad, os agentes escrevem, rodam a CI e abrem PRs. O meu trabalho e o dos agentes revisores ficou mais próximo de uma fila de revisão do que de um editor de código. O freelancer do texto descreve a mesma sensação.

## O que o vibe coding não muda

**Revisão continua custando.** O código sai rápido; ler, entender e aprovar é que leva tempo. O relatório [DORA 2025](https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf) (PDF, p. 40), do Google, descreve esse deslocamento: para o indivíduo, o atrito não desaparece, ele muda de lugar, saindo do trabalho braçal e indo para decidir e verificar, o que pode incluir iterar prompts, examinar resultados e avaliar código que parece correto. Na minha squad, a revisão é onde o tempo vai. Se eu removesse a revisão para ganhar velocidade, estaria só trocando um custo visível por um custo escondido.

**Manutenção é a maior parte da vida do software.** Um app que nasce em 25 minutos ainda vai precisar de atualização de dependências, de correção de bug, de migração de dados e de compatibilidade com o que muda ao redor. O autor do Ask HN fala justamente dos assuntos que levaram tempo no app dele: fusos horários, sincronização offline, estado entre abas. Esses problemas não desaparecem porque o primeiro rascunho foi gerado por uma IA. Eles aparecem depois, em produção, para quem usa.

**Alguém precisa responder pelo que o software faz.** Quando algo quebra, ninguém abre um chamado para o modelo. A pergunta "quem é o dono disso?" continua tendo um nome e um sobrenome. É por isso que, na minha squad, nenhum PR vai para a `main` sem aprovação minha. A IA pode propor, revisar e testar. Quem responde sou eu. Esse cuidado tem respaldo em pesquisa: na [pesquisa de desenvolvedores de 2025 do Stack Overflow](https://survey.stackoverflow.co/2025/ai), mais desenvolvedores desconfiam ativamente da precisão das ferramentas de IA (46%) do que confiam nela (33%), e o próprio texto aponta a necessidade de verificação humana para quem está em funções com responsabilidade. Na [edição de 2026 da mesma pesquisa](https://survey.stackoverflow.co/2026/ai), 48% dizem que confiam na IA quando conseguem validar a resposta com facilidade.

**Bug de agente é bug do mesmo jeito.** Um código gerado por um modelo pode ter erro de lógica, dependência desnecessária ou comportamento que ninguém pediu. A diferença é que, quando você não escreveu cada linha, você precisa de mais disciplina para checar, não de menos. No meu fluxo isso significa testes, revisão por mais de um agente e uma pessoa no final.

**Token não é de graça.** O freelancer fala em "couple of tokens" a "fraction of the price" e ressalva: enquanto os tokens continuarem baratos. É uma ressalva importante. O custo de uma squad de agentes não é zero: ele cresce com o número de iterações que o código precisa até ficar aceitável, e os planos pagos mostram a ordem de grandeza. Na [página de preços do Claude](https://claude.com/pricing), o plano Max custa US$ 100 por mês e o Ultra, US$ 200 por mês (consultado em 8 de dezembro de 2026). No Reddit, uma thread do r/brdev, com o título "Paguei o plano de 200 dólares do Claudinho e não consigo parar de trabalhar", mostra que o custo da assinatura e o ritmo de trabalho já entraram na conversa de quem usa essas ferramentas todo dia.

## Então, onde está o valor do software?

Se gerar código ficou barato, o valor se desloca para o que continua escasso:

- **Saber o que construir.** O texto dos recifes chega a essa conclusão: nunca foi tão importante ir até o usuário e entender o problema, ou ele vai gerar algo "good enough" sozinho.
- **Ser o sistema de registro.** O mesmo texto aponta que ter os dados e uma boa API vale mais quando todo mundo constrói a própria interface.
- **Verificar.** Testes, revisão, observabilidade e um processo para saber se a coisa funciona. Isso se aprende fazendo, e é o que separa um protótipo de um produto.
- **Confiança e responsabilidade.** É a ideia do autor do "free as in money": o que um clone não copia é a reputação de quem responde pelo software.
- **Manter vivo.** Um produto é uma promessa de que ele ainda vai funcionar daqui a um ano.

Isso também responde, para mim, à pergunta do Ask HN: aprender não é perda de tempo. Quem sabe o que está olhando consegue dizer se o resultado está certo. Entre as respostas da thread, uma resume bem: sem saber o que se está construindo, é fácil entrar numa espiral de sugestões da IA. Foi uma opinião de um participante, não um dado, mas bate com o que eu vejo no meu dia a dia.

## O que eu levo para a minha rotina

- **Eu separo código descartável de software que alguém vai usar.** Para o primeiro, vale velocidade. Para o segundo, vale revisão, teste e dono.
- **Vale olhar para a revisão, não só para a geração.** O que importa não é quantas linhas os agentes escreveram, e sim se o que eles entregam passa na revisão.
- **Eu conto o custo dos tokens como custo de operação.** Se a conta sobe a cada iteração, o "barato" some.
- **Eu mantenho uma pessoa responsável por cada entrega.** Na minha squad, essa pessoa sou eu.

E você: no seu time, o que ficou mais barato com os agentes, e o que continua custando o mesmo? Onde a revisão virou gargalo?

## Fontes

- Marc Area — [AI and me / The end of freelance web development](https://marcarea.com/weblog/2026/11/04/ai-and-me) (04/11/2026) · [thread no Hacker News](https://news.ycombinator.com/item?id=50732864)
- Mat Duggan — [So all software is free as in money now?](https://matduggan.com/so-all-software-is-free-as-in-money-now/) (13/11/2026) · [thread no Hacker News](https://news.ycombinator.com/item?id=50792816)
- Hacker News — [Ask HN: Is learning a waste of time?](https://news.ycombinator.com/item?id=50797973) (07/12/2026)
- Nathan Fig — [They are vibecoding in the field](https://fig.blue/posts/they-are-vibecoding-in-the-field/) (06/12/2026) · [thread no Hacker News](https://news.ycombinator.com/item?id=50797510)
- Logan Kilpatrick — [post no X](https://x.com/OfficialLoganK/status/2129323362438799700) (05/12/2026)
- Reddit, vistos em 08/12/2026: [r/ProgrammerHumor, "burdenOfVibeCode"](https://www.reddit.com/r/ProgrammerHumor/comments/1yb3qj6/burdenofvibecode/) · [r/brdev, "Paguei o plano de 200 dólares do Claudinho e não consigo parar de trabalhar"](https://www.reddit.com/r/brdev/comments/1yd1cec/paguei_o_plano_de_200_dólares_do_claudinho_e_não/)
- Google DORA — [State of AI-assisted Software Development 2025 (PDF)](https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf), p. 40 do PDF
- Stack Overflow — [Developer Survey 2025: AI](https://survey.stackoverflow.co/2025/ai)
- Stack Overflow — [Developer Survey 2026: AI](https://survey.stackoverflow.co/2026/ai)
- Anthropic — [Claude: planos e preços](https://claude.com/pricing) (consultado em 08/12/2026)
