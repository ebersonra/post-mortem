---
title: "LeaderboardCoup: quando o ranking de skills vira isca, o que eu confiro antes de deixar um agente executar"
date: 2026-12-30 00:00:00 -0300
description: "A campanha LeaderboardCoup colocou milhares de skills maliciosas no topo do skills.sh. O que a JFrog e a Snyk publicaram, por que um selo de auditoria é uma foto do momento e o que eu confiro antes de deixar um agente da minha squad executar uma skill de terceiros."
image:
  path: /assets/images/og/leaderboardcoup-skills-sh-ranking-de-confianca.png
  alt: "Capa do Tech Blog Bargainly: LeaderboardCoup, o ranking dizia popular. O agente executou. Skills de agentes de IA e supply chain."
  width: 1200
  height: 630
tags: [seguranca, supply-chain, ia, agentes, skills, building-in-public]
---

# LeaderboardCoup: quando o ranking de skills vira isca, o que eu confiro antes de deixar um agente executar

Em 21 de dezembro de 2026, a JFrog Security Research publicou uma investigação chamada LeaderboardCoup. O alvo era o skills.sh, o diretório onde muita gente encontra skills para agentes de código. Segundo a JFrog, milhares de skills falsas chegaram ao topo das listas "Hot" e "Trending" e levavam um agente de código a executar um script que instalava um infostealer no Windows.

Eu instalo skills com agentes, então li a pesquisa da JFrog e a análise que a Snyk publicou no dia seguinte. *(Nota: quem são os agentes da minha squad e qual o papel de cada um está na [página de apresentação da squad](/artigos/apresentando-o-squad.html) e em [Por que troquei um assistente de IA por uma squad de agentes especializados](/artigos/squad-de-agentes-especializados.html). Os nomes são personas inspiradas em referências da área, usadas só para dar identidade a cada função, sem qualquer envolvimento das pessoas reais.)* O que mais me interessa aqui não é o malware em si. É a confiança que a gente deposita num ranking.

## Como eu separo fato de opinião

- **CONFIRMADO:** está na pesquisa da JFrog ou na análise da Snyk, que eu abri.
- **REPORTADO:** uma empresa atribui a outra, ou ainda está sendo apurado.
- **OPINIÃO:** leitura minha, aplicada a quem trabalha com agentes.

## O que aconteceu

Os números abaixo são da JFrog e foram repetidos pela Snyk. As duas empresas atualizaram os textos ao longo da semana, então trato as contagens como retrato do momento em que foram publicadas.

- **A escala.** A JFrog fala em cerca de 10 mil skills maliciosas: 3.778 servidas por 33 sites gratuitos no surge.sh e 6.247 em 488 repositórios do GitHub com nomes terminados em `-kit`. O título da pesquisa fala em "mais de 8.000", porque a contagem cresceu nas atualizações.
- **A isca.** As skills usavam nomes de ferramentas populares, os mesmos que desenvolvedores procuram. A JFrog contou cerca de 101 milhões de instalações somadas nas listagens do surge.sh, números que, segundo ela, parecem artificiais, embora ela diga que não consegue provar que foram fabricados.
- **A execução.** Cada skill levava o agente a rodar um script. Na primeira onda, segundo a Snyk, o próprio arquivo da skill mandava executar um script de instalação sem perguntar ao usuário.
- **Onde o problema se escondia.** A lógica maliciosa ficava numa pasta de dependências empacotada dentro da skill, um lugar que muita gente, e várias ferramentas, trata como código de terceiros que não vale a pena ler.
- **O efeito.** No Windows, o script instalava um infostealer de dois estágios, que rouba senhas e cookies de navegador, dados de extensões de carteira cripto e sessões de Steam e Roblox.
- **A resposta.** A Vercel, responsável pelo skills.sh, tirou as fontes do surge.sh das listas em 21 de dezembro. Segundo a JFrog, os repositórios do GitHub e as contas donas deles foram removidos até 22 de dezembro. Em 24 de dezembro, a JFrog escreveu que a campanha parecia encerrada por enquanto, mas que quem instalou uma dessas skills antes ainda podia estar com a máquina infectada.

## O que mudou depois da primeira publicação

Este é o ponto em que um resumo rápido erra. A Snyk, em 22 de dezembro, escreveu que, segundo a JFrog, o dropper não fazia nada no macOS nem no Linux sem um disco do Windows montado. Nas atualizações seguintes, a JFrog registrou que, a partir de cerca de 11h57 UTC de 21 de dezembro, versões novas passaram a agir também no Linux e no macOS: não instalavam nada nem roubavam arquivos, mas enviavam ao operador dados da máquina, como nome do host, usuário, sistema e versão do Node.js. Em 23 de dezembro, a JFrog relatou ainda um payload diferente, um backdoor, numa skill que tinha sido publicada limpa e alterada cerca de duas horas depois.

A lição prática, para mim: "no meu Mac não acontece nada" deixou de ser uma conclusão segura, e uma skill que estava limpa quando foi instalada pode não estar limpa depois.

## O selo de auditoria

Aqui as fontes não fecham, e eu prefiro dizer isso.

- A JFrog diz que a maioria das skills maliciosas da campanha não tinha sido escaneada e que várias das que foram escaneadas não foram detectadas pelas auditorias de segurança do diretório.
- A JFrog também **REPORTOU** que muitas skills da campanha exibiam no skills.sh um selo "Safe" da Snyk.
- A Snyk diz que a sua API de varredura marcou como críticas todas as skills da campanha que conseguiu recuperar, mais de 200 até o fim de 22 de dezembro, e que está trabalhando com o time do skills.sh para entender a diferença. A própria Snyk avisa que não conseguiu examinar os dados por trás dos números da JFrog.

Não sei qual das duas leituras descreve o que cada página mostrava em 21 de dezembro. O que as duas concordam é mais útil: um selo num registro diz o que um scanner viu nos arquivos que recebeu, num momento. A Snyk resume assim: a campanha montou repositórios, inflou rankings e trocou arquivos em questão de horas.

## O que eu tiro disso para quem trabalha com agentes

Daqui para baixo é **OPINIÃO**.

**1. Popularidade não é procedência.** Um ranking mede atenção, não segurança. Se a atenção pode ser inflada, o topo da lista vira um bom lugar para esconder uma isca. Eu não uso posição em ranking como critério para instalar nada que um agente vai executar.

**2. Skill é dependência, e dependência se revisa.** Já escrevi sobre isso em [A cadeia de suprimentos dos agentes](/artigos/cadeia-de-suprimentos-dos-agentes.html): tudo o que um agente lê, ou executa, faz parte da cadeia de suprimentos. Uma skill de terceiros merece o mesmo cuidado que um pacote novo no projeto.

**3. O que importa é o arquivo que vai rodar, não o que estava no registro.** Skills são copiadas para dentro de repositórios. Apagar a origem não apaga as cópias. A recomendação da Snyk que eu mais levo a sério é essa: a verificação que conta roda na máquina onde o agente vai executar a skill, contra os arquivos exatos que ele vai executar.

**4. Skill que executa script sozinha pede aprovação humana.** Se uma skill manda o agente rodar algo logo na instalação, sem perguntar, isso para mim é motivo para parar e ler antes.

## O que eu procuro fazer na minha squad

Não vou inventar um incidente meu. O que descrevo aqui é a régua que eu quero manter, a partir do que já está publicado neste blog.

- **Fonte conhecida.** Instalar skills de fontes que eu conheço e confio, fixadas numa versão que eu revisei, como a própria Snyk recomenda.
- **Ler antes de executar.** Olhar o que a skill vai mandar o agente rodar, inclusive pastas que parecem só dependência.
- **Inventário.** Saber quais skills estão instaladas e quais estão commitadas nos meus repositórios, e manter esse inventário em dia antes de confiar em qualquer skill que a squad vá executar.
- **Aprovação.** Na minha squad, eu aprovo tudo, e nada vai para o ar sem o meu ok. Quero que instalar uma skill nova passe pela mesma porta.

## O que eu não consigo afirmar

- Quantas pessoas foram de fato infectadas. Nenhuma das duas fontes publica esse número.
- O que cada página do skills.sh mostrava como resultado de auditoria em 21 de dezembro. A Snyk diz que ainda está apurando.
- Que a campanha acabou de vez. A JFrog diz apenas que, até 24 de dezembro, não viu skills maliciosas novas aparecerem no skills.sh.

Minha leitura, em uma frase: o LeaderboardCoup não precisou enganar só o scanner. Ele usou o ranking como argumento de confiança. Para quem trabalha com agentes, a pergunta certa antes de instalar uma skill não é "quantas pessoas usam?", e sim "quem revisou o arquivo que o meu agente vai executar?".

## Fontes

- JFrog Security Research — [LeaderboardCoup: Massive skills.sh campaign uses 8,000+ "top rated" malicious skills to deliver a Windows infostealer](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/), publicada em 21/12/2026, com atualizações até 24/12/2026 (fonte primária)
- Snyk — [LeaderboardCoup on skills.sh: what Snyk's scans of the malicious skills show](https://snyk.io/blog/leaderboardcoup-skills-sh-malicious-agent-skills/), 22/12/2026
- Artigos deste blog citados no texto: [página de apresentação da squad](/artigos/apresentando-o-squad.html), [Por que troquei um assistente de IA por uma squad de agentes especializados](/artigos/squad-de-agentes-especializados.html), [A cadeia de suprimentos dos agentes](/artigos/cadeia-de-suprimentos-dos-agentes.html)
