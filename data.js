/* ===== Dados de exemplo do Prisma ===== */
window.PRISMA_AREAS = [
  { id: "matematica", name: "Matemática", glyph: "Σ", color: "#3b6cf6", desc: "Álgebra, geometria, funções, probabilidade e muito cálculo." },
  { id: "portugues", name: "Português", glyph: "Aa", color: "#e0457b", desc: "Gramática, interpretação de texto, literatura e ortografia." },
  { id: "redacao", name: "Redação", glyph: "✎", color: "#d9480f", desc: "Estrutura dissertativa, repertório, coesão e proposta de intervenção." },
  { id: "geografia", name: "Geografia", glyph: "◍", color: "#0f9d76", desc: "Cartografia, clima, geopolítica, população e meio ambiente." },
  { id: "historia", name: "História", glyph: "⌛", color: "#b7791f", desc: "Brasil, mundo antigo, idade moderna e contemporânea." },
  { id: "programacao", name: "Programação", glyph: "{ }", color: "#e8590c", desc: "Lógica, Python, JavaScript, algoritmos e estrutura de dados." },
  { id: "fisica", name: "Física", glyph: "⚛", color: "#7048e8", desc: "Mecânica, eletricidade, ondas, óptica e termologia." },
  { id: "quimica", name: "Química", glyph: "⚗", color: "#c2255c", desc: "Reações, estequiometria, orgânica e físico-química." },
  { id: "biologia", name: "Biologia", glyph: "❦", color: "#2b8a3e", desc: "Citologia, genética, ecologia, evolução e corpo humano." },
  { id: "ingles", name: "Inglês", glyph: "En", color: "#1c7ed6", desc: "Vocabulário, gramática, listening e interpretação." },
  { id: "edfisica", name: "Educação Física", glyph: "➚", color: "#12b886", desc: "Treino, esportes, saúde, corpo e movimento." },
  { id: "filosofia", name: "Filosofia", glyph: "Φ", color: "#5c7cfa", desc: "Ética, lógica, filósofos clássicos e pensamento crítico." },
  { id: "sociologia", name: "Sociologia", glyph: "◎", color: "#f76707", desc: "Sociedade, cultura, trabalho e movimentos sociais." },
  { id: "artes", name: "Artes", glyph: "✺", color: "#ae3ec9", desc: "História da arte, música, desenho e expressão." },
  { id: "etnomatematica", name: "Etnomatemática", glyph: "✳", color: "#f03e3e", desc: "A matemática presente nas culturas, saberes e tradições." }
];

window.PRISMA_USERS = {
  ana:     { name: "Ana Oliveira", handle: "ana", grad: 4, bio: "3º ano • apaixonada por exatas e café ☕", school: "EE Prof. Darcy Ribeiro", city: "Goiás, BR" },
  heloisa: { name: "Prof. Heloísa Lima", handle: "heloisa", grad: 1, bio: "Professora de química e física. Aqui pra ajudar!", school: "Monitoria voluntária", city: "Brasília, DF" },
  mira:    { name: "Mira Santana", handle: "mira", grad: 2, bio: "Vestibulanda de medicina. Biologia é vida.", school: "Cursinho Popular", city: "Goiânia, GO" },
  theo:    { name: "Theo Rocha", handle: "theo", grad: 3, bio: "Dev júnior, monitor de lógica de programação.", school: "IFG", city: "Anápolis, GO" },
  caio:    { name: "Caio Nakamura", handle: "caio", grad: 5, bio: "Olímpiadas de matemática 🥉 e origami.", school: "Colégio Militar", city: "São Paulo, SP" },
  nina:    { name: "Nina Costa", handle: "nina", grad: 6, bio: "Redação nota 960. Bora escrever!", school: "EE Machado de Assis", city: "Salvador, BA" },
  davi:    { name: "Davi Mendes", handle: "davi", grad: 0, bio: "Ensino médio, tentando sobreviver à química.", school: "EE Anísio Teixeira", city: "Recife, PE" },
  lara:    { name: "Lara Guarani", handle: "lara", grad: 7, bio: "Pesquisa etnomatemática e grafismos indígenas.", school: "UFG", city: "Goiás, BR" },
  joao:    { name: "João Pedro", handle: "jp", grad: 2, bio: "Futebol, treino funcional e geografia.", school: "EE Santos Dumont", city: "Curitiba, PR" },
  bia:     { name: "Bia Ferreira", handle: "bia", grad: 1, bio: "English teacher wannabe 🇬🇧", school: "CEFET", city: "Belo Horizonte, MG" }
};

/* created / time = horas atrás */
window.PRISMA_POSTS = [
  {
    id: "p1", type: "duvida", area: "quimica", author: "davi", created: 96, views: 137, votes: 2,
    title: "Como balancear equações químicas sem ficar só no chute?",
    body: "Sempre que tento balancear uma equação acabo na tentativa e erro e perco muito tempo. Existe uma ordem para fazer isso? Por exemplo, como balancear $\\mathrm{H_2 + O_2 \\to H_2O}$ de um jeito que eu consiga repetir nas outras?",
    tags: ["Reações", "Balanceamento", "EnsinoMédio"],
    answers: [
      { id: "a1", author: "heloisa", created: 90, votes: 5, accepted: true,
        body: "Use o método **MACHO**: balanceie primeiro **M**etais, depois **A**metais, **C**arbono, **H**idrogênio e por último **O**xigênio.\n\nNo seu exemplo: o oxigênio está desbalanceado (2 de um lado, 1 do outro). Coloque 2 na água: $\\mathrm{H_2 + O_2 \\to 2H_2O}$. Agora há 4 H na direita, então: $\\mathrm{2H_2 + O_2 \\to 2H_2O}$. Pronto! ✅",
        replies: [{ author: "davi", created: 88, body: "Nossa, o MACHO salvou minha vida. Obrigado, professora!" }] }
    ]
  },
  {
    id: "p2", type: "tecnica", area: "matematica", author: "caio", created: 5, views: 412, votes: 31,
    title: "Truque para fatorar trinômios de cabeça (soma e produto)",
    body: "Para $x^2 + bx + c$, procure dois números que **somem** $b$ e **multipliquem** $c$.\n\nExemplo: $x^2 + 7x + 12$ → os números são 3 e 4 (3+4=7, 3·4=12), então fica $(x+3)(x+4)$.\n\nFunciona muito bem quando o coeficiente de $x^2$ é 1. Isso me poupa a Bhaskara em metade das questões!",
    tags: ["Fatoração", "Álgebra", "ENEM"],
    answers: [
      { id: "a2", author: "mira", created: 4, votes: 6, accepted: false, body: "E quando o $a \\neq 1$ dá para usar o método \"ac\": multiplica $a\\cdot c$ e procura os números do mesmo jeito. 👀", replies: [] },
      { id: "a3", author: "ana", created: 3, votes: 2, accepted: false, body: "Salvei! Vou usar no simulado de sábado.", replies: [] }
    ]
  },
  {
    id: "p3", type: "duvida", area: "redacao", author: "joao", created: 8, views: 260, votes: 14,
    title: "Como fazer uma proposta de intervenção completa no ENEM?",
    body: "Sempre perco pontos na competência 5. O que precisa ter obrigatoriamente na proposta de intervenção?",
    tags: ["ENEM", "Competência5", "Redação"],
    answers: [
      { id: "a4", author: "nina", created: 7, votes: 12, accepted: true,
        body: "Ela precisa de **5 elementos**:\n1. **Agente** — quem vai fazer (Ministério da Educação, ONGs, mídia...)\n2. **Ação** — o que será feito\n3. **Meio/modo** — como será feito (\"por meio de...\")\n4. **Finalidade** — para quê (\"a fim de...\")\n5. **Detalhamento** — explique mais um dos elementos\n\nDica: escreva tudo em um único período bem amarrado. 😉",
        replies: [{ author: "joao", created: 6, body: "Esse checklist é ouro, valeu Nina!" }] },
      { id: "a5", author: "bia", created: 6, votes: 3, accepted: false, body: "E não esqueça de respeitar os direitos humanos, senão zera a C5!", replies: [] }
    ]
  },
  {
    id: "p4", type: "descoberta", area: "etnomatematica", author: "lara", created: 20, views: 198, votes: 22,
    title: "A geometria por trás dos grafismos Kusiwa dos Wajãpi",
    body: "Estudando os grafismos Kusiwa (patrimônio imaterial da humanidade), percebi que eles usam **simetrias de translação e reflexão** — exatamente o que a gente estuda em transformações geométricas!\n\nAcho incrível como cada cultura constrói seu jeito de pensar matemática. Alguém conhece outros exemplos?",
    tags: ["Cultura", "Geometria", "Simetria"],
    answers: [
      { id: "a6", author: "caio", created: 18, votes: 7, accepted: false, body: "Os tecidos kente de Gana também! Eles têm padrões com simetria e até sequências que lembram código binário.", replies: [{ author: "lara", created: 17, body: "Que demais, vou pesquisar!" }] }
    ]
  },
  {
    id: "p5", type: "duvida", area: "programacao", author: "ana", created: 30, views: 175, votes: 9,
    title: "Qual a diferença entre lista e tupla em Python?",
    body: "As duas parecem iguais pra mim. Quando eu devo usar `tuple` em vez de `list`?",
    tags: ["Python", "Iniciante"],
    answers: [
      { id: "a7", author: "theo", created: 28, votes: 9, accepted: true,
        body: "A principal diferença: **lista é mutável, tupla é imutável**.\n\n```\nnotas = [7, 8, 9]\nnotas[0] = 10   # ok\n\nponto = (3, 4)\nponto[0] = 5    # TypeError!\n```\nUse tupla para dados que não devem mudar (coordenadas, datas) — ela também é um pouco mais rápida e pode ser chave de dicionário.",
        replies: [] }
    ]
  },
  {
    id: "p6", type: "duvida", area: "fisica", author: "mira", created: 2, views: 64, votes: 4,
    title: "Por que um objeto em queda livre não sente o próprio peso?",
    body: "Vi que astronautas na ISS estão \"sem peso\", mas a gravidade lá ainda é ~90% da superfície. Como isso funciona?",
    tags: ["Gravitação", "Newton"],
    answers: []
  },
  {
    id: "p7", type: "tecnica", area: "biologia", author: "mira", created: 40, views: 330, votes: 27,
    title: "Mnemônico para nunca mais esquecer as fases da mitose",
    body: "**P**ro**M**eta**A**na**T**elo → \"**P**apai **M**andou **A**na **T**rabalhar\" 😂\n\n- Prófase: cromossomos condensam\n- Metáfase: alinham no meio (M de meio!)\n- Anáfase: se separam (A de afastar)\n- Telófase: formam dois núcleos",
    tags: ["Citologia", "Mnemônico", "Vestibular"],
    answers: [
      { id: "a8", author: "heloisa", created: 38, votes: 4, accepted: false, body: "Ótimo! Só lembrando que alguns livros incluem a **prometáfase** entre prófase e metáfase.", replies: [] }
    ]
  },
  {
    id: "p8", type: "duvida", area: "portugues", author: "bia", created: 12, views: 220, votes: 11,
    title: "Quando usar crase antes de horas?",
    body: "É \"chego às 8h\" ou \"chego as 8h\"? E \"de 8h às 10h\"?",
    tags: ["Crase", "Gramática"],
    answers: [
      { id: "a9", author: "nina", created: 11, votes: 8, accepted: true,
        body: "Antes de horas determinadas **usa crase**: \"chego **às** 8h\".\n\nMas atenção ao paralelismo:\n- \"**das** 8h **às** 10h\" ✅\n- \"**de** 8h **a** 10h\" ✅\n- \"de 8h às 10h\" ❌",
        replies: [] }
    ]
  },
  {
    id: "p9", type: "descoberta", area: "geografia", author: "joao", created: 50, views: 140, votes: 8,
    title: "Descobri por que o Cerrado é chamado de \"berço das águas\"",
    body: "O Cerrado abriga nascentes de **8 das 12 grandes bacias hidrográficas** do Brasil, incluindo o Aquífero Guarani. As raízes profundas da vegetação ajudam a recarregar os lençóis freáticos. Isso cai muito em prova de meio ambiente!",
    tags: ["Cerrado", "Hidrografia", "MeioAmbiente"],
    answers: [
      { id: "a10", author: "ana", created: 45, votes: 3, accepted: false, body: "Moro no Goiás e nunca tinha pensado nisso! Muito bom.", replies: [] }
    ]
  },
  {
    id: "p10", type: "duvida", area: "matematica", author: "davi", created: 1, views: 33, votes: 3,
    title: "Como saber quando usar arranjo ou combinação?",
    body: "Em análise combinatória sempre confundo $A_{n,p}$ e $C_{n,p}$. Tem algum jeito fácil de identificar?",
    tags: ["Combinatória", "ENEM"],
    answers: []
  },
  {
    id: "p11", type: "tecnica", area: "edfisica", author: "joao", created: 70, views: 120, votes: 10,
    title: "Treino de 15 minutos para fazer entre sessões de estudo",
    body: "Uso o método Pomodoro e nas pausas longas faço:\n- 3× 12 agachamentos\n- 3× 10 flexões (pode ser no joelho)\n- 3× 30s prancha\n\nAjuda muito na concentração e na postura depois de horas sentado!",
    tags: ["Pomodoro", "Saúde", "Treino"],
    answers: [
      { id: "a11", author: "mira", created: 60, votes: 2, accepted: false, body: "Faço algo parecido e meu foco melhorou muito. Recomendo alongar o pescoço também.", replies: [] }
    ]
  },
  {
    id: "p12", type: "duvida", area: "historia", author: "nina", created: 26, views: 156, votes: 6,
    title: "Qual a diferença entre Primeira República e República Velha?",
    body: "São a mesma coisa? Vi os dois nomes em livros diferentes.",
    tags: ["Brasil", "República"],
    answers: [
      { id: "a12", author: "caio", created: 24, votes: 5, accepted: true, body: "São o mesmo período (1889–1930). \"República Velha\" foi o nome dado pelos revolucionários de 1930, com tom pejorativo. Hoje historiadores preferem **Primeira República**.", replies: [] }
    ]
  },
  {
    id: "p13", type: "duvida", area: "ingles", author: "theo", created: 15, views: 90, votes: 5,
    title: "Present perfect ou simple past? Sempre erro",
    body: "\"I have seen this movie\" vs \"I saw this movie\". Qual a diferença real de sentido?",
    tags: ["Grammar", "Tenses"],
    answers: [
      { id: "a13", author: "bia", created: 14, votes: 6, accepted: true, body: "**Simple past** = momento específico e terminado (\"I saw it **yesterday**\").\n**Present perfect** = experiência sem tempo definido ou que conecta com o agora (\"I **have seen** it — então não quero ver de novo\").", replies: [] }
    ]
  },
  {
    id: "p14", type: "descoberta", area: "filosofia", author: "ana", created: 100, views: 88, votes: 7,
    title: "O mito da caverna explica muito sobre redes sociais",
    body: "Relendo Platão percebi que os algoritmos funcionam como as sombras na parede: mostram só um recorte da realidade. Sair da caverna hoje seria buscar fontes diversas. Ótimo repertório pra redação!",
    tags: ["Platão", "Repertório"],
    answers: [
      { id: "a14", author: "nina", created: 95, votes: 4, accepted: false, body: "Usei exatamente esse repertório numa redação sobre desinformação. Tirei 200 na C2!", replies: [] }
    ]
  },
  {
    id: "p15", type: "duvida", area: "quimica", author: "ana", created: 3, views: 41, votes: 2,
    title: "O que é pH na prática e por que o limão é ácido?",
    body: "Entendo que $\\mathrm{pH} = -\\log[\\mathrm{H^+}]$, mas não consigo visualizar o que isso significa no dia a dia.",
    tags: ["pH", "Ácidos"],
    answers: []
  },
  {
    id: "p16", type: "tecnica", area: "programacao", author: "theo", created: 9, views: 280, votes: 19,
    title: "Debug com o método do patinho de borracha 🦆",
    body: "Quando seu código não funciona, explique **linha por linha** em voz alta para um patinho (ou qualquer objeto). Na maioria das vezes você descobre o erro no meio da explicação.\n\nParece bobo, mas é usado por devs profissionais!",
    tags: ["Debug", "Lógica", "Dicas"],
    answers: [
      { id: "a15", author: "caio", created: 8, votes: 3, accepted: false, body: "Funciona pra matemática também! Explicar a resolução em voz alta acha muitos erros de sinal.", replies: [] }
    ]
  },
  {
    id: "p17", type: "duvida", area: "sociologia", author: "joao", created: 160, views: 70, votes: 3,
    title: "Qual a diferença entre fato social (Durkheim) e ação social (Weber)?",
    body: "Sempre misturo os dois conceitos na prova.",
    tags: ["Durkheim", "Weber"],
    answers: [
      { id: "a16", author: "heloisa", created: 150, votes: 4, accepted: true, body: "**Fato social** (Durkheim): forças externas que moldam o indivíduo — coercitivas, gerais e exteriores.\n**Ação social** (Weber): parte do indivíduo, é a ação com sentido orientada para outras pessoas. Um olha da sociedade para o indivíduo; o outro, do indivíduo para a sociedade.", replies: [] }
    ]
  },
  {
    id: "p18", type: "descoberta", area: "fisica", author: "caio", created: 300, views: 210, votes: 15,
    title: "O arco-íris é um prisma gigante feito de gotas de chuva 🌈",
    body: "Cada gota funciona como um prisma: a luz branca entra, sofre **refração**, reflete no fundo da gota e sai decomposta em cores. Por isso o arco-íris sempre aparece do lado oposto ao Sol, num ângulo de cerca de 42°.",
    tags: ["Óptica", "Refração", "Luz"],
    answers: [
      { id: "a17", author: "heloisa", created: 290, votes: 5, accepted: true, body: "Perfeito! E o vermelho fica por fora porque desvia menos (≈42°), enquanto o violeta desvia mais (≈40°).", replies: [] },
      { id: "a18", author: "mira", created: 280, votes: 2, accepted: false, body: "Agora entendi o logo do Prisma 😄", replies: [] }
    ]
  },
  {
    id: "p19", type: "duvida", area: "artes", author: "bia", created: 36, views: 52, votes: 2,
    title: "Qual a diferença entre Impressionismo e Expressionismo?",
    body: "Os nomes são tão parecidos! Alguém tem um jeito fácil de diferenciar?",
    tags: ["HistóriaDaArte"],
    answers: [
      { id: "a19", author: "lara", created: 33, votes: 3, accepted: false, body: "Impressionismo = capturar a **luz** e o momento do mundo exterior (Monet). Expressionismo = colocar para fora as **emoções** internas, com cores e formas distorcidas (Munch, \"O Grito\").", replies: [] }
    ]
  }
];

/* ===== Microaulas verticais do Prisma ===== */
window.PRISMA_REELS = [
  {
    id: "r-matematica", area: "matematica", author: "caio", duration: "00:12",
    title: "Fatoração sem drama: soma e produto",
    shortTitle: "Fatoração sem drama",
    hook: "Dois números. Uma fatoração. Sem Bhaskara.",
    visualTitle: "Soma primeiro. Produto depois.",
    boardLabel: "TRUQUE DE ÁLGEBRA",
    visualLines: ["x² + 7x + 12", "3 + 4 = 7  ·  3 × 4 = 12", "(x + 3)(x + 4)"],
    caption: "Quer fatorar x² + 7x + 12? Procure dois números que somem 7 e multipliquem 12: 3 e 4. Então o trinômio vira (x + 3)(x + 4).",
    steps: ["Some para encontrar o coeficiente de x: 3 + 4 = 7.", "Multiplique para encontrar o termo independente: 3 × 4 = 12.", "Monte os fatores: (x + 3)(x + 4). Funciona quando o coeficiente de x² é 1."],
    tags: ["Fatoração", "Álgebra", "ENEM"], views: 12800, likes: 286,
    video: "assets/videos/matematica.mp4", poster: "assets/videos/matematica.jpg", videoPosition: "center",
    sourceCredit: "Max Fischer", sourceUrl: "https://www.pexels.com/video/a-student-solving-a-math-equation-in-the-blackboard-5200353/",
    discussion: "p2",
    comments: [
      { author: "mira", created: 2, body: "Sempre esquecia da ordem. Agora ficou fácil de lembrar!" },
      { author: "ana", created: 5, body: "O exemplo com 3 e 4 deixou tudo claro 🙌" }
    ]
  },
  {
    id: "r-redacao", area: "redacao", author: "nina", duration: "00:14",
    title: "Proposta de intervenção em 5 peças",
    shortTitle: "A conclusão do ENEM em 5 peças",
    hook: "A conclusão não precisa ser um mistério.",
    visualTitle: "Monte sua proposta completa",
    boardLabel: "COMPETÊNCIA 5 · ENEM",
    visualLines: ["AGENTE  +  AÇÃO", "+ meio de execução", "+ finalidade  +  detalhe"],
    caption: "Pense na proposta como um checklist: quem vai agir, o que fará, como, para quê e um detalhamento. Com esses elementos, sua intervenção fica completa e concreta.",
    steps: ["Agente: quem executa a ação?", "Ação + meio: o que será feito e como?", "Finalidade + detalhamento: para quê e com qual especificidade?"],
    tags: ["Redação", "ENEM", "Competência5"], views: 9640, likes: 241,
    video: "assets/videos/redacao.mp4", poster: "assets/videos/redacao.jpg", videoPosition: "center",
    sourceCredit: "Dziana Hasanbekava", sourceUrl: "https://www.pexels.com/video/man-writing-in-notebook-7062985/",
    discussion: "p3",
    comments: [
      { author: "caio", created: 1, body: "Salvei para revisar antes do simulado!" },
      { author: "ana", created: 4, body: "Agente, ação, meio, finalidade e detalhe. Checklist perfeito." }
    ]
  },
  {
    id: "r-programacao", area: "programacao", author: "theo", duration: "00:14",
    title: "Lista ou tupla? Decide em 10 segundos",
    shortTitle: "Lista muda. Tupla fica.",
    hook: "As duas guardam dados. Só uma pode ser alterada.",
    visualTitle: "Mutável × imutável",
    boardLabel: "PYTHON PARA INICIANTES",
    visualLines: ["notas = [7, 8, 9]   ✍️", "notas[0] = 10   ✓", "ponto = (3, 4)   🔒"],
    caption: "Lista usa colchetes e pode mudar. Tupla usa parênteses e é imutável. Use tupla para dados que não devem ser alterados, como coordenadas.",
    steps: ["Lista: [7, 8, 9] — você pode trocar um item depois.", "Tupla: (3, 4) — os valores ficam protegidos contra alteração.", "Escolha a estrutura pensando se os dados precisam mudar."],
    tags: ["Python", "Programação", "Lógica"], views: 11300, likes: 319,
    video: "assets/videos/programacao.mp4", poster: "assets/videos/programacao.jpg", videoPosition: "center",
    sourceCredit: "Mikhail Nilov", sourceUrl: "https://www.pexels.com/video/a-man-typing-on-the-laptop-7989667/",
    discussion: "p5",
    comments: [
      { author: "ana", created: 3, body: "Agora entendi quando usar cada uma!" },
      { author: "bia", created: 7, body: "Faz um próximo sobre dicionários?" }
    ]
  },
  {
    id: "r-biologia", area: "biologia", author: "mira", duration: "00:14",
    title: "Fotossíntese explicada em uma linha",
    shortTitle: "De luz a alimento 🌿",
    hook: "A planta transforma luz em energia química.",
    visualTitle: "A receita da fotossíntese",
    boardLabel: "BIOLOGIA · CÉLULA VEGETAL",
    visualLines: ["luz + H₂O + CO₂", "→ glicose + O₂", "energia solar vira alimento"],
    caption: "Nas folhas, a clorofila capta luz. Com água e gás carbônico, a planta produz glicose e libera oxigênio. A luz fornece a energia para a reação.",
    steps: ["A clorofila capta a energia da luz nos cloroplastos.", "Água e gás carbônico entram como reagentes.", "A planta produz glicose e libera oxigênio."],
    tags: ["Fotossíntese", "Biologia", "ENEM"], views: 8430, likes: 197,
    video: "assets/videos/biologia.mp4", poster: "assets/videos/biologia.jpg", videoPosition: "center",
    sourceCredit: "Pew Nguyen", sourceUrl: "https://www.pexels.com/video/close-up-of-green-leaves-with-veins-in-focus-32877718/",
    discussion: "",
    comments: [
      { author: "heloisa", created: 2, body: "Boa síntese! Vale lembrar que a luz é fonte de energia da reação." },
      { author: "caio", created: 6, body: "A natureza é uma aula de química e biologia ao mesmo tempo." }
    ]
  },
  {
    id: "r-quimica", area: "quimica", author: "heloisa", duration: "00:08",
    title: "Balanceamento sem chute: comece pelo oxigênio",
    shortTitle: "Balanceie H₂ + O₂ → H₂O",
    hook: "Um ajuste no oxigênio. Outro no hidrogênio. Pronto.",
    visualTitle: "Conte os átomos dos dois lados",
    boardLabel: "QUÍMICA · REAÇÕES",
    visualLines: ["H₂ + O₂ → H₂O", "2H₂ + O₂ → 2H₂O", "4 H  ·  2 O em cada lado ✓"],
    caption: "Coloque 2 antes da água para igualar o oxigênio. Agora há 4 hidrogênios à direita: coloque 2 antes de H₂. A equação fica balanceada.",
    steps: ["Ajuste o oxigênio: 2H₂O à direita.", "Conte o hidrogênio: são 4 átomos à direita.", "Coloque 2H₂ à esquerda: 2H₂ + O₂ → 2H₂O."],
    tags: ["Química", "Balanceamento", "Reações"], views: 10200, likes: 305,
    video: "assets/videos/quimica.mp4", poster: "assets/videos/quimica.jpg", videoPosition: "center",
    sourceCredit: "Mikhail Nilov", sourceUrl: "https://www.pexels.com/video/person-writing-science-equation-on-board-8852461/",
    discussion: "p1",
    comments: [
      { author: "davi", created: 2, body: "Era só organizar os coeficientes. Valeu, profe!" },
      { author: "mira", created: 9, body: "A regra MACHO também me ajudou bastante." }
    ]
  },
  {
    id: "r-geografia", area: "geografia", author: "lara", duration: "00:15",
    title: "Por que o Cerrado é o berço das águas?",
    shortTitle: "Cerrado: uma caixa-d’água natural",
    hook: "O caminho da água começa muito antes do rio.",
    visualTitle: "Raízes profundas. Nascentes vivas.",
    boardLabel: "GEOGRAFIA · CERRADO",
    visualLines: ["chuva infiltra no solo", "raízes protegem a terra", "nascentes alimentam rios"],
    caption: "A vegetação do Cerrado tem raízes profundas e ajuda a água da chuva a infiltrar no solo. Assim, contribui para recarregar nascentes que alimentam grandes bacias hidrográficas.",
    steps: ["A chuva infiltra no solo em vez de escoar toda pela superfície.", "Raízes profundas ajudam a manter a estrutura do solo.", "Nascentes do bioma alimentam rios de diferentes regiões."],
    tags: ["Cerrado", "Hidrografia", "MeioAmbiente"], views: 7410, likes: 184,
    video: "assets/videos/geografia.mp4", poster: "assets/videos/geografia.jpg", videoPosition: "center",
    sourceCredit: "Leonardo Dourado", sourceUrl: "https://www.pexels.com/video/top-view-of-a-waterfall-and-green-forest-trees-16754848/",
    discussion: "p9",
    comments: [
      { author: "joao", created: 1, body: "Geografia física ficou muito mais interessante com esse exemplo." },
      { author: "lara", created: 5, body: "Preservar o bioma também é proteger as nascentes 🌱" }
    ]
  },
  {
    id: "r-portugues", area: "portugues", author: "nina", duration: "00:07",
    title: "Crase em um teste: troque a palavra por uma masculina",
    shortTitle: "O truque do “ao” para lembrar da crase",
    hook: "Se na troca aparece “ao”, vale conferir a crase.",
    visualTitle: "Faça a troca antes de decidir",
    boardLabel: "PORTUGUÊS · CRASE",
    visualLines: ["Vou à escola", "Vou ao colégio", "A + A = À   ✓"],
    caption: "A crase marca a junção da preposição a com o artigo feminino a. Um teste útil: troque o nome feminino por um masculino. Se aparecer “ao”, a crase costuma estar presente.",
    steps: ["Frase: “Vou a escola” — escola é palavra feminina.", "Troque por um masculino: “Vou ao colégio”.", "Como apareceu “ao”, use crase: “Vou à escola”."],
    tags: ["Crase", "Gramática", "Português"], views: 8910, likes: 263,
    video: "assets/videos/portugues.mp4", poster: "assets/videos/portugues.jpg", videoPosition: "center",
    sourceCredit: "яeeмαиi", sourceUrl: "https://www.pexels.com/video/top-view-of-a-person-flipping-book-pages-15991150/",
    discussion: "p8",
    comments: [
      { author: "bia", created: 2, body: "Esse teste salvou minha revisão de crase 😄" },
      { author: "caio", created: 8, body: "Vou testar com mais frases no caderno." }
    ]
  },
  {
    id: "r-regra-tres", area: "matematica", author: "caio", duration: "00:09",
    title: "Regra de três simples em três passos",
    shortTitle: "Regra de três sem mistério",
    hook: "Organize as grandezas antes de cruzar.",
    visualTitle: "Multiplique cruzado. Depois divida.",
    boardLabel: "MATEMÁTICA · PROPORÇÃO",
    visualLines: ["2 cadernos → R$ 10", "5 cadernos → x", "x = (5 × 10) ÷ 2 = R$ 25"],
    caption: "Se 2 cadernos custam R$ 10, então 5 cadernos custam R$ 25, considerando preços proporcionais. Antes de calcular, confira se as grandezas variam no mesmo sentido.",
    steps: ["Monte a proporção: 2 cadernos correspondem a R$ 10.", "Represente o preço de 5 cadernos por x.", "Calcule: x = (5 × 10) ÷ 2 = R$ 25."],
    tags: ["RegraDeTrês", "Proporção", "ENEM"], views: 5420, likes: 146,
    video: "assets/videos/matematica-proporcao.webm", poster: "assets/videos/matematica-proporcao.jpg", videoPosition: "center",
    discussion: "",
    comments: [{ author: "ana", created: 2, body: "A parte de conferir as grandezas antes do cálculo ajuda muito." }]
  },
  {
    id: "r-fisica-ohm", area: "fisica", author: "heloisa", duration: "00:09",
    title: "Lei de Ohm: encontre a corrente elétrica",
    shortTitle: "Lei de Ohm sem mistério",
    hook: "Conhece a tensão e a resistência? Use U = R × i.",
    visualTitle: "Corrente = tensão ÷ resistência",
    boardLabel: "FÍSICA · ELETRICIDADE",
    visualLines: ["U = R × i", "12 V ÷ 4 Ω", "i = 3 A"],
    caption: "A lei de Ohm relaciona tensão, resistência e corrente. Se U = 12 V e R = 4 Ω, então i = U/R = 3 A.",
    steps: ["Anote os valores: tensão de 12 V e resistência de 4 Ω.", "Isole a corrente: i = U/R.", "Divida 12 por 4: a corrente é 3 A."],
    tags: ["LeiDeOhm", "Eletricidade", "Física"], views: 4380, likes: 122,
    video: "assets/videos/fisica-ohm.webm", poster: "assets/videos/fisica-ohm.jpg", videoPosition: "center",
    discussion: "",
    comments: [{ author: "mira", created: 4, body: "Finalmente entendi por que a resistência fica dividindo!" }]
  },
  {
    id: "r-historia-industrial", area: "historia", author: "nina", duration: "00:09",
    title: "Revolução Industrial em três mudanças",
    shortTitle: "A Revolução Industrial em 3 mudanças",
    hook: "Máquinas mudaram o trabalho, a produção e as cidades.",
    visualTitle: "Da oficina à fábrica",
    boardLabel: "HISTÓRIA · SÉCULO XVIII",
    visualLines: ["máquinas a vapor", "produção em escala", "urbanização acelerada"],
    caption: "A industrialização começou na Inglaterra no século XVIII e transformou a produção, as relações de trabalho e o crescimento das cidades. O processo aconteceu em etapas e se espalhou pelo mundo.",
    steps: ["Novas máquinas ampliaram a produção nas fábricas.", "O trabalho assalariado e a produção em escala ganharam força.", "A urbanização acelerou com a migração para os centros industriais."],
    tags: ["RevoluçãoIndustrial", "História", "ENEM"], views: 3670, likes: 98,
    video: "assets/videos/historia-industrial.webm", poster: "assets/videos/historia-industrial.jpg", videoPosition: "center",
    discussion: "",
    comments: [{ author: "lara", created: 3, body: "A ligação entre fábrica e crescimento das cidades ficou bem clara." }]
  },
  {
    id: "r-ingles-tempos", area: "ingles", author: "bia", duration: "00:09",
    title: "Simple past x present perfect",
    shortTitle: "Passado definido ou experiência?",
    hook: "O segredo é perceber se o momento está definido.",
    visualTitle: "O tempo muda o sentido",
    boardLabel: "INGLÊS · VERB TENSES",
    visualLines: ["I saw it yesterday.", "momento definido → simple past", "I have seen it. → experiência"],
    caption: "Use simple past para uma ação concluída com momento passado definido. O present perfect costuma destacar uma experiência ou resultado sem dizer quando ocorreu.",
    steps: ["Simple past: I saw it yesterday — o momento está definido.", "Present perfect: I have seen it — a experiência importa, não a data.", "Expressões como yesterday pedem simple past."],
    tags: ["Inglês", "Grammar", "PresentPerfect"], views: 4820, likes: 153,
    video: "assets/videos/ingles-tempos.webm", poster: "assets/videos/ingles-tempos.jpg", videoPosition: "center",
    discussion: "p13",
    comments: [{ author: "theo", created: 1, body: "A dica do yesterday já me ajuda a escolher o tempo." }]
  },
  {
    id: "r-biologia-osmose", area: "biologia", author: "mira", duration: "00:09",
    title: "Osmose: para onde a água se desloca?",
    shortTitle: "Osmose em uma célula",
    hook: "A água passa pela membrana em direção ao lado mais concentrado.",
    visualTitle: "Água em busca de equilíbrio",
    boardLabel: "BIOLOGIA · TRANSPORTE CELULAR",
    visualLines: ["menos soluto → mais soluto", "membrana semipermeável", "osmose: água em movimento"],
    caption: "Na osmose, a água atravessa uma membrana semipermeável. Em uma explicação básica, ela tende a se deslocar da solução menos concentrada em solutos para a mais concentrada.",
    steps: ["A membrana permite a passagem de água, mas restringe certos solutos.", "Compare a concentração de solutos nos dois lados.", "A água tende a ir para o lado mais concentrado até o equilíbrio."],
    tags: ["Osmose", "Citologia", "Biologia"], views: 3910, likes: 111,
    video: "assets/videos/biologia-osmose.webm", poster: "assets/videos/biologia-osmose.jpg", videoPosition: "center",
    discussion: "",
    comments: [{ author: "heloisa", created: 2, body: "Ótima visualização para lembrar o sentido do fluxo de água." }]
  },
  {
    id: "r-sociologia-fatos", area: "sociologia", author: "lara", duration: "00:09",
    title: "Fato social x ação social: não confunda",
    shortTitle: "Durkheim ou Weber?",
    hook: "Um parte das regras coletivas; o outro, do sentido da ação.",
    visualTitle: "Do coletivo ao indivíduo",
    boardLabel: "SOCIOLOGIA · CONCEITOS",
    visualLines: ["Durkheim: fato social", "externo · geral · coercitivo", "Weber: ação com sentido"],
    caption: "Para Durkheim, fatos sociais são maneiras coletivas de agir que existem fora do indivíduo e exercem influência. Para Weber, ação social é a conduta à qual a pessoa atribui sentido em relação a outras.",
    steps: ["Durkheim: observe regras e padrões coletivos que influenciam as pessoas.", "Weber: pergunte qual sentido a pessoa atribui à própria ação.", "Lembrete: um conceito olha para padrões sociais; o outro, para ações com sentido."],
    tags: ["Sociologia", "Durkheim", "Weber"], views: 3280, likes: 87,
    video: "assets/videos/sociologia-social.webm", poster: "assets/videos/sociologia-social.jpg", videoPosition: "center",
    discussion: "p17",
    comments: [{ author: "ana", created: 4, body: "A comparação lado a lado resolveu a confusão." }]
  },
  {
    id: "r-quimica-ph", area: "quimica", author: "heloisa", duration: "00:09",
    title: "Escala de pH: ácido, neutro ou básico?",
    shortTitle: "pH sem decorar a tabela",
    hook: "O número indica a acidez ou basicidade da solução.",
    visualTitle: "Leia o pH em três faixas",
    boardLabel: "QUÍMICA · SOLUÇÕES",
    visualLines: ["pH < 7 → ácido", "pH = 7 → neutro", "pH > 7 → básico"],
    caption: "Em soluções aquosas diluídas, pH abaixo de 7 indica acidez, pH 7 é neutro e acima de 7 indica basicidade. A escala é logarítmica: uma unidade representa uma mudança de dez vezes na concentração de H⁺.",
    steps: ["Leia o valor do pH na escala.", "Abaixo de 7: ácido; igual a 7: neutro; acima de 7: básico.", "A escala é logarítmica, então diferenças de uma unidade são importantes."],
    tags: ["pH", "Ácidos", "Química"], views: 4110, likes: 136,
    video: "assets/videos/quimica-ph.webm", poster: "assets/videos/quimica-ph.jpg", videoPosition: "center",
    discussion: "p15",
    comments: [{ author: "davi", created: 1, body: "A escala logarítmica explica por que o pH muda tanto com um número só." }]
  }
];
