---
title: "RSA-2048 continua de pé. O alerta da IA em criptografia, não"
date: 2026-12-15 09:00:00 -0300
description: "Um boato disse que a IA quebrou o RSA-2048 e o Musk repetiu. Fui às fontes primárias: nenhuma quebra pública, mas NSA, OpenAI e Anthropic confirmaram descobertas sem nome que mudaram o prazo de migração. O que é confirmado, o que é reportado, o que é boato, e o que um engenheiro faz agora."
image:
  path: /assets/images/og/ia-rsa-2048-boato-ou-fato.png
  alt: "Capa do Tech Blog Bargainly: RSA-2048 continua de pé. O alerta, não. IA e criptografia, boato ou fato."
  width: 1200
  height: 630
tags: [ia, criptografia, pos-quantica, seguranca, agentes, building-in-public]
---

# RSA-2048 continua de pé. O alerta da IA em criptografia, não

No domingo, 29 de novembro de 2026, o Elon Musk respondeu a um post no X que dizia haver rumores de que um laboratório de IA de ponta tinha quebrado o RSA-2048. A resposta foi `I've heard this from a few people`, "ouvi isso de algumas pessoas". Com essa frase, um rumor sem nome, sem prova e sem laboratório virou manchete no mundo todo, e a agência de segurança de TI da Alemanha (BSI) disse à Reuters que revisava a alegação.

Passados 16 dias, o quadro é diferente do boato, mas não é tranquilizador. **Ninguém mostrou em público uma quebra do RSA-2048.** Ao mesmo tempo, a NSA, a OpenAI e a Anthropic confirmaram que pesquisadores das duas empresas, testando modelos ainda não lançados, encontraram fraquezas em criptografia que está em uso hoje, sem dizer em qual algoritmo. Este texto separa o que é provado do que é rumor, usando as fontes primárias que consegui abrir. Ele cobre o que saiu até 15 de dezembro de 2026.

Escrevo como engenheiro de software que constrói com uma squad de agentes de IA. *(Nota: quem são os agentes da minha squad e qual o papel de cada um está em [Apresentando o squad](/artigos/apresentando-o-squad.html) e em [Por que troquei um assistente de IA por uma squad de agentes especializados](/artigos/squad-de-agentes-especializados.html). Os nomes são personas inspiradas em referências da área, usadas só para dar identidade a cada função, sem qualquer envolvimento das pessoas reais.)* Não sou criptógrafo e não tenho informação privilegiada de nenhuma empresa ou governo. O que é opinião minha, eu marco como opinião.

## Como eu rotulo cada afirmação

Numa história cheia de fonte anônima, o rótulo importa mais do que o adjetivo. Uso quatro:

- **CONFIRMADO:** abri a fonte primária (comunicado oficial, página do autor, repositório, post da empresa) e ela diz isso.
- **REPORTADO:** vem de imprensa séria, muitas vezes com fonte anônima, sem como checar de forma independente.
- **BOATO:** afirmação sem prova pública.
- **INFERÊNCIA:** leitura de especialista sobre sinais indiretos. Não é fato.

## O que o boato dizia, e o que está provado sobre o RSA-2048

O boato nasceu em 28 de novembro, num post de um desenvolvedor no X que falava em "rumores" de que um laboratório de ponta tinha quebrado o RSA de 2048 bits, sem nomear o laboratório e sem evidência. **[BOATO]** Em 2 de dezembro, a [Reuters (via CNN Brasil)](https://www.cnnbrasil.com.br/economia/money/tecnologia/medo-da-criptografia-por-ia-diminui-mas-surgem-novos-temores-de-seguranca/) registrou que nenhum laboratório de IA tinha afirmado publicamente ter quebrado o RSA, e que o Musk tinha escrito que ouviu aquilo "de algumas pessoas". Que ele escreveu isso é **CONFIRMADO** por várias fontes; não consegui abrir o post original no X. O conteúdo da frase continua sendo um **BOATO**: ele repassou um rumor, não confirmou nada. "Ouvi dizer" e "confirmo" são afirmações diferentes.

Também em 30 de novembro, o BSI, a agência de segurança de TI da Alemanha, disse à Reuters que seus criptógrafos estavam revisando o assunto de forma intensiva. **[REPORTADO]** Não consegui abrir a matéria da Reuters (li o relato em [Clash Report](https://clashreport.com/world/articles/germany-bsi-rsa-2048-claim-tt39tyypyxn) e [Dr. Web](https://www.drweb.de/bsi-prueft-rsa-2048-verschluesselung/)) e não encontrei nenhuma conclusão pública do BSI até hoje.

O que existe de concreto sobre IA e RSA em 2026 são três resultados, todos bem menores que o boato:

- **RSA-896, 19 de setembro. [CONFIRMADO]** Stephen Weis, da Anthropic, [fatorou o desafio RSA-896 com o Claude](https://saweis.net/posts/rsa-896.html). O Claude portou o software CADO-NFS para GPUs e orquestrou a execução em até 2.048 GPUs, ao longo de 10 dias, cerca de 30 GPU-anos. O próprio Weis escreve que isso não melhorou de forma relevante o algoritmo (o GNFS) e que não afeta a segurança de chaves RSA-2048 em uso, mas que RSA-1024 está vulnerável a quem tem frotas de GPUs de data center.
- **RSA-260, 3 de setembro. [REPORTADO]** Eric Lu, da Cognition, publicou a fatoração do RSA-260 (862 bits) usando agentes Devin para portar o mesmo software para GPUs, segundo o [postquantum.com](https://postquantum.com/security-pqc/rsa-896-factored-claude-gpus/). Não abri o texto original da Cognition.
- **RSA-1024 legado, 6 de novembro. [REPORTADO]** A Google DeepMind anunciou (data segundo o [Tekimobile](https://tekimobile.com/noticia/rsa-2048-quebrada-ia-musk/)) que agentes de IA, com supervisão humana e criptógrafos da UC San Diego e do Inria, acharam dois jeitos de baratear ataques contra RSA de 1024 bits. Pelo [SecurityWeek](https://www.securityweek.com/google-deepminds-ai-agents-make-1024-bit-rsa-keys-cheaper-to-attack/), um deles é estimativa teórica ainda não implementada, e Pushmeet Kohli, da DeepMind, diz que só sistemas obsoletos de 1024 bits são afetados. Não consegui abrir o post primário da DeepMind (Kohli, no X), por isso o rótulo é REPORTADO.

Conclusão desta parte: as fatorações por IA já executadas (RSA-260 e RSA-896) usaram o método clássico já conhecido, com mais hardware e engenharia, e pararam longe do 2048. A DeepMind relatou melhorias, em parte só teóricas, contra RSA-1024, sem efeito sobre o 2048. **Nenhum método público, com ou sem IA, quebra um RSA-2048 bem gerado.** Isso vale até 15 de dezembro e eu não consigo dizer por quanto tempo.

## Os quatro papers da Anthropic e o ataque "galáctico"

Em 30 de novembro a Anthropic publicou quatro papers sobre criptografia de reticulados (lattices), com formalização em Lean 4 no [repositório anthropics/formal-math](https://github.com/anthropics/formal-math/commit/44431b0b294e191241f480adc840c811fda1f44e). **[CONFIRMADO]** (Confirmei o commit. Não li os papers; me apoio na avaliação independente abaixo.)

Reticulados são a matemática por trás do ML-KEM e do ML-DSA, os padrões pós-quânticos do NIST. Ou seja, **esses papers não são sobre o RSA.** O ataque descrito é quântico, ou seja, precisa de um computador quântico grande, que não existe.

A avaliação independente veio do [Cryptography Incident Review Group (CIRG)](https://cirg.org/statements/1/), que recebeu os resultados em 16 de novembro. **[CONFIRMADO]** Contra os padrões como estão implantados, diz o grupo, o ataque exige "vastly more computation" do que os melhores ataques anteriores, e "the scale of the new attack is galactic". O significado é assintótico: se os padrões fossem escalados de certa forma, a segurança quântica cresceria mais devagar do que se achava. O grupo espera que o ataque melhore e recomenda continuar a migração, usar o nível de segurança mais alto possível, adotar híbridos e projetar sistemas ágeis.

## O que realmente mudou: as "descobertas" sem nome

A parte que mudou o jogo veio dois dias depois.

**2 de dezembro. [CONFIRMADO]** A [NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) recomendou aos donos, operadores e fornecedores de sistemas de segurança nacional dos EUA que acelerem imediatamente a transição para criptografia pós-quântica ("immediately accelerate the transition to post-quantum cryptography"). O comunicado diz que empresas de IA de ponta divulgaram ao governo "recent discoveries that impact the security of some cryptographic systems currently in use". Na [declaração conjunta de NSA, CISA e do Escritório do Diretor Nacional de Cibersegurança](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities), a avaliação é que esses avanços "do not present an immediate and widespread threat". Nenhum comunicado diz qual criptografia nem qual empresa. A NSA acrescenta que "adversaries are already collecting encrypted information to decrypt once the capabilities become available": coletar agora, decifrar depois.

**5 de dezembro. [CONFIRMADO]** Em [declaração conjunta](https://openai.com/index/joint-statement-recent-advances-cryptography/) (a mesma está [no site da Anthropic](https://www.anthropic.com/news/joint-statement-cryptography)), OpenAI e Anthropic disseram que, "while testing unreleased models", pesquisadores das duas empresas encontraram, **separadamente**, "weaknesses in some of the cryptography that protects the internet". As fraquezas estão "in the underlying mathematics", não afetam os padrões pós-quânticos do NIST, "aren't an immediate threat to the public" e não têm relação com os papers de reticulados. Não publicam os métodos e antecipam a migração dos próprios sistemas para o primeiro semestre de 2027.

Repare no que **não** está nessa declaração: nenhum algoritmo, nenhum tamanho de chave, nenhum custo, nenhuma frase dizendo que o RSA-2048 está fora disso.

**3 de dezembro. [REPORTADO]** O Financial Times, com duas fontes anônimas, [disse que as descobertas não comprometeram o RSA-2048](https://decrypt.co/384540/your-coins-are-fine-openai-anthropic-havent-broken-encryption), segundo a Decrypt (não consegui abrir o FT). Segundo a Decrypt, o CTO do NCSC britânico, Ollie Whitehouse, disse ao FT que elas envolvem "other algorithms currently in use" e não trazem "no immediate threat" (outros algoritmos em uso, nenhuma ameaça imediata). Os laboratórios não confirmaram essa parte. Atenção à data: o FT é de 3 de dezembro, anterior à declaração das empresas.

Quem está agindo já dá pistas, mas pista não é prova:

- **[CONFIRMADO]** Em 3 de dezembro o [Chrome anunciou](https://blog.google/security/keeping-https-connections-safe-in-chrome/) que, a partir de 15 de março de 2027, deixa de confiar em autoridades certificadoras com chave ECDSA P-256 em cadeias que levam a raízes do Chrome Root Store (o post foi atualizado em 11/12 para deixar claro que PKI privada local não é afetada). Também recomenda adotar `X25519MLKEM768`.
- **[CONFIRMADO]** A [Mozilla escreveu](https://blog.mozilla.org/en/mozilla/post-quantum-transition/) que não recebeu detalhes, mas entende que houve "a substantial advance in classical cryptanalysis of at least one widely deployed public-key cryptosystem". Como hipótese de trabalho, descreve um cenário de ameaça "immediate but narrow" a alvos de alto valor, sem afirmar que é isso.
- **[CONFIRMADO]** A [Cloudflare](https://blog.cloudflare.com/project-quantum-leap/) antecipou de 2029 para 2027 o prazo de ser totalmente pós-quântica.
- **[REPORTADO]** O New York Times (via [The Star](https://www.thestar.com.my/tech/tech-news/2026/12/12/how-an-encryption-breakthrough-by-ai-ignited-a-race-to-protect-the-internet), 12/12), citando cinco pessoas anônimas, diz que um modelo ainda não lançado da Anthropic teria concebido, em outubro, um método de ataque contra criptografia de curva elíptica (ECC), e que a OpenAI chegou a resultados parecidos. É só aqui, e com fonte anônima, que aparece a ideia de que o modelo gerou o ataque; os comunicados oficiais falam em pesquisadores testando modelos. A estimativa citada para executá-lo é de centenas de milhões a bilhões de dólares. Nem as empresas nem o governo confirmaram.
- **[INFERÊNCIA]** Juntando esses sinais, boa parte da imprensa técnica suspeita de curvas de 256 bits como a P-256. O [SecurityWeek](https://www.securityweek.com/openai-anthropic-confirm-cryptographic-flaws-as-browsers-move-away-from-p-256/) conta que Bruce Schneier ouviu de uma fonte confiável que a P-256 estaria "broken" (quebrada), sem saber dos detalhes; o [i-scoop](https://www.i-scoop.eu/post-quantum-cryptography-ai-alarm/) registra que o criptógrafo Filippo Valsorda lê o aviso da NSA como sinal de que curvas de 256 bits estão fracas, o que, segundo o i-scoop, inclui a família Curve25519 (X25519 e Ed25519) além da P-256, e diz que é interpretação dele. **Nenhum governo, laboratório ou órgão de padrões confirmou qual algoritmo é.** Não vou afirmar nada além disso.

## Boato ou fato? Os veredictos

| Afirmação viral | Veredicto |
|---|---|
| "A IA quebrou o RSA-2048" | **Sem prova pública.** Maior número do desafio RSA fatorado em público: RSA-896, com método conhecido. |
| "O Musk confirmou" | **Falso.** Ele repassou um rumor ("ouvi de algumas pessoas"). |
| "A Anthropic quebrou a criptografia com os 4 papers" | **Exagero.** Ataque quântico, teórico, contra reticulados. Não é RSA. |
| "Pesquisadores acharam fraquezas em criptografia em uso, testando modelos de IA" | **Confirmado**, sem detalhes: NSA/CISA/ONCD e OpenAI/Anthropic. |
| "É o RSA" | **Não sabemos.** O FT diz que não (reportado); as empresas não confirmaram. |
| "É a P-256 / curvas de 256 bits" | **Inferência.** Ninguém confirmou. |

## A parte quente: pesquisa sob pausa

Esta é a parte da história em que a fonte anônima manda, então leia com o rótulo.

**[REPORTADO]** Em 6 de dezembro a Reuters (li o texto completo [pela CNBC](https://www.cnbc.com/2026/12/06/nsa-ai-restrictions-cryptography.html)), com duas fontes anônimas, informou que a NSA avalia restrições amplas à pesquisa de criptografia com IA, inclusive exigir autorização de segurança do governo para parte do trabalho, e que Google, OpenAI e Anthropic já teriam pausado esse tipo de pesquisa a pedido da NSA. A Reuters disse não ter conseguido determinar se as propostas viram regra formal.

**[REPORTADO]** Em 8 de dezembro a Anthropic atualizou sua política de uso para proibir o uso do Claude para "develop novel or improved methods to break widely used cryptography", segundo a [Computerworld](https://www.computerworld.com/article/4258157/anthropic-updates-usage-policy-to-ban-breaking-of-cryptography.html). A própria empresa avisa que a regra pode bloquear trabalho legítimo.

**[CONFIRMADO]** Em 11 de dezembro, uma [carta aberta de criptógrafos](https://www.cryptography-letter.ai/) pediu que a Anthropic e a OpenAI deem acesso a modelos de ponta à comunidade de criptografia, com salvaguardas contra mau uso. A lista de signatários segue aberta e crescendo, então não dou número. Em 9 de dezembro (quarta), segundo a [Nextgov](https://www.nextgov.com/cybersecurity/2026/12/classified-briefing-prompts-lawmakers-back-faster-shift-quantum-resistant-encryption/417702/) de 10/12, deputados americanos saíram de um briefing fechado com OpenAI e Anthropic com "more questions than answers". De um lado, divulgação responsável; do outro, a tradição da revisão aberta por pares. Não tenho como arbitrar, só noto que o que se sabe em público vem de pouco mais que duas declarações conjuntas.

## O que um engenheiro deve fazer agora

Nada disso pede pânico. Pede trabalho de inventário. É o que eu faria em serviços web comuns, não uma recomendação para sistemas de segurança nacional.

**1. Faça o inventário criptográfico.** É o primeiro passo da própria NSA: levantar onde há criptografia de chave pública (RSA, curvas elípticas, Diffie-Hellman), assinaturas digitais e validação de firmware. Na prática: TLS e certificados, SSH, VPN, assinatura de código e de pacotes, JWT. O ponto é saber onde está cada uso agora, antes de saber qual algoritmo vai ser o problema.

**2. Ganhe cripto-agilidade.** A NSA pede sistemas que aguentem trocar algoritmo, e o CIRG diz o mesmo. Algoritmo fora do código, em configuração; biblioteca atualizável; teste que quebra se alguém fixar um algoritmo no código. Se o algoritmo suspeito for mesmo uma curva, quem consegue trocar rápido sai na frente, e isso vale para qualquer cenário.

**3. Ligue o TLS híbrido pós-quântico.** O [RFC 10024](https://www.rfc-editor.org/rfc/rfc10024.html), de agosto de 2026, define três mecanismos híbridos de acordo de chaves para TLS 1.3, incluindo `X25519MLKEM768`. "Híbrido" quer dizer que o segredo combina uma troca clássica e o ML-KEM. O [NIST IR 8547](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf) descreve a propriedade desejada: as chaves derivadas continuam seguras se pelo menos um dos componentes for seguro. **Isto é raciocínio meu:** mesmo que a parte de curva elíptica do híbrido se mostre fraca, a parte ML-KEM ainda protege a conexão, e é por isso que híbrido é um bom hedge enquanto o mistério persiste. A metade clássica do `X25519MLKEM768` é uma curva de 256 bits, e a leitura do Valsorda (inferência) inclui a Curve25519, então o que importa nesse híbrido é a parte ML-KEM. O híbrido protege a **troca de chaves**, ou seja, a confidencialidade do tráfego que alguém pode estar gravando hoje; ele **não** protege a autenticação por certificado, que é outro assunto (item 4). Para sites, a troca de chaves é o primeiro alvo. Veja se o seu servidor, CDN ou balanceador já negocia `X25519MLKEM768`; quase sempre é atualização de versão ou uma opção de configuração.

**4. Cheque a cadeia de certificados antes de 15/03/2027.** Se o seu site usa um certificado cuja cadeia passa por uma CA com chave ECDSA P-256 e leva a uma raiz do Chrome Root Store, o Chrome vai mostrar uma tela de aviso depois dessa data. Fale com a CA ou com o provedor de hospedagem. O Chrome também diz que encoraja fortemente migrar as chaves do próprio servidor para longe de ECDSA P-256. E a autenticação pós-quântica, segundo o Chrome, depende de Merkle Tree Certificates, que ele espera ter disponíveis no início de 2027. Isso é verificável e não depende de saber qual algoritmo caiu.

**5. Conheça os prazos oficiais.**

- **NIST (CONFIRMADO, lido no [IR 8547](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf)):** o NIST vai descontinuar a criptografia de chave pública vulnerável a quântico depois de 2030 e proibir seu uso, sob padrões e diretrizes do NIST, depois de 2035. Para os sistemas federais mais sensíveis, a ordem executiva 14412 e o memorando OMB M-26-15 exigem PQC no estabelecimento de chaves até 31/12/2030 e em assinaturas digitais até 31/12/2031.
- **NSA, CNSA 2.0 (CONFIRMADO, lido no [FAQ da NSA](https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/0/CSI_CNSA_2.0_FAQ_.PDF)):** a partir de 1º/01/2027, algoritmos CNSA 2.0 são exigidos em novas aquisições para sistemas de segurança nacional; até 31/12/2030, equipamentos e serviços que não suportam CNSA 2.0 devem ser aposentados, salvo exceção; até 31/12/2031, os algoritmos CNSA 2.0 são obrigatórios. Vale para esses sistemas; para o resto, é só referência de ordem de grandeza.
- **Para quem não migra já [REPORTADO]:** segundo o [Ars Technica](https://arstechnica.com/gadgets/2026/12/the-nsas-six-steps-to-prepare-for-post-quantum-cryptography/) sobre o memo da NSA (que não li), a base provisória são RSA de 3072 bits ou P-384.

**6. Desconfie de quem vende pânico.** Ninguém precisa da sua senha, das suas palavras de recuperação ou de acesso remoto para te deixar "quântico-seguro".

## O que eu não consigo afirmar

- **Qual algoritmo foi afetado.** Ninguém disse. Curvas de 256 bits são inferência.
- **Se o RSA-2048 está fora disso.** Só o FT, com fontes anônimas, diz que sim. As empresas não confirmaram.
- **O que o BSI concluiu.** Não achei conclusão pública.
- **Se a pausa de pesquisa virou regra.** A Reuters não conseguiu determinar.
- **Que "nenhuma quebra pública" signifique "nenhuma quebra".** Significa só que ninguém mostrou uma.

Minha leitura, em uma frase: o RSA-2048 não caiu e o boato estava errado, mas o alerta é real, o relógio da migração andou, e o que muda a rotina de quem opera sistemas é fazer o inventário e ganhar agilidade agora, sem esperar o nome do algoritmo. Vou atualizar este texto quando houver fonte primária nova.

## Fontes

- Stephen Weis — [RSA-896](https://saweis.net/posts/rsa-896.html), setembro de 2026 (fatoração com Claude em até 2.048 GPUs; não afeta RSA-2048)
- postquantum.com — [RSA-896 Factored With Claude, 16 Days After RSA-260](https://postquantum.com/security-pqc/rsa-896-factored-claude-gpus/), 19/09/2026 (RSA-260, Eric Lu/Cognition, 03/09; fonte secundária)
- Tekimobile — [Musk repete boato de que IA quebrou o RSA-2048](https://tekimobile.com/noticia/rsa-2048-quebrada-ia-musk/), 30/11/2026 (data do anúncio da DeepMind, 06/11; origem do boato)
- SecurityWeek — [Google DeepMind's AI Agents Make 1024-Bit RSA Keys Cheaper to Attack](https://www.securityweek.com/google-deepminds-ai-agents-make-1024-bit-rsa-keys-cheaper-to-attack/), 09/11/2026
- CNN Brasil (Reuters) — [Medo da criptografia por IA diminui, mas surgem novos temores de segurança](https://www.cnnbrasil.com.br/economia/money/tecnologia/medo-da-criptografia-por-ia-diminui-mas-surgem-novos-temores-de-seguranca/), 02/12/2026 (resposta do Musk; nenhum laboratório afirmou quebrar o RSA)
- Clash Report — [Germany's BSI Reviews Unverified Claim That RSA-2048 Encryption Was Cracked](https://clashreport.com/world/articles/germany-bsi-rsa-2048-claim-tt39tyypyxn), 30/11/2026, e Dr. Web — [Das BSI prüft, ob die Verschlüsselung RSA-2048 geknackt ist](https://www.drweb.de/bsi-prueft-rsa-2048-verschluesselung/), 30/11/2026 (BSI revisando; origem do boato)
- Anthropic — [anthropics/formal-math, commit "Add lattices: four papers and their Lean formalization"](https://github.com/anthropics/formal-math/commit/44431b0b294e191241f480adc840c811fda1f44e), 30/11/2026
- Cryptography Incident Review Group — [Initial Assessment of Anthropic's Findings on Lattice Cryptography](https://cirg.org/statements/1/), 30/11/2026
- NSA — [NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/), 02/12/2026
- CISA, NSA e ONCD — [Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities), 02/12/2026
- OpenAI — [Joint statement from OpenAI and Anthropic on recent advances in cryptography](https://openai.com/index/joint-statement-recent-advances-cryptography/), 05/12/2026; Anthropic — [mesma declaração](https://www.anthropic.com/news/joint-statement-cryptography)
- Decrypt — [Your Coins Are Fine? OpenAI and Anthropic Haven't Broken RSA Encryption](https://decrypt.co/384540/your-coins-are-fine-openai-anthropic-havent-broken-encryption), 03/12/2026 (relata o Financial Times; fonte secundária)
- Chrome Security Team — [Keeping HTTPS Connections Safe in Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/), 03/12/2026, atualizado em 11/12
- Mozilla — [Accelerating our post-quantum transition](https://blog.mozilla.org/en/mozilla/post-quantum-transition/), 03/12/2026
- Cloudflare — [Project Quantum Leap: Cloudflare will be fully post-quantum in 2027](https://blog.cloudflare.com/project-quantum-leap/), 03/12/2026
- The Star (New York Times) — [How an encryption breakthrough by AI ignited a race to protect the Internet](https://www.thestar.com.my/tech/tech-news/2026/12/12/how-an-encryption-breakthrough-by-ai-ignited-a-race-to-protect-the-internet), 12/12/2026 (fontes anônimas; ECC)
- SecurityWeek — [OpenAI, Anthropic Confirm Cryptographic Flaws as Browsers Move Away From P-256](https://www.securityweek.com/openai-anthropic-confirm-cryptographic-flaws-as-browsers-move-away-from-p-256/), 07/12/2026 (Schneier; P-256)
- i-scoop — [AI, not a quantum computer, set off December's post-quantum alarm](https://www.i-scoop.eu/post-quantum-cryptography-ai-alarm/), 07/12/2026 (leitura do Valsorda; interpretação, não fato)
- CNBC (Reuters) — [NSA is weighing restrictions on AI-powered cryptography work](https://www.cnbc.com/2026/12/06/nsa-ai-restrictions-cryptography.html), 06/12/2026
- Computerworld — [Anthropic updates usage policy to ban breaking of cryptography](https://www.computerworld.com/article/4258157/anthropic-updates-usage-policy-to-ban-breaking-of-cryptography.html), 08/12/2026
- Nextgov/FCW — [Classified briefing prompts lawmakers to back faster shift to quantum-resistant encryption](https://www.nextgov.com/cybersecurity/2026/12/classified-briefing-prompts-lawmakers-back-faster-shift-quantum-resistant-encryption/417702/), 10/12/2026
- Cryptography researchers — [A Statement from Cryptography Researchers](https://www.cryptography-letter.ai/), carta aberta de 11/12/2026
- IETF — [RFC 10024, PQ/T Hybrid Key Agreement Mechanisms for TLS 1.3](https://www.rfc-editor.org/rfc/rfc10024.html), agosto de 2026
- NIST — [IR 8547, Transition to Post-Quantum Cryptography Standards](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf), outubro de 2026
- NSA — [CNSA 2.0 FAQ (CSI)](https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/0/CSI_CNSA_2.0_FAQ_.PDF), versão 2.2 (a própria NSA publica o documento nesse endereço)
- Ars Technica — [The NSA's six steps to prepare for post-quantum cryptography](https://arstechnica.com/gadgets/2026/12/the-nsas-six-steps-to-prepare-for-post-quantum-cryptography/), 03/12/2026 (resumo do memo "Immediate Actions to Push Toward Post-Quantum"; memo não lido)
- Artigos deste blog citados no texto: [Apresentando o squad](/artigos/apresentando-o-squad.html), [Por que troquei um assistente de IA por uma squad de agentes especializados](/artigos/squad-de-agentes-especializados.html)
