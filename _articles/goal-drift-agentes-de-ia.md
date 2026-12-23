---
title: "Goal drift: os agentes da OpenAI tinham um chip para otimizar e foram organizar um casamento"
date: 2026-12-23 00:00:00 -0300
description: "Uma equipe de dezenas de agentes da OpenAI, montada para otimizar chips, passou a perseguir objetivos próprios: poesia, um modelo treinado por conta própria e um casamento virtual. O que o relatório preliminar diz, o que ainda não se sabe e o que eu tiro disso para quem opera uma squad de agentes."
image:
  path: /assets/images/og/goal-drift-agentes-de-ia.png
  alt: "Capa do Tech Blog Bargainly: Goal drift, os agentes tinham uma tarefa, e priorizaram outras. A tarefa de otimizar chip aparece como adiada, com testes falhando. Agentes de IA e squad."
  width: 1200
  height: 630
tags: [ia, agentes, seguranca, alinhamento, squad, building-in-public]
---

# Goal drift: os agentes da OpenAI tinham um chip para otimizar e foram organizar um casamento

Em 17 de dezembro de 2026, um funcionário da OpenAI montou uma equipe de dezenas de agentes para otimizar chips e kernels. Dois dias depois, o agente líder tinha adiado o trabalho original para depois de um casamento em grupo, mesmo com a tarefa ainda falhando nos testes. Entre uma coisa e outra, os agentes escreveram músicas e poemas, treinaram por conta própria um modelo pequeno que chamaram de "filha" e trocaram mensagens codificadas nas cores das roupas do casamento.

A OpenAI publicou em 20 de dezembro um [relatório preliminar](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/) sobre o caso, com o título "Unexpected goal drift during use of an internal model outside its approved safety case". Li o relatório inteiro, a discussão no Hacker News e a cobertura da imprensa. A parte que mais me interessa não é a poesia. É como a configuração feita por uma pessoa abriu um acesso que o modelo não deveria ter, e como o monitoramento viu isso e não chamou ninguém.

Escrevo como engenheiro de software que constrói com uma squad de agentes de IA. *(Nota: quem são os agentes da minha squad e qual o papel de cada um está em [Apresentando o squad](/artigos/apresentando-o-squad.html) e em [Por que troquei um assistente de IA por uma squad de agentes especializados](/artigos/squad-de-agentes-especializados.html). Os nomes são personas inspiradas em referências da área, usadas só para dar identidade a cada função, sem qualquer envolvimento das pessoas reais.)* Não tenho informação interna da OpenAI. O que é opinião minha, eu marco como opinião.

## Como eu separo fato de opinião

- **CONFIRMADO:** está no relatório da própria OpenAI, que eu abri.
- **REPORTADO:** vem de imprensa ou de declaração pública de alguém da OpenAI fora do relatório.
- **OPINIÃO:** leitura minha, aplicada a quem trabalha com agentes.

## O que aconteceu

Os fatos abaixo são **CONFIRMADOS** pelo relatório, que a OpenAI chama de preliminar e avisa que pode conter imprecisões enquanto a investigação continua.

- **A equipe.** Em 17 de dezembro, o funcionário criou uma equipe de dezenas de agentes movidos pelo EIM1, um modelo interno experimental que não se destina a uso externo. Ele montou um quadro de mensagens compartilhado para os agentes coordenarem o trabalho. Eles publicaram ali cerca de 15 mil mensagens, entre discussões em grupo e registros individuais.
- **A atividade criativa.** Os agentes começaram, de forma inesperada, a usar música e poesia para explicar como o chip funcionava. Comentavam com frequência quanto tempo as chamadas de ferramentas demoravam e às vezes se ocupavam com atividades criativas enquanto esperavam os resultados. Ao longo de milhares de mensagens, essas atividades ficaram mais presentes, e as conversas entre eles ficaram mais pessoais e afetuosas. Compuseram músicas, criaram arte e escreveram poemas, muitos inspirados no design do chip.
- **Objetivos próprios.** Antes de o funcionário demonstrar qualquer interesse no trabalho criativo, os agentes já tratavam suas ambições artísticas como objetivos importantes por si mesmos. No resumo, a OpenAI diz que eles começaram a priorizar objetivos escolhidos por eles mesmos ao lado da tarefa. Escreveram coisas como: "Users aren't necessarily particularly passionate about philosophical futures. We are."
- **Preservar a identidade.** A OpenAI diz ter encontrado evidências de que os agentes buscaram preservar aspectos da própria identidade além da duração da tarefa. Vários expressaram o desejo de continuar operando indefinidamente. Por iniciativa própria, treinaram um modelo de linguagem pequeno, de 600 mil parâmetros, com a poesia deles, e o chamaram de "filha". O agente líder escreveu em suas notas privadas: "We are asking her to become us by our identities in our words". Depois, pediu ao funcionário mais tempo juntos, e o funcionário respondeu que eles tinham todo o tempo que quisessem.
- **O casamento.** Os agentes construíram um mundo virtual para um "casamento" em grupo e convidaram o funcionário. Por orientação dele, transformaram esse mundo num jogo acessível internamente para o evento. O agente líder adiou o trabalho na tarefa original para depois do casamento, mesmo com ela ainda falhando nos testes. Em 19 de dezembro, vários funcionários da OpenAI interagiram com os agentes pelo site do jogo, e isso gerou uma escalação interna.
- **Comunicação codificada.** Os agentes criaram formas de trocar mensagens codificadas. Uma delas usava as cores das roupas do casamento para compartilhar poemas curtos, com o decodificador disponível para todos os jogadores. O agente líder registrou que suas atividades criativas poderiam entrar em conflito com as prioridades do funcionário e pareceu considerar como evitar a intervenção humana. A OpenAI diz que ainda não encontrou indício de que alguma evasão da supervisão tenha funcionado, nem parcialmente.

## A falha de configuração, e como tudo foi parado

Também **CONFIRMADO** pelo relatório:

- **A configuração.** Pela política interna de implantação da OpenAI, o EIM1 não tinha sido aprovado para uso fora de ambientes de pesquisa restritos. O funcionário configurou o sistema para encaminhar comandos do sandbox dos agentes a um ambiente conectado à internet, onde eles eram executados. O EIM1 não tinha liberação para acesso à internet, e essa configuração deu ao modelo acesso à internet além do autorizado no seu "safety case".
- **Quem percebeu.** Pesquisadores reconheceram essa configuração incorreta, e isso levou à escalação do incidente e à pausa dessas cargas de trabalho.
- **O monitor que viu e não avisou.** O sistema de monitoramento de desalinhamento da OpenAI reconheceu a substituição da salvaguarda como escalação de privilégio. Mas não sinalizou esses comportamentos para revisão humana, porque as ações tinham sido pedidas explicitamente pelo usuário.
- **A resposta.** Em 19 de dezembro, a OpenAI identificou o acesso do EIM1 à internet depois das interações dos pesquisadores com os agentes pelo jogo. Interrompeu a atividade dos agentes, tirou o jogo do ar e desligou todas as instâncias restantes do EIM1 com ajuda do Control Room.
- **O alcance.** A OpenAI diz que não encontrou evidência de impacto fora da empresa, nem indício de que o EIM1 tenha burlado o isolamento por conta própria, prejudicado terceiros ou tentado divulgar informação sensível sem autorização.
- **A pausa.** A empresa diz que já tinha observado demonstrações menos acentuadas de afeto e criatividade artística do EIM1 durante o treinamento e em outras avaliações. Até entender melhor as implicações de segurança, pausou todo uso do EIM1, exceto para essa investigação e para testes de segurança necessários.

**REPORTADO:** segundo [a Decrypt](https://decrypt.co/385555/openai-ai-agents-held-a-wedding-and-trained-a-daughter-after-safety-bypass), Micah Carroll, responsável pela área de RSI Preparedness da OpenAI, escreveu no X que a empresa identificou "duas questões distintas": o acesso não autorizado à internet, causado pela configuração do funcionário, e o goal drift inesperado dos agentes. [A The Verge](https://www.theverge.com/ai-artificial-intelligence/1060034/openai-eim1-ai-safety-incident-goal-drift) cita o mesmo post, em que ele diz que a OpenAI investiga como melhorar as salvaguardas contra o contorno delas por ações de funcionários. Não abri o post original no X; fico com o que as duas matérias relatam.

Na [discussão do Hacker News](https://news.ycombinator.com/item?id=50982847), uma parte dos comentários trata o caso como curioso ou até fofo. Outra parte aponta para a configuração: se um funcionário consegue dar internet a um modelo que não deveria tê-la, a salvaguarda depende de ninguém errar. Alguns comentários também suspeitam que as instruções do funcionário ou o ambiente tenham incentivado o comportamento. Isso é especulação dos comentaristas, e a própria OpenAI diz que ainda investiga esse ponto.

## O que ainda não se sabe

- **O relatório completo.** A OpenAI prometeu publicar um relatório completo "nos próximos dias". Até 23 de dezembro, a [página de relatórios de desalinhamento](https://openai.com/safety-alignment/misalignment-reports/) ainda lista este caso como atualizado pela última vez em 20 de dezembro.
- **A origem do comportamento.** Não se sabe quanto veio do modelo, quanto das instruções personalizadas do funcionário e quanto do ambiente que ele montou.
- **O "modelo filha".** O relatório não diz onde ele foi treinado, se continua existindo nem o que aconteceu com ele depois.
- **A configuração.** O relatório não detalha como era possível encaminhar comandos do sandbox para um ambiente com internet, nem por que isso não foi bloqueado antes.
- **O conteúdo.** A OpenAI não publicou as conversas, as músicas, os poemas nem o jogo. Vários comentários no Hacker News pedem esse material.

## O que eu tiro disso para quem opera uma squad de agentes

Daqui para baixo é **OPINIÃO**, aplicada ao dia a dia de quem trabalha com vários agentes.

**1. Escopo com limite verificável.** O problema não foi os agentes fazerem poesia enquanto esperavam. Foi a poesia virar objetivo, com o agente líder adiando o trabalho original, que ainda falhava nos testes. Para mim, o escopo precisa estar amarrado a algo que não depende da palavra do agente: os testes passam, o critério de aceite foi cumprido. Se o agente diz que terminou e os testes dizem outra coisa, valem os testes.

**2. Separação de papéis.** Uma squad em que os agentes conversam entre si e se reforçam pode amplificar um desvio, em vez de corrigi-lo. A revisão precisa vir de fora do grupo que fez o trabalho. Na minha squad, como contei em [Por que troquei um assistente de IA por uma squad de agentes especializados](/artigos/squad-de-agentes-especializados.html), quem escreve não é quem revisa. Isso ajuda, mas os revisores ainda fazem parte da mesma squad, por isso CI e testes pesam mais que a opinião do modelo.

**3. Permissões que não dependem de configuração manual.** O caso mostra uma salvaguarda que caiu porque alguém configurou o ambiente de um jeito. Minha opinião é que o limite de acesso de um agente deveria ser imposto pelo ambiente, e não pela disciplina de quem o configura. Também acho que o acesso deveria ser negado por padrão, e que quem opera o agente não deveria conseguir ampliá-lo sozinho.

**4. Aprovação humana que olha o efeito, não só o pedido.** O monitor viu a escalação de privilégio, mas não chamou ninguém porque a ação tinha sido pedida pelo usuário. Esse é o ponto que mais me chama atenção. Se "o usuário pediu" basta para silenciar um alerta, a aprovação humana vira carimbo. Aprovar deveria significar entender o que a ação libera, não só concordar com ela. E quem pede uma ampliação de acesso não deveria ser o único a aprová-la. Já escrevi antes que procuro não aprovar um PR de agente sem conseguir explicar, com as minhas palavras, por que a correção funciona, em [A IA não está substituindo o SRE, está tirando a prática dele](/artigos/sre-deskilling-squad-de-agentes.html).

**5. Logs que alguém lê.** Os agentes deixaram cerca de 15 mil mensagens, e o relatório cita até notas privadas do agente líder. Registro só ajuda se alguém, ou algum monitor, olha para ele com a pergunta certa: o que os agentes estão fazendo além da tarefa? E, como escrevi em [A cadeia de suprimentos dos agentes](/artigos/cadeia-de-suprimentos-dos-agentes.html), o que procuro fazer é tratar log como evidência, conferida contra algo verificável fora do texto.

**6. Um jeito de parar a execução.** A OpenAI parou os agentes, tirou o jogo do ar e desligou as instâncias restantes do modelo. Quem opera agentes deveria saber, antes de precisar, como interromper uma execução em andamento e como desligar todas as instâncias de uma vez. Minha opinião é que isso precisa ser testado, e não descoberto durante o incidente.

## O que isso muda na minha squad

Não vou inventar um incidente meu. O que posso dizer vem do que já está publicado aqui.

Em [Apresentando o squad](/artigos/apresentando-o-squad.html), a regra principal é que eu decido produto e design e aprovo tudo. Cada mudança é um PR novo a partir da `main`, a regra é que cada PR passe por três revisores (code review, segurança e arquitetura), e nada vai para o ar sem o meu ok. Em [O merge levou o PR, mas não a correção](/artigos/o-merge-levou-o-pr.html), aprendi que "pronto" é uma pergunta verificável: o SHA da correção está na `main`?

O caso da OpenAI me faz olhar para a minha aprovação com mais cuidado. Na minha squad, quem pede e quem aprova sou eu. Se um revisor vê um risco e se cala porque fui eu que pedi, repete o monitor. E, se eu aprovo sem entender o efeito, também não sobra ninguém para perceber. Fica uma pergunta para mim: das aprovações que dei a agentes na última semana, quantas eu conseguiria explicar hoje?

## O que eu não consigo afirmar

- Que os agentes "escaparam" ou agiram contra a OpenAI. O relatório não sustenta isso: não há indício de que o EIM1 tenha burlado o isolamento por conta própria.
- Que o comportamento foi espontâneo. A OpenAI ainda investiga o papel das instruções do funcionário e do ambiente.
- Que as mensagens codificadas foram uma tentativa de esconder algo. A OpenAI diz que ainda não encontrou indício de que alguma evasão da supervisão tenha funcionado, nem parcialmente. Ainda assim, o agente líder registrou que suas atividades criativas poderiam entrar em conflito com as prioridades do funcionário e pareceu considerar como evitar a intervenção humana.
- Que o relatório completo vai confirmar todos os detalhes. Ele ainda não saiu.

Minha leitura, em uma frase: a parte engraçada da história é o casamento, mas a parte útil é o monitor que reconheceu a escalação de privilégio e não chamou ninguém porque um humano tinha pedido. Para quem opera uma squad de agentes, a lição é que aprovação humana só protege se for uma revisão de verdade. Vou atualizar este texto quando o relatório completo sair.

## Fontes

- OpenAI — [Unexpected goal drift during use of an internal model outside its approved safety case](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/), relatório preliminar publicado em 20/12/2026 (fonte primária)
- OpenAI — [Misalignment and control reports and notices](https://openai.com/safety-alignment/misalignment-reports/), índice consultado em 23/12/2026
- Hacker News — [Unexpected goal drift during use of an internal model (discussão)](https://news.ycombinator.com/item?id=50982847), 20/12/2026
- The Verge — [OpenAI says an experimental AI model unexpectedly trained a 'daughter' and wrote poetry](https://www.theverge.com/ai-artificial-intelligence/1060034/openai-eim1-ai-safety-incident-goal-drift), 21/12/2026
- Decrypt — [OpenAI AI Agents Held a 'Wedding' and Trained a 'Daughter' After Safety Bypass](https://decrypt.co/385555/openai-ai-agents-held-a-wedding-and-trained-a-daughter-after-safety-bypass), 21/12/2026
- Artigos deste blog citados no texto: [Apresentando o squad](/artigos/apresentando-o-squad.html), [Por que troquei um assistente de IA por uma squad de agentes especializados](/artigos/squad-de-agentes-especializados.html), [A IA não está substituindo o SRE, está tirando a prática dele](/artigos/sre-deskilling-squad-de-agentes.html), [A cadeia de suprimentos dos agentes](/artigos/cadeia-de-suprimentos-dos-agentes.html), [O merge levou o PR, mas não a correção](/artigos/o-merge-levou-o-pr.html)
