/* Projetos institucionais 2027: semanas, materiais e textos para o Batista Informa */
window.CBB_PROJ = (() => {
const IMG = { feira: '/img/feira.jpg', pc: '/img/pequenos.jpg' };
const MAT = {
  pcProjeto: { t: 'Projeto completo · Pequenos Cientistas 2027', u: '/materiais/projeto-pequenos-cientistas-2027.pdf' },
  pcGeral: { t: 'Apostila geral do projeto', u: '/materiais/apostila-pequenos-cientistas-geral.pdf' },
  m12: { t: 'Apostila · Maternal 1 e 2', u: '/materiais/apostila-maternal-1-e-2.pdf' },
  m3: { t: 'Apostila · Maternal 3', u: '/materiais/apostila-maternal-3.pdf' },
  p1: { t: 'Apostila · 1º Período', u: '/materiais/apostila-1-periodo.pdf' },
  p2: { t: 'Apostila · 2º Período', u: '/materiais/apostila-2-periodo.pdf' },
  flProjeto: { t: 'Projeto completo · Feira Literária 2027', u: '/materiais/projeto-feira-literaria-2027.pdf' },
  flApres: { t: 'Apresentação · Nas Pegadas do Leão', u: '/materiais/apresentacao-nas-pegadas-do-leao.pdf' },
  diario12: { t: 'Diário de Bordo · 1º e 2º ano', u: '/materiais/diario-de-bordo-1-e-2-ano.pdf' },
  diario35: { t: 'Diário de Bordo · 3º ao 5º ano', u: '/materiais/diario-de-bordo-3-ao-5-ano.pdf' },
  passA4: { t: 'Passaporte de Leitura · A4 (imprimir na escola)', u: '/materiais/passaporte-a4.pdf' },
  passA6: { t: 'Passaporte de Leitura · A6 (gráfica)', u: '/materiais/passaporte-a6.pdf' }
};
/* segundas-feiras das 26 semanas de projeto (março a setembro) */
const SEG = ['2027-03-01','2027-03-08','2027-03-15','2027-03-22','2027-03-29','2027-04-05','2027-04-12','2027-04-19','2027-04-26','2027-05-03','2027-05-10','2027-05-17','2027-05-24','2027-05-31','2027-06-07','2027-06-14','2027-06-21','2027-07-26','2027-08-02','2027-08-09','2027-08-16','2027-08-23','2027-08-30','2027-09-06','2027-09-13','2027-09-20'];
const semDe = monday => SEG.indexOf(monday) + 1;

/* ---------- Pequenos Cientistas, Grandes Ideias (Educação Infantil) ---------- */
const PC_FASE = n => n <= 9 ? 'Fase 1 · O que me move?' : n <= 17 ? 'Fase 2 · O que move as coisas?' : 'Fase 3 · O que move as pessoas?';
const PC = [
 ['O que move o mundo?', '1º Dia das Perguntas (01/03): cada criança traz sua pergunta; abertura do Painel das Perguntas e desenho inicial "O que move o mundo?"', 'Caça ao movimento pela escola: o que se move aqui? (folhas, balanço, portão, água, pessoas). Fotos e lista coletiva', 'Recebe o convite da Família Pesquisadora de março'],
 ['Que marcas deixamos quando nos movemos?', 'Pegadas com tinta: pés descalços em papel kraft longo; pegada da capa do passaporte', 'Pegadas na areia e na argila: de quem é essa marca? (sapatos, rodas, patas de brinquedo)', 'Constrói em casa o transporte da família'],
 ['O que me move até a escola?', 'Pictograma "Como chegamos à escola" usando as construções das famílias (M1/M2: explorar os objetos trazidos)', 'Família Pesquisadora, apresentações de março: cada criança mostra o transporte que construiu e conta como ele funciona (registro na Ficha da Família)', 'Conversa: "O que você contou para os colegas?"'],
 ['Por onde Jesus passou?', 'História bíblica: Jesus a pé, de barco e entrando em Jerusalém num jumentinho. O que movia as pessoas naquele tempo?', 'Efésios 5:2 e início da Trilha das Pegadas de Amor: a primeira pegada de cada criança com um gesto de cuidado', '"Que gesto de amor você fez hoje?"'],
 ['Quantos jeitos o corpo tem de se mover?', 'Circuito do corpo: engatinhar, rolar, saltar, andar na ponta dos pés, de costas, devagar e rápido', 'Trenzinho da amizade: quem se move comigo? Cada criança é um vagão com sua foto', 'Bilhete da Pergunta para o 2º Dia das Perguntas'],
 ['Como as pessoas se moviam antigamente?', '2º Dia das Perguntas (05/04) e escolha da Pergunta da Turma de abril', 'Imagens antigas de São Paulo: carroça, cavalo, bonde, barco a remo. Comparar com hoje', 'Entrevista com avós e construção do transporte antigo'],
 ['Por que a roda é tão importante?', 'Experiência: arrastar uma caixa pesada, depois sobre rolos e depois com rodas. O que ficou mais fácil?', 'Caça às rodas na escola + carimbos de rodas e tampinhas', 'Contar quantas rodas existem em casa'],
 ['O que empurra e o que puxa?', 'Classificação de brinquedos e imagens: terra, água, trilhos e ar (M1/M2: cestos de transportes para explorar)', 'Revelação do subtema da turma: chega uma "caixa misteriosa" com o veículo da turma; primeiras perguntas', 'Trazer um brinquedo de transporte para a mesa de curiosidades'],
 ['O que movia o mundo antigamente?', 'Criação do Semáforo das Emoções: vermelho paro, amarelo penso, verde sigo', 'Família Pesquisadora, apresentações de abril: transportes antigos e o que os avós contaram (registro na Ficha da Família)', 'Bilhete da Pergunta para o 3º Dia das Perguntas'],
 ['Como é o nosso transporte? Observar de perto', '', '3º Dia das Perguntas (03/05): perguntas sobre o transporte da turma e Pergunta da Turma de maio', 'Convite: "O transporte da minha turma"'],
 ['Do que ele é feito e que forma tem?', '', '', 'Pesquisa e construção em casa'],
 ['O que faz ele se mover?', '', 'Família Pesquisadora, apresentações de maio', '"O que faz o nosso carro, ônibus ou bicicleta andar?"'],
 ['Quem conduz esse caminho? Profissões', '', 'Visita de familiares motoristas, pilotos, maquinistas ou ciclistas', 'Bilhete da Pergunta para o 4º Dia das Perguntas'],
 ['Rápido ou devagar, perto ou longe?', '', '', 'Medir quanto tempo leva o caminho até a escola'],
 ['Por onde ele passa? Caminhos e mapas', '', '4º Dia das Perguntas (07/06) e Pergunta da Turma de junho', 'Convite: "O que faz andar?"'],
 ['Como era antes e como será no futuro?', '', 'Família Pesquisadora, apresentações de junho: objetos que se movem de verdade', 'Conversa sobre a descoberta favorita'],
 ['O que descobrimos até aqui? Retomada', '', 'Visitas entre turmas para mostrar experiências', 'Missão de férias: Diário de Bordo (foto de algo que se move nas férias)'],
 ['O que se moveu nas férias?', 'Roda do Diário de Bordo: cada criança mostra sua foto de férias', 'Mapa "Por onde passamos nas férias" com fios ligando a escola aos lugares visitados', 'Bilhete da Pergunta para o 5º Dia das Perguntas'],
 ['O que acontece com o planeta quando nos movemos?', '5º Dia das Perguntas (02/08) e Pergunta da Turma de agosto', 'Sábado letivo do Dia dos Pais (07/08): oficina "Nosso transporte amigo do planeta", que dá a largada na pesquisa de agosto', 'Convite: "Um transporte amigo do planeta"'],
 ['Os transportes sujam o ar?', 'Experiência das folhas: fita adesiva em folhas perto da rua e no jardim interno; comparar a poeira com lupa (M1/M2: sentir o vento do ventilador e brincar com lenços)', 'Classificar transportes que poluem e que não poluem; painel "amigos do ar"', 'Fazer um trajeto a pé ou de bicicleta em família'],
 ['Que pegadas deixamos no planeta?', 'Caminhada de cuidado pelo pátio: recolher resíduos limpos com luvas e pinças e separar por material', '"Pegadão": um pé gigante de papel com atitudes que cuidam da criação', 'Escolher uma atitude de cuidado com o planeta'],
 ['O que move os animais?', 'Trilhas de formigas com lupa e pegadas de animais: carimbos e adivinhação', 'Família Pesquisadora, apresentações de agosto: transportes amigos do planeta (registro na Ficha da Família)', 'Bilhete da Pergunta para o 6º Dia das Perguntas'],
 ['Todo mundo consegue passar por aqui?', 'Explorar a escola com carrinho de bebê ou cadeira de rodas (com adulto): onde passa e onde não passa?', 'Proposta da turma para um caminho mais acessível: placa, rampa de brinquedo ou carta à direção', 'Convite: "O transporte do futuro"'],
 ['O que move as pessoas a cuidar umas das outras?', '6º Dia das Perguntas (08/09): perguntas que continuam, para o painel da Mostra', 'Trilha das Pegadas de Amor: cada criança acrescenta um gesto de cuidado vivido no ano', 'Construção do transporte do futuro'],
 ['Nossas ideias mudaram?', 'Desenho final "O que move o mundo?" e pegada final, ao lado dos de março; curadoria do que vai para a Mostra', 'Família Pesquisadora, apresentações de setembro: o transporte do futuro (registro na Ficha da Família)', 'Enviar uma frase sobre o que percebeu no percurso da criança'],
 ['Como contar nossas descobertas?', 'Montagem do espaço da turma na Mostra, com as produções da turma e das famílias', 'Ensaio dos anfitriões e confecção dos cartões de embarque para os visitantes', 'Convite para a Mostra (em setembro)']
];
/* Fase 2 (semanas 10 a 17): cada turma no seu subtema */
const PC2 = {
  M1: ['Maternal 1 · Pezinhos que Passeiam', [
    ['Como nossos pés sentem o chão?', 'Tapete sensorial de texturas para explorar descalços (grama sintética, EVA, plástico bolha, tecido)', 'Pegadas com tinta atóxica em papéis de texturas diferentes'],
    ['Do que são feitos os caminhos?', 'Cesto dos tesouros: rodas, tampas grandes, madeira, tecidos e borracha', 'Painel tátil "o caminho da turma" com as texturas que as crianças mais procuraram'],
    ['O que faz as coisas andarem?', 'Empurrar e puxar: caixas, carrinhos de puxar com corda, bolas grandes', 'Bolas e carrinhos numa rampa baixa: soltar e acompanhar com o olhar'],
    ['Quem nos leva?', 'Passeio pela escola em carrinho de bebê ou carrinho de mão adaptado, com familiar convidado', 'Levar a boneca no carrinho ou na caixa: cuidar de quem carregamos'],
    ['Rápido ou devagar?', 'Música e movimento: andar ou engatinhar rápido e devagar ao som do chocalho', 'Rolinhos e bolas em rampas de inclinações diferentes'],
    ['Por onde passamos?', 'Circuito com túnel: dentro, fora, em cima, embaixo', 'Caminho de fita colorida no chão para seguir com carrinhos de empurrar'],
    ['Como eu andava antes?', 'Fotos de quando eram bebês no colo e agora andando', 'Nova pegada carimbada ao lado da pegada de março'],
    ['O que levamos na mala?', '"Mala de viagem" com os objetos do semestre para explorar de novo', 'Mural de fotos do semestre para as famílias']]],
  M2: ['Maternal 2 · Bi-Bi! Caminhos sobre Rodas', [
    ['Como é um carro de verdade?', 'Observar de perto a van escolar ou um carro parado: rodas, volante, faróis, buzina (com segurança)', 'Marcas gráficas e fotos do que mais chamou atenção'],
    ['Toda roda é redonda?', 'Testar rolar formas: círculo, quadrado, triângulo. Qual anda?', 'Construir um carrinho com caixa de leite e tampinhas'],
    ['O que faz o carrinho andar?', 'Empurrar, soprar ou puxar com barbante: qual vai mais longe?', 'Corpo-carro: bambolê como volante, acelerar e frear ao sinal'],
    ['Quem dirige?', 'Visita de familiar motorista, motoboy ou ciclista', 'Faz de conta do ônibus: motorista e passageiros, esperar a vez de dirigir'],
    ['Rápido ou devagar?', 'Rampa alta e rampa baixa: em qual o carrinho corre mais?', 'Marcar com fita colorida até onde cada carrinho chegou'],
    ['Por onde os carros passam?', 'Rua no chão com fita crepe: faixa de pedestre, garagem de blocos, semáforo da turma', 'Pintura com rodas de carrinho: o rastro dos pneus'],
    ['Como eram os carros antes?', 'Imagens de carroças, primeiros carros e bicicletas antigas', 'Colagem: um carro que não suja o ar'],
    ['O que levamos na mala?', 'Repetir a experiência favorita escolhida pela turma', 'Painel "O que descobrimos sobre as rodas"']]],
  M3: ['Maternal 3 · Navegar em Amor: Caminhos pelas Águas', [
    ['Por que o barco não afunda?', 'Observar barcos em miniatura, imagens e vídeo curto; roda de hipóteses', 'Desenho de observação do barco'],
    ['Do que pode ser feito um barco?', 'Testar materiais na água: madeira, isopor, papel, metal, plástico. Registro "pensei e aconteceu"', 'Construir um barco só com materiais que flutuaram'],
    ['O que faz o barco andar?', 'Barco com vela e sem vela: soprar e comparar; remar com colher', 'Corrida de barquinhos a sopro no tanque'],
    ['Quem conduz o barco?', 'História de Jesus no barco com os pescadores; conversa com convidado', '"Remar juntos": barco de tecido em que todos remam no mesmo ritmo'],
    ['Quanto o barco aguenta?', 'Massinha em bola e em forma de barco: quantas tampinhas cada um leva antes de afundar?', 'Registro da contagem com tampinhas coladas'],
    ['Por onde os barcos passam?', 'Maquete de rio com canaleta de água corrente', 'Rios de São Paulo em imagens: rio limpo e rio sujo'],
    ['Como eram os barcos antes?', 'Linha do tempo: canoa indígena, jangada, navio a vela, navio de hoje', 'Construir jangada com palitos e rolhas e testar na água'],
    ['O que levamos na mala?', 'Repetir a experiência favorita escolhida pela turma', 'Painel "O que descobrimos sobre as águas"']]],
  P1: ['1º Período · Trilhos que Unem: Trens e Metrô', [
    ['Como é um trem por dentro e por fora?', 'Observar o metrô em passeio à estação mais próxima (se autorizado) ou em vídeo', 'Desenho de observação + hipóteses: "Como o trem não sai do trilho?"'],
    ['Por que o trem não sai do trilho?', 'Explorar trilhos e rodas de trem de brinquedo; comparar roda de trem e de carro', 'Trem coletivo de caixas: contar vagões e criar sequência de cores'],
    ['O que faz o trem andar?', 'Trem de ímãs: vagões que se puxam e se empurram', 'Corpo-trem: puxar vagões em fila, ritmo e apito'],
    ['Quem trabalha no metrô?', 'Maquinista, agente de estação e segurança: convidado ou vídeo', 'Faz de conta da estação: bilhete, catraca, plataforma, "deixar sair antes de entrar"'],
    ['Perto ou longe?', 'Medir trajetos na escola com passos e com vagões; tempo com ampulheta', 'Pictograma: como cada criança chega à escola'],
    ['Por onde o trem passa?', 'Mapa do metrô: cores das linhas e estações; mapa da turma com as casas', 'Maquete de trilhos com túnel, ponte e estação'],
    ['Como eram os trens antes?', 'Linha do tempo: Maria-fumaça, bonde de São Paulo, metrô, trem-bala', 'Projeto da "estação para todos": elevador, piso tátil, rampa'],
    ['O que levamos na mala?', 'Repetir a experiência favorita escolhida pela turma', 'Painel "O que descobrimos sobre os trilhos"']]],
  P2: ['2º Período · Caminhos pelo Céu', [
    ['Como o avião fica no ar?', 'Observar aviões passando sobre a escola, imagens e vídeo de aeroporto; hipóteses', 'Desenho científico com as partes: asa, cauda, motor, janelas'],
    ['O ar existe?', 'Experiências com ar: saco plástico cheio, balão, abanador, copo emborcado na água', 'Registro "o ar empurra" com desenho e fala'],
    ['O que faz voar mais longe?', 'Três modelos de avião de papel: prever, lançar e medir com barbante', 'Redesenhar o avião que voou menos e testar de novo'],
    ['Quem conduz o avião?', 'Piloto, comissário e controlador: convidado familiar ou vídeo', 'Faz de conta do aeroporto: check-in, cartão de embarque, cinto e cuidado com o passageiro'],
    ['Como cair devagar?', 'Paraquedas de tamanhos diferentes: contar o tempo de queda', 'Gráfico de resultados com a turma'],
    ['Por onde os aviões passam?', 'Mapa do Brasil: de onde vieram as famílias? Traçar rotas com barbante', 'Construir e soltar pipas no pátio: observar o vento'],
    ['Como começou o voo?', 'Balões, Santos Dumont e o 14-Bis, aviões de hoje', 'Como os pássaros voam? Observar aves no jardim e comparar com o avião'],
    ['O que levamos na mala?', 'Repetir a experiência favorita escolhida pela turma', 'Painel "O que descobrimos sobre o céu"']]]
};
const PC_TURMA = { m12: ['M1', 'M2'], m3: ['M3'], p1: ['P1'], p2: ['P2'] };
const PC_APOST = { m12: 'm12', m3: 'm3', p1: 'p1', p2: 'p2' };
function pcSemana(serie, monday) {
  const n = semDe(monday); if (!n) return null;
  const [q, port, viv, fam] = PC[n - 1];
  const blocos = [];
  if (n >= 10 && n <= 17) {
    (PC_TURMA[serie] || []).forEach(k => { const [nome, rows] = PC2[k], r = rows[n - 10];
      blocos.push({ sub: nome, q: r[0], port: r[1], viv: r[2] }); });
  }
  const linhas = [`Pequenos Cientistas · Semana ${n} de 26 · ${PC_FASE(n)}`, `Foco da semana: ${q}`];
  if (blocos.length) blocos.forEach(b => { linhas.push(`${b.sub}: ${b.q}`, `• Atividade do portfólio: ${b.port}`, `• Vivência complementar: ${b.viv}`); });
  else if (port) { linhas.push(`• Atividade do portfólio: ${port}`, `• Vivência complementar: ${viv}`); }
  if (n >= 10 && n <= 17 && viv) linhas.push(`• Momento especial: ${viv}`);
  if (fam) linhas.push(`• Família: ${fam}`);
  return { proj: 'pc', n, titulo: q, fase: PC_FASE(n), blocos, port, viv, fam, texto: linhas.join('\n') };
}

/* ---------- Feira Literária · Nas Pegadas do Leão (Anos Iniciais) ---------- */
const FL_SERIE = {
  '1': { irmao: 'Lúcia, a Destemida', lugar: 'A casa do Professor e o guarda-roupa', virtude: 'fé e verdade', ef: 'Efésios 5:8', leitura: 'Leitura compartilhada da versão cartonada; a professora conta os trechos do original e conduz o registro do Diário de Bordo', prod: 'Reconto oral com fantoches; maquete do guarda-roupa; sequência de imagens; mural "o que eu encontraria do outro lado"', sa: 'Livro coletivo "A porta que a nossa turma encontrou" (a criança desenha e dita a frase)' },
  '2': { irmao: 'Edmundo, o Justo', lugar: 'A neve e o inverno da Feiticeira', virtude: 'justiça e perdão', ef: 'Efésios 4:32', leitura: 'Leitura individual da versão cartonada; a professora lê o livro original, capítulo por capítulo', prod: 'Cartas e bilhetes entre personagens (um pedido de desculpas de Edmundo); reconto escrito; cena curta dramatizada', sa: '"Uma segunda chance": alguém erra, é perdoado e muda (individual ou em duplas)' },
  '3': { irmao: 'Susana, a Gentil', lugar: 'O degelo, a primavera e a Mesa de Pedra', virtude: 'gentileza', ef: 'Efésios 4:2', leitura: 'Leitura individual do livro completo, com metas de capítulos; Clube do Livro', prod: 'Painel "o que derrete um inverno" com gestos gentis da turma; poema ou canção da primavera; leitura dramatizada', sa: '"A gentileza que derreteu um inverno"' },
  '4': { irmao: 'Pedro, o Magnífico', lugar: 'A floresta e o acampamento de Aslan', virtude: 'coragem que protege', ef: 'Efésios 6:10-11', leitura: 'Leitura individual do livro completo, com Diário de Bordo a cada capítulo; Clube do Livro', prod: 'Diário de bordo; mapa da jornada dos irmãos; o escudo da turma com as virtudes; booktalk', sa: '"Alguém que protege" (livro individual)' },
  '5': { irmao: 'Os quatro irmãos e Aslan', lugar: 'Cair Paravel e os quatro tronos', virtude: 'amor que serve', ef: 'Efésios 5:2', leitura: 'Leitura individual do livro completo, com metas semanais e rodas de conversa; padrinhos de leitura do 1º ano', prod: 'Booktrailer ou podcast; encenação da coroação; linha do tempo da história; resenha', sa: '"O reino que eu cuidaria"' }
};
const ANF = { 1: ['1', 'A casa do Professor e o guarda-roupa'], 2: ['2', 'A neve e o inverno da Feiticeira'], 3: ['4', 'A floresta e o acampamento de Aslan'], 4: ['3', 'O degelo, a primavera e a Mesa de Pedra'], 5: ['5', 'Cair Paravel e os quatro tronos'] };
/* [mês, capítulos, foco, superautor, visita (índice da anfitriã) ] */
const FL = [
 ['Março', 'Capítulo 1', 'Abertura: um guarda-roupa misterioso aparece na escola; cada turma recebe o livro, o seu irmão e o seu lugar de Nárnia. Entrega do Passaporte de Leitura e do Diário de Bordo', 'Escolher o livro da Árvore da etapa', 0],
 ['Março', 'Capítulos 2 e 3', 'Leitura com Diário de Bordo ("Querido diário, hoje eu li o capítulo...")', '', 0],
 ['Março', 'Capítulos 4 e 5', 'Leitura, Diário de Bordo e roda de conversa do mês', '', 0],
 ['Março', 'Retomada dos capítulos 1 a 5', 'Fim do mês: visitas à sala anfitriã', '', 1],
 ['Abril', 'Capítulo 6', 'Leitura e Diário de Bordo', 'Superautor: planejamento da história (mapa: personagem, porta, mundo, problema, o que muda no fim)', 0],
 ['Abril', 'Capítulo 7', 'Leitura e Diário de Bordo', 'Superautor: planejamento da história', 0],
 ['Abril', 'Capítulo 8', 'Leitura e Diário de Bordo', 'Superautor: planejamento da história', 0],
 ['Abril', 'Capítulo 9', 'Leitura, Diário de Bordo e roda de conversa do mês', '', 0],
 ['Abril', 'Retomada dos capítulos 6 a 9', 'Fim do mês: visitas à sala anfitriã', '', 2],
 ['Maio', 'Capítulo 10', 'Leitura e Diário de Bordo', 'Superautor: planejamento e primeiro rascunho', 0],
 ['Maio', 'Capítulo 11', 'Leitura e Diário de Bordo', 'Superautor: primeiro rascunho', 0],
 ['Maio', 'Capítulos 12 e 13', 'Leitura, Diário de Bordo e roda de conversa do mês', 'Superautor: primeiro rascunho', 0],
 ['Maio', 'Retomada dos capítulos 10 a 13', 'Fim do mês: visitas à sala anfitriã', '', 3],
 ['Junho', 'Capítulo 14', 'Leitura e Diário de Bordo', 'Superautor: escrita', 0],
 ['Junho', 'Capítulo 15', 'Leitura e Diário de Bordo', 'Superautor: escrita', 0],
 ['Junho', 'Capítulo 16', 'Leitura, Diário de Bordo e roda de conversa do mês', 'Superautor: escrita (se o prazo de impressão exigir, revisar ainda em junho)', 0],
 ['Junho', 'Retomada dos capítulos 14 a 16', 'Fim do mês: visitas à sala anfitriã', '', 4],
 ['Agosto', 'Retomada da história', 'Volta das férias: onde paramos? Leitura em família de junho e o livro da Árvore da etapa', 'Superautor: revisão em duplas e com a professora', 0],
 ['Agosto', 'Capítulo 17', 'Último capítulo e Diário de Bordo', 'Superautor: revisão', 0],
 ['Agosto', 'Capítulo 17', 'Clube do Livro de Nárnia (3º ao 5º ano); roda de histórias no 1º e no 2º ano', 'Superautor: ilustração, capa, dedicatória e "sobre o autor"', 0],
 ['Agosto', 'Fechamento da leitura', 'Página "Minhas impressões para o clube" e preparação da exposição', 'Superautor: envio para impressão', 0],
 ['Agosto', 'Fechamento da leitura', 'Fim do mês: visitas à sala anfitriã. Fim da jornada de leitura', '', 5],
 ['Setembro', 'Montagem', 'Montagem da exposição a partir do eixo da sala', '', 0],
 ['Setembro', 'Montagem', 'Montagem da exposição e ensaio da apresentação da turma', '', 0],
 ['Setembro', 'Montagem', 'Ensaio dos anfitriões e da sessão de autógrafos; a pegada que eu deixo no Passaporte', '', 0],
 ['Setembro', 'Feira Literária', 'Ajustes finais para a culminância em setembro: Feira Literária junto com a Mostra Pequenos Cientistas, com sessão de autógrafos', '', 0]
];
function flSemana(serie, monday) {
  const n = semDe(monday); const T = FL_SERIE[serie]; if (!n || !T) return null;
  const [mes, cap, foco, sa, vis] = FL[n - 1];
  const linhas = [`Feira Literária · Nas Pegadas do Leão · Semana ${n} de 26 (${mes})`, `Leitura: ${cap}. ${foco}`];
  if (vis) { const [an, lugar] = ANF[vis];
    linhas.push(an === serie ? `• Nossa turma é a anfitriã (${lugar}): uma turma visitante por dia, de segunda a quinta; na sexta, carimbar o nosso visto e conversar sobre o que vivemos`
      : `• Visita à sala do ${an}º ano (${lugar}): carimbo no Passaporte e registro do que os colegas estão aprendendo`); }
  if (n <= 22 && !/Montagem|Feira/.test(cap)) linhas.push(`• Na semana: 2 encontros com o livro (20 a 30 min), 1 roda de conversa e 1 momento de criação. ${T.leitura}`);
  if (sa) linhas.push(`• ${sa}. Tema do ${serie}º ano: ${T.sa}`);
  linhas.push(`• Irmão de jornada: ${T.irmao} · virtude: ${T.virtude} (${T.ef})`);
  if (n >= 23) linhas.push(`• Eixo da sala na Feira: ${T.lugar}. Sugestões: ${T.prod}`);
  return { proj: 'fl', n, titulo: `${mes} · ${cap}`, mes, texto: linhas.join('\n') };
}

/* ---------- textos para o Batista Informa (por etapa) ---------- */
const INF_EI = {
  1: ['Pequenos Cientistas, Grandes Ideias · O que move o mundo?', 'Em 2027, a Educação Infantil investiga os caminhos: como as pessoas, os animais e as coisas se movimentam pelo mundo, e que marcas deixamos por onde passamos. O projeto, ligado ao tema anual Por Onde Eu Passar e a Efésios 5:2, vai de março a setembro e termina na Mostra do Conhecimento, a culminância em setembro.\nNesta etapa vivemos a Fase 1, "O que me move?" (março e abril): pegadas, circuitos do corpo, o caminho até a escola, como as pessoas se moviam no tempo de Jesus e de nossos avós e a importância da roda. Em abril cada turma conhece o seu subtema: Maternal 1, os pezinhos que passeiam; Maternal 2, as rodas; Maternal 3, as águas; 1º Período, os trilhos; 2º Período, o céu.\nUma vez por mês acontece o Dia das Perguntas, em que as crianças trazem as perguntas que vão guiar a pesquisa da turma, e a Família Pesquisadora, em que a família pesquisa e constrói com a criança um material sobre o tema do mês. Cada semana gera uma página do Passaporte do Pequeno Viajante, o portfólio do ano.'],
  2: ['Pequenos Cientistas, Grandes Ideias · O que move o mundo?', 'Nesta etapa, cada turma aprofunda o seu subtema na Fase 2, "O que move as coisas?" (maio e junho): como é o nosso transporte, do que é feito, o que o faz se mover, quem o conduz, por onde passa e como era antes. Recebemos familiares motoristas, pilotos, maquinistas e ciclistas e fazemos visitas entre turmas para trocar descobertas.\nNas férias, a missão em família é o Diário de Bordo: uma foto de algo que se move. Na volta, começa a Fase 3, "O que move as pessoas?": as marcas que deixamos no planeta, o ar que queremos limpo e o cuidado com quem caminha conosco. No sábado letivo de 07/08, a oficina "Nosso transporte amigo do planeta" abre a pesquisa de agosto.'],
  3: ['Pequenos Cientistas, Grandes Ideias · O que move o mundo?', 'Nesta etapa concluímos a Fase 3: acessibilidade ("todo mundo consegue passar por aqui?"), o 6º Dia das Perguntas, a Trilha das Pegadas de Amor e o transporte do futuro construído em família. As crianças fazem o desenho final e a pegada de setembro, ao lado dos registros de março, e escolhem o que vai para a Mostra.\nNa culminância, em setembro, a Mostra do Conhecimento vira uma grande estação de pesquisa: cada turma recebe os visitantes com um cartão de embarque feito pelas crianças, e a Galeria das Famílias Pesquisadoras mostra tudo o que foi construído em casa ao longo do ano. O Passaporte do Pequeno Viajante é entregue às famílias.']
};
const INF_EF = s => { const T = FL_SERIE[s] || FL_SERIE['3']; return {
  1: ['Feira Literária · Nas Pegadas do Leão', `Em 2027, todas as turmas do 1º ao 5º ano leem O Leão, a Feiticeira e o Guarda-Roupa, de C. S. Lewis, em um projeto ligado ao tema anual Por Onde Eu Passar e a Efésios 5:2. A frase que costura a jornada: "Por onde Aslan passa, o inverno vai embora. E por onde eu passar?"\nNossa turma caminha com ${T.irmao}, aprofunda "${T.lugar}" e estuda a virtude ${T.virtude} (${T.ef}). Nesta etapa lemos os capítulos 1 a 9, com o Diário de Bordo a cada capítulo, e recebemos o Passaporte de Leitura. No fim de cada mês, as turmas visitam a sala anfitriã daquela parte da história e ganham um carimbo no Passaporte. Também começamos a planejar, no Superautor, o livro que cada estudante vai escrever, e escolhemos um livro da etapa na Plataforma Árvore.`],
  2: ['Feira Literária · Nas Pegadas do Leão', `Nesta etapa seguimos a jornada em Nárnia com os capítulos 10 a 17: a floresta, o degelo, a Mesa de Pedra e Cair Paravel. Nossa turma continua com ${T.irmao} e a virtude ${T.virtude}. No Superautor, os estudantes escrevem, revisam e ilustram o próprio livro, inspirados em Nárnia, com portais, mundos e personagens criados por eles.\nEm junho, a família lê com a criança o livro da Árvore da etapa. Em agosto, terminamos a história com o Clube do Livro de Nárnia e visitamos a sala do 5º ano, em Cair Paravel.`],
  3: ['Feira Literária · Nas Pegadas do Leão', `Nesta etapa a jornada chega ao fim: as turmas montam a exposição a partir do eixo da sala, "${T.lugar}", e ensaiam a apresentação. A Feira Literária é a culminância em setembro, no mesmo dia da Mostra Pequenos Cientistas, com a sessão de autógrafos dos livros escritos no Superautor. No Passaporte de Leitura, cada estudante registra a pegada que deixa ao fim da jornada.`]
}; };
function informa(serie, etapa, ei) { const t = ei ? INF_EI[etapa] : INF_EF(serie)[etapa]; return t ? { titulo: t[0], texto: t[1] } : null; }

function materiais(serie, ei, coord) {
  if (coord) return { pc: [MAT.pcProjeto, MAT.pcGeral, MAT.m12, MAT.m3, MAT.p1, MAT.p2], fl: [MAT.flProjeto, MAT.flApres, MAT.diario12, MAT.diario35, MAT.passA4, MAT.passA6] };
  if (ei) return { pc: [MAT.pcProjeto, MAT[PC_APOST[serie]], MAT.pcGeral].filter(Boolean), fl: [] };
  return { pc: [], fl: [MAT.flProjeto, MAT.flApres, ['1','2'].includes(serie) ? MAT.diario12 : MAT.diario35, MAT.passA4, MAT.passA6] };
}
/* calendário visual dos dois projetos */
const DIA_PERG = { 1: '1º', 6: '2º', 10: '3º', 15: '4º', 19: '5º', 24: '6º' }, FAM = [3, 9, 12, 16, 22, 25];
const MESES = [['Março', [1,2,3,4]], ['Abril', [5,6,7,8,9]], ['Maio', [10,11,12,13]], ['Junho', [14,15,16,17]], ['Julho', []], ['Agosto', [18,19,20,21,22]], ['Setembro', [23,24,25,26]]];
const SA = { 'Março': 'Livro da Árvore da etapa', 'Abril': 'Superautor: planejar', 'Maio': 'Superautor: rascunho', 'Junho': 'Superautor: escrever', 'Agosto': 'Superautor: revisar e ilustrar', 'Setembro': 'Lançamento dos livros' };
function calendario() {
  return MESES.map(([nome, ws]) => ({ nome, sa: SA[nome] || '', semanas: ws.map(n => { const seg = SEG[n - 1], fl = FL[n - 1], tags = [];
    if (DIA_PERG[n]) tags.push(['pc', DIA_PERG[n] + ' Dia das Perguntas']);
    if (FAM.includes(n)) tags.push(['pc', 'Família Pesquisadora']);
    if (fl[4]) tags.push(['fl', 'Visita à sala do ' + ANF[fl[4]][0] + 'º ano']);
    if (n === 20) tags.push(['fl', 'Clube do Livro de Nárnia']);
    if (n === 19) tags.push(['pc', 'Sábado letivo 07/08']);
    if (n === 26) tags.push(['all', 'Culminância em setembro: Mostra e Feira Literária']);
    const fim = new Date(+seg.slice(0,4), +seg.slice(5,7) - 1, +seg.slice(8,10) + 4);
    return { n, ini: seg, fim: String(fim.getDate()).padStart(2,'0') + '/' + String(fim.getMonth()+1).padStart(2,'0'), pc: PC[n - 1][0], fl: fl[1], tags }; }) }));
}
/* conteúdo fixo da página do projeto no Batista Informa */
const BIO = 'Clive Staples Lewis (1898–1963) nasceu em Belfast, na Irlanda do Norte, e foi professor de literatura nas universidades de Oxford e de Cambridge, na Inglaterra. Depois de anos longe da fé, tornou-se cristão em 1931, em longas conversas com amigos como J. R. R. Tolkien, autor de O Senhor dos Anéis. Escreveu livros sobre a fé lidos até hoje no mundo todo, como Cristianismo Puro e Simples. Entre 1950 e 1956 publicou As Crônicas de Nárnia, sete livros traduzidos para dezenas de línguas. O Leão, a Feiticeira e o Guarda-Roupa foi o primeiro a ser publicado: quatro irmãos atravessam um guarda-roupa e encontram Aslan, o grande Leão, cuja chegada faz o inverno ir embora.';
const CART = 'O Leão, a Feiticeira e o Guarda-Roupa · versão cartonada para pequenos leitores (As Crônicas de Nárnia para pequenos leitores, Harper Kids, 2023) · ISBN 9786559800742';
const COMPLETO = 'O Leão, a Feiticeira e o Guarda-Roupa · livro completo, HarperCollins Brasil, tradução de Ronald Kyrmse (capa dura 2026 ou Coleção de Luxo)';
function compra(serie, etapa) {
  if (etapa !== 1) return 'Livro físico desta etapa: escolhido pela professora, em diálogo com a virtude da turma. A lista será enviada pela Coordenação.\nLivro digital: escolhido na Plataforma Árvore' + (serie === '1' ? ' (no 1º ano, livro do acervo da sala).' : '.');
  const L = { '1': [CART, '1 exemplar por estudante', 'Leitura compartilhada com a professora'], '2': [CART, '1 exemplar por estudante', 'Leitura individual; a professora lê o livro original com a turma'] }[serie] || [COMPLETO, '1 exemplar por estudante', 'Leitura individual e Clube do Livro'];
  return L.join('\n') + '\nO cartonado pode aparecer como "sob encomenda" nas livrarias: encomende com antecedência e confira o ISBN no pedido. A escola inteira usa a mesma tradução, em que o leão se chama Aslan.';
}
const PC_CARDS = [
  ['Dia das Perguntas', 'Uma vez por mês as crianças trazem as próprias perguntas, com as palavras delas. A turma escolhe a Pergunta da Turma, que guia a pesquisa do mês; as outras ficam na Caixa das Perguntas.'],
  ['Família Pesquisadora', 'Todo mês a família pesquisa e constrói com a criança um material ligado ao tema (um meio de transporte, uma maquete, um objeto que se move), e a criança apresenta aos colegas na roda.'],
  ['Passaporte do Pequeno Viajante', 'O portfólio do ano, em formato A3: uma atividade por semana, com foto, fala da criança e etapa da pesquisa, além das Fichas da Família e das pegadas de março e de setembro.'],
  ['Pegadas de Amor', 'Inspirados em Efésios 5:2, "andai em amor", conversamos sobre as marcas que deixamos no planeta e nas pessoas: esperar a vez, ajudar o colega a passar, cuidar da criação.']
];
const PC_SUB = { m12: 'Maternal 1 · Pezinhos que Passeiam (o corpo e o chão) e Maternal 2 · Bi-Bi! Caminhos sobre Rodas', m3: 'Maternal 3 · Navegar em Amor: Caminhos pelas Águas', p1: '1º Período · Trilhos que Unem: Trens e Metrô', p2: '2º Período · Caminhos pelo Céu' };
const PC_FASES = { 1: 'Fase 1 · O que me move? (março e abril)', 2: 'Fase 2 · O que move as coisas? (maio e junho) e início da Fase 3', 3: 'Fase 3 · O que move as pessoas? e Mostra (culminância em setembro)' };
return { BIO, compra, PC_CARDS, PC_SUB, PC_FASES, calendario, IMG, MAT, SEG, semDe, pcSemana, flSemana, informa, materiais, FL_SERIE, PC_TURMA, PC2 };
})();
