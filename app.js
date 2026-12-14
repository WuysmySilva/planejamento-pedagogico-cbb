{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ANO = 2027;

/* ---------- turmas ---------- */
const SEGS = [['m12','Maternal I e II'],['m3','Maternal III'],['p1','1º Período'],['p2','2º Período'],['1','1º ano'],['2','2º ano'],['3','3º ano'],['4','4º ano'],['5','5º ano']];
const SER = SEGS.map(s => s[0]), EIS = ['m12','m3','p1','p2'], EFS = ['1','2','3','4','5'], PROVS = ['2','3','4','5'];
const LAB = Object.fromEntries(SEGS);
const isEI = s => EIS.includes(s);

/* ---------- componentes ---------- */
const C_EF = [['arte','Arte'],['cie','Ciências'],['ef','Educação Física'],['er','Ensino Religioso'],['geo','Geografia'],['his','História'],['ing','Inglês (Programa Bilíngue)'],['lp','Língua Portuguesa'],['mat','Matemática'],['red','Redação'],['rob','Robótica'],['soc','Socioemocional'],['mus','Música']];
const C_EI = [['mus','Musicalização'],['ef','Educação Física'],['ing','Inglês'],['er','Ensino Religioso'],['eu','O eu, o outro e o nós'],['corpo','Corpo, gestos e movimentos'],['tracos','Traços, sons, cores e formas'],['escuta','Escuta, fala, pensamento e imaginação'],['espacos','Espaços, tempos, quantidades, relações e transformações'],['soc','Socioemocional']];
const CAMPOS = ['eu','corpo','tracos','escuta','espacos'];
const CN_EF = Object.fromEntries(C_EF), CN_EI = Object.fromEntries(C_EI);
const cname = (s, c) => (isEI(s) ? CN_EI : CN_EF)[c] || c;
const compList = s => isEI(s) ? C_EI : C_EF;
const SHORT = {arte:'Arte',cie:'Ciên.',ef:'Ed. Fís.',er:'Ens. Rel.',geo:'Geo.',his:'Hist.',ing:'Inglês',lp:'L. Port.',mat:'Mat.',red:'Red.',rob:'Rob.',soc:'Socioem.',mus:'Música',eu:'O eu/outro',corpo:'Corpo',tracos:'Traços',escuta:'Escuta',espacos:'Espaços'};
const AREA = {lp:'LINGUAGENS',arte:'LINGUAGENS',ef:'LINGUAGENS',ing:'LINGUAGENS',mat:'MATEMÁTICA',cie:'CIÊNCIAS DA NATUREZA',geo:'CIÊNCIAS HUMANAS',his:'CIÊNCIAS HUMANAS',er:'ENSINO RELIGIOSO',soc:'SOCIOEMOCIONAL',rob:'ROBÓTICA',mus:'MÚSICA'};
const INF_EF = ['lp','arte','ef','ing','mat','cie','geo','his','er','soc','rob','mus'];
const INF_EI = ['mus','ef','ing','er','eu','tracos','escuta','espacos','corpo','soc'];

/* ---------- equipe (nomes e RA/chapa da planilha) ---------- */
const TEAM = [
 ['045041','Beatriz Santos','Beatriz Fonseca da Silva Santos','Educação Infantil'],
 ['044822','Jean Carla Rodrigues','Jean Carla da Silva Rodrigues','Educação Infantil'],
 ['044749','Juliana Souza','Juliana Pereira Alves de Souza','Educação Infantil'],
 ['044235','Maria Eliane Oliveira','Maria Eliane Rocha de Oliveira','Educação Infantil'],
 ['047167','Larissa Martorelli','Larissa Moraes Martorelli','Regente'],
 ['042716','Raquel Marques','Raquel Vitorino Marques','Regente'],
 ['047155','Tatiane Santos','Tatiane Aparecida Moreira Santos','Regente'],
 ['047317','Gerusa Alves','Gerusa Marques Ferreira Alves','Regente'],
 ['046835','Leila Santos','Leila Aparecida da Ressurreição dos Santos','Regente'],
 ['042838','Andrea Meschini','Andrea Fagundes Meschini','Regente'],
 ['047169','Danielly Fonseca','Danielly Massumi Kuba Fonseca','Regente'],
 ['042747','Luciana Oliveira','Luciana de Souza Oliveira Pinto','Regente'],
 ['047166','Andrea Hirsch','Andrea Hirsch Ribeiro','Arte'],
 ['042911','Karina Kenchian','Karina Hripsime Kenchian','Arte'],
 ['047149','Aline Ramos','Aline Timoteo Ramos','Educação Física'],
 ['042727','Carlos Dunck','Carlos da Silva Dunck','Educação Física'],
 ['042748','Raquel Costa','Raquel Soares Costa','Ensino Religioso'],
 ['042729','Claudia Roncatto','Claudia Roncatto','Inglês'],
 ['047238','Tatiane Lobo','Tatiane Lobo da Silva','Inglês'],
 ['047753','Isabelle Xisto','Isabelle Xisto Pereira','Inglês'],
 ['045060','Danielle Padilha','Danielle Ramos Costa Padilha','Inglês'],
 ['047170','Renato Campos','Renato Pereira Campos','Robótica'],
 ['042794','Adarlei Martins','Adarlei Martins','Socioemocional'],
 ['047057','Andressa Marinoni','Andressa Medeiros Marinoni Prado','Música']
].map(([id,n,full,f]) => ({id,n,full,f}));
const TN = Object.fromEntries(TEAM.map(t => [t.id, t.n]));
const REG = {1:['047167'],2:['042716','047155'],3:['047317','046835'],4:['042838'],5:['047169','042747']};
const espec = s => ({arte: s==='1'?['042911']:['047166','042911'], ef: s==='1'?['047149']:s<'4'?['042727','047149']:['042727'], er:['042748'],
  ing: s==='1'?['042729']:s==='4'?['047753','042729']:['047238','042729'], rob:['047170'], soc:['042794']});
const defAtr = s => { const o = {};
  if (isEI(s)) { C_EI.forEach(([k]) => { if (k !== 'soc' && !(k === 'ing' && s === 'm12')) o[k] = []; }); return o; }
  const e = espec(s); C_EF.forEach(([k]) => { if (k === 'mus') { if (s === '1') o.mus = ['047057']; } else o[k] = e[k] || REG[s]; }); return o; };
const DEF_ATR = Object.fromEntries(SER.map(s => ['s'+s, defAtr(s)]));
const DEF_ET = [{n:1,ini:'2027-01-26',fim:'2027-05-04'},{n:2,ini:'2027-05-05',fim:'2027-09-08'},{n:3,ini:'2027-09-09',fim:'2027-12-16'}];
/* Calendário Descritivo Geral 2027 (EI/AI): dias sem aula */
const NOAULA = {'2027-01-25':'Feriado','2027-02-08':'Recesso de Carnaval','2027-02-09':'Feriado de Carnaval','2027-02-10':'Recesso de Carnaval','2027-03-26':'Feriado de Páscoa',
  '2027-04-21':'Feriado de Tiradentes','2027-05-27':'Feriado de Corpus Christi','2027-05-28':'Recesso','2027-09-06':'Recesso','2027-09-07':'Feriado da Independência',
  '2027-10-11':'Recesso (Dia do Professor)','2027-10-12':'Feriado de N. Sra. Aparecida','2027-11-01':'Recesso','2027-11-02':'Feriado de Finados','2027-11-15':'Feriado da Proclamação da República'};
const FERIAS = ['2027-06-24','2027-07-23'];
const EVENTOS = {'2027-01-26':'Início do ano letivo e da 1ª etapa','2027-05-04':'Encerramento da 1ª etapa','2027-05-05':'Início da 2ª etapa','2027-06-21':'Jogos Estudantis (21 a 23/06)',
  '2027-06-24':'Início das férias (24/06 a 23/07)','2027-07-26':'Retorno das férias','2027-09-08':'Encerramento da 2ª etapa','2027-09-09':'Início da 3ª etapa',
  '2027-12-04':'Encerramento do 2º Período','2027-12-16':'Encerramento da 3ª etapa e do ano letivo','2027-12-17':'Exame final','2027-03-24':'Musical de Páscoa'};
const COMO = ['Organize um horário fixo de estudo durante a semana.','Escolha um local tranquilo, bem iluminado e sem distrações.','Não deixe para estudar apenas na véspera da prova. Estude um pouco a cada dia.','Leia com atenção as páginas indicadas no livro e revise as atividades já realizadas.','Observe imagens, esquemas e infográficos, pois eles ajudam na compreensão.','Explique com suas próprias palavras os conteúdos estudados.','Treine responder às questões de forma completa, usando termos aprendidos em aula.'];
const NOTA = 'Quando houver perda de prova ou trabalhos avaliativos, as justificativas deverão ser entregues na recepção da Coordenação ou encaminhadas para o e-mail prof.anaflavia@redebatista.edu.br, em até 48 horas após a prova ou trabalho avaliativo. As justificativas serão analisadas pela Coordenação da série para acesso à 2ª chamada ou prova de peso 2, podendo ser deferida ou não. São faltas justificáveis os casos de atestado médico, atletas convocados ou luto na família.';
const CONTATOS_EI = 'Direção da Unidade: Andrea Silva – andreasilva@redebatista.edu.br\nAssessora Pedagógica: Ana Flávia Silva – prof.anaflavia@redebatista.edu.br\nCoordenação Pedagógica: Gabrielle Bertolino – gabriellebertolino@redebatista.edu.br\nCapelania: Pr. Márcio Juk – marciojuk@redebatista.edu.br';
const CONTATOS = 'Direção da Unidade: Andrea Silva – andreasilva@redebatista.edu.br\nCoordenação Pedagógica: Ana Flávia Silva – prof.anaflavia@redebatista.edu.br\nCapelania: Pr. Márcio Juk – marciojuk@redebatista.edu.br';
/* distribuição de pontos — planilha RBE "Distribuição das Avaliações", 2º ao 5º ano */
const PT_COLS = [['lp','Língua Portuguesa'],['mat','Matemática'],['geo','Geografia'],['his','História'],['cie','Ciências'],['ing','Inglês']];
const PT_E1 = { lp: 'Diagnóstico: aula inaugural | 0,0\n1ª prova | 10,0 pontos\n2ª prova | 10,0 pontos\nPrática avaliativa: redação avaliativa | 2,0 pontos\nProva de redação com gênero definido (mesmo gênero da redação avaliativa) | 4,0 pontos\nEducacross, Eureka, Árvore (leitura) e Para Casa | 3,0 pontos\nAtitude em sala | 1,0 ponto',
  mat: 'Diagnóstico: aula inaugural | 0,0\n1ª prova (com questão extra de lógica) | 10,0 pontos\n2ª prova (com questão extra de lógica) | 10,0 pontos\nProva de fatos e operações | 5,0 pontos\nEducacross, Eureka e Para Casa | 4,0 pontos\nAtitude em sala | 1,0 ponto',
  geo: 'Diagnóstico: aula inaugural | 0,0\n1ª prova | 10,0 pontos\n2ª prova | 10,0 pontos\nTrabalho interdisciplinar ou atividade prática | 5,0 pontos\nEducacross, Eureka e Para Casa | 4,0 pontos\nAtitude em sala | 1,0 ponto',
  his: 'Diagnóstico: aula inaugural | 0,0\n1ª prova | 10,0 pontos\n2ª prova | 10,0 pontos\nTrabalho interdisciplinar ou atividade prática | 5,0 pontos\nEducacross, Eureka e Para Casa | 4,0 pontos\nAtitude em sala | 1,0 ponto',
  cie: 'Diagnóstico: aula inaugural | 0,0\n1ª prova (com questão extra de inglês) | 10,0 pontos\n2ª prova (com questão extra de inglês) | 10,0 pontos\n3 atividades práticas (1 de Ciências em inglês) | 1,0 ponto cada\nTrabalho interdisciplinar ou atividade prática | 3,0 pontos\nEducacross, Eureka e Para Casa | 3,0 pontos\nAtitude em sala | 1,0 ponto',
  ing: 'Diagnóstico: aula inaugural | 0,0\nProva de leitura e escrita (Reading and Writing) | 7,0 pontos\nProva de compreensão auditiva (Listening) | 7,0 pontos\n2 atividades práticas | 1,0 ponto cada\nAtividade avaliativa | 4,0 pontos\n3 atividades online (learn.eltngl.com) | 2,0 pontos cada\nWorkbook: produção | 4,0 pontos' };
const PT_E23 = { lp: '1ª prova | 10,0 pontos\n2ª prova | 10,0 pontos\nProva SAEB RBE/SAS | 1,0 ponto\nPrática avaliativa: redação avaliativa | 2,0 pontos\nProva de redação com gênero definido (mesmo gênero da redação avaliativa) | 5,0 pontos\nDemais atividades: trabalho interdisciplinar, de campo, práticas ou testes | 2,0 pontos\nEducacross, Eureka, Árvore (leitura) e Para Casa | 4,0 pontos\nAtitude em sala | 1,0 ponto',
  mat: '1ª prova (com questão extra de lógica) | 10,0 pontos\n2ª prova (com questão extra de lógica) | 10,0 pontos\nProva SAEB RBE/SAS | 1,0 ponto\nProva de fatos e operações | 5,0 pontos\nTrabalho interdisciplinar ou teste | 4,0 pontos\nEducacross, Eureka e Para Casa | 4,0 pontos\nAtitude em sala | 1,0 ponto',
  geo: '1ª prova | 10,0 pontos\n2ª prova | 10,0 pontos\nPrática | 4,0 pontos\nTrabalho interdisciplinar ou atividade prática | 6,0 pontos\nEducacross, Eureka e Para Casa | 4,0 pontos\nAtitude em sala | 1,0 ponto',
  his: '1ª prova | 10,0 pontos\n2ª prova | 10,0 pontos\nPrática | 4,0 pontos\nTrabalho interdisciplinar ou teste | 6,0 pontos\nEducacross, Eureka e Para Casa | 4,0 pontos\nAtitude em sala | 1,0 ponto',
  cie: '1ª prova (com questão extra de inglês) | 10,0 pontos\n2ª prova (com questão extra de inglês) | 10,0 pontos\n3 atividades práticas (1 de Ciências em inglês) | 2,0 pontos cada\nTrabalho interdisciplinar ou atividade prática | 4,0 pontos\nEducacross, Eureka e Para Casa | 4,0 pontos\nAtitude em sala | 1,0 ponto',
  ing: 'Prova de leitura e escrita (Reading and Writing) | 9,0 pontos\nProva de compreensão auditiva (Listening) | 9,0 pontos\n2 atividades práticas | 1,0 ponto cada\nAtividade avaliativa | 5,0 pontos\n3 atividades online (learn.eltngl.com) | 2,0 pontos cada\nWorkbook | 4,0 pontos' };
const defPts = (s, n) => s === '1' ? { total: '', media: '', desafio: '', ...Object.fromEntries(PT_COLS.map(c => [c[0], ''])) }
  : n === 1 ? { total: '30,0', media: '18,0', desafio: '21,0', ...PT_E1 } : { total: '35,0', media: '21,0', desafio: '24,5', ...PT_E23 };
/* soma os valores de uma coluna (itens "cada" multiplicam pela quantidade no início) */
const sumCol = t => String(t || '').split('\n').reduce((a, l) => { const [d, v] = l.split('|'); if (!v) return a;
  const n = parseFloat(v.replace(/[^\d,]/g, '').replace(',', '.')) || 0; const q = /cada/i.test(v) ? (parseInt((d.match(/^\s*(\d+)/) || [])[1]) || 1) : 1; return a + n * q; }, 0);
const NO_AV = 'Não acontecerá atividade avaliativa durante esta semana.', EF_AV = 'A avaliação acontecerá durante as aulas.';
const MES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const DOW = ['domingo','2ª feira','3ª feira','4ª feira','5ª feira','6ª feira','sábado'];

/* ---------- datas ---------- */
const pd = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); };
const iso = d => d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
const add = (s, n) => { const d = pd(s); d.setDate(d.getDate()+n); return iso(d); };
const dm = s => s ? s.slice(8,10) + '/' + s.slice(5,7) : '';
const dmy = s => s ? dm(s) + '/' + s.slice(0,4) : '';
const dow = s => s ? DOW[pd(s).getDay()] : '';
const today = iso(new Date());
const monday = s => { const d = pd(s), w = (d.getDay()+6)%7; d.setDate(d.getDate()-w); return iso(d); };
const wlabel = m => { const a = pd(m), b = pd(add(m,4)), p = x => String(x.getDate()).padStart(2,'0');
  return a.getMonth() === b.getMonth() ? `${p(a)} a ${p(b)} de ${MES[b.getMonth()]}` : `${p(a)} de ${MES[a.getMonth()]} a ${p(b)} de ${MES[b.getMonth()]}`; };

/* ---------- estado ---------- */
let db = null, dlP = null, assets = null;
const S = { etapa: 1, serie: '1', week: null, cser: 'all', rot: null, mine: false };
let ET = DEF_ET.map(e => ({...e})), ATR = JSON.parse(JSON.stringify(DEF_ATR));
const PROVAS = new Map(), SEM = new Map(), ROT = new Map(), INF = new Map(), DIAG = new Map(), DFILES = new Map();
const store = { get(k){ try { return localStorage.getItem(k); } catch(e) { return null; } }, set(k,v){ try { localStorage.setItem(k,v); } catch(e) {} } };
let ME = '', PREVIEW = false, READONLY = false;
/* ---------- segurança ---------- */
const ANA = 'prof.anaflavia@redebatista.edu.br', DOM = /^[^@\s]+@[^@\s]+\.[^@\s]+$/; /* qualquer e-mail válido: sem restrição de domínio */
let LOGIN = '', USER = null, UID = null, EMAIL = '', ADMIN = false, OWNER = false, ACESSO, PEDIDO, NOMEMEU = '';
const ACESSOS = new Map(), PEDIDOS = new Map(), COORD = new Map(), SENHAS = new Map();
const adm = () => ADMIN && ME === 'coord';
const isCoord = () => ME === 'coord';
const meName = () => quem() === ANA ? 'Ana Flávia Silva' : ME === 'coord' ? (NOMEMEU || 'Coordenação') : (TN[ME] || NOMEMEU || 'Sem identificação');
const et = (n = S.etapa) => ET.find(e => e.n === n) || DEF_ET[n-1];
const emFerias = d => d >= FERIAS[0] && d <= FERIAS[1];
const weeks = () => { const e = et(), out = []; for (let m = monday(e.ini); m <= e.fim; m = add(m,7)) { if ([0,1,2,3,4].every(i => emFerias(add(m,i)))) continue; out.push(m); } return out; };
const avisos = m => { const o = []; for (let i = 0; i < 5; i++) { const d = add(m,i); if (NOAULA[d]) o.push(`${dm(d)}: ${NOAULA[d]}`); else if (emFerias(d)) o.push(`${dm(d)}: Férias`); if (EVENTOS[d]) o.push(`${dm(d)}: ${EVENTOS[d]}`); } return o; };
const atr = s => ATR['s'+s] || {};
const compsOf = s => compList(s).filter(([k]) => atr(s)[k]).map(c => c[0]);
const profs = (s,c) => (atr(s)[c] || []).map(id => TN[id] || id);
const mineComp = (s,c) => (atr(s)[c] || []).includes(ME);
const provasOf = (s, etp = S.etapa) => PROVS.includes(s) ? [...PROVAS.values()].filter(p => p.etapa === etp && (p.series || []).includes(s)).sort((a,b) => (a.data||'').localeCompare(b.data||'')) : [];
const diagOf = (n = S.etapa) => DIAG.get('e' + n) || {};
const semId = (m,s,c) => `${m}_${s}_${c}`;
const autoAv = (s,c,m) => { const fim = add(m,4);
  if (s === '1') { const d = diagOf().data; if (d && d >= m && d <= fim && ['lp','mat'].includes(c)) return `Avaliação diagnóstica (${dm(d)}).`; }
  const ps = provasOf(s).filter(p => p.comp === c && p.data >= m && p.data <= fim);
  if (ps.length) return ps.map(p => `${p.nome} (${dm(p.data)}).`).join(' ');
  return c === 'ef' ? EF_AV : NO_AV; };
const filled = (m,s,c) => { const d = SEM.get(semId(m,s,c)); return !!(d && d.desc && d.desc.trim()); };
const infId = (s,c) => `e${S.etapa}_s${s}_${c}`;

/* ---------- utilidades ---------- */
let tT; const toast = t => { const e = $('#toast'); e.textContent = t; e.style.display = 'block'; clearTimeout(tT); tT = setTimeout(() => e.style.display = 'none', 4000); };
const banner = t => { const b = $('#banner'); b.textContent = t || ''; b.style.display = t ? 'block' : 'none'; };
const lines = t => String(t || '').split('\n').map(x => x.replace(/^\s*[•\-✓✔·*]\s*/, '').trim()).filter(Boolean);
const hm = t => { const d = new Date(t); return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'}) + ' às ' + d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}); };
const savedTxt = d => d && d.em ? 'Salvo por ' + (d.por || '—') + ' em ' + hm(d.em) : '';
const queue = new Map(), timers = new Map();
function save(path, data, delay = 700) {
  if (READONLY) { toast('Seu acesso é somente leitura.'); return; }
  clearTimeout(timers.get(path));
  timers.set(path, setTimeout(() => {
    const prev = queue.get(path) || Promise.resolve();
    queue.set(path, prev.then(async () => {
      if (!db) { toast('Sem conexão com a base: abra pelo link do claude.ai para salvar.'); return; }
      try { await db.doc(path).set(data); }
      catch (e) { toast(e && e.code === 'invalid_argument' ? 'Seu acesso é só de leitura: peça à coordenação acesso de Contribuidor.' : 'Não foi possível salvar agora. Tente de novo.'); }
    }));
  }, delay));
}
const serChips = (el, cur, list, all) => { let h = all ? `<button class="chip ${cur==='all'?'on':''}" data-s="all">Todas</button>` : '';
  list.forEach((s, i) => { if (i && isEI(list[i-1]) && !isEI(s)) h += '<i></i>'; h += `<button class="chip ${isEI(s)?'ei':''} ${cur===s?'on':''}" data-s="${s}">${LAB[s]}</button>`; });
  $(el).innerHTML = h; };
const fixSerie = list => { if (!list.includes(S.serie)) S.serie = list[0]; };

/* ---------- cabeçalho ---------- */
$('#logo').src = (window.CBB_LOGOS || {}).w || '';
$('#me').innerHTML = '<option value="">Escolha seu nome…</option><option value="coord">Coordenação</option>' +
  TEAM.slice().sort((a,b) => a.n.localeCompare(b.n)).map(t => `<option value="${t.id}">${esc(t.n)}</option>`).join('');
$('#me').value = ME;
/* acesso: professora vê só as turmas e componentes que leciona; Coordenação vê tudo */
const minhasTurmas = () => isCoord() ? SER : SER.filter(s => Object.values(atr(s)).some(a => (a || []).includes(ME)));
const pode = s => isCoord() || minhasTurmas().includes(s);
const vis = list => list.filter(pode);
const meus = (s, cs) => isCoord() ? cs : cs.filter(c => mineComp(s,c));
const setMine = v => { S.mine = v; $$('.mineT').forEach(x => x.checked = v); };
$('#me').onchange = e => { if (!ADMIN) return; ME = e.target.value; setMine(!!ME && !isCoord()); S.rot = null; S.cser = isCoord() ? 'all' : (vis(EFS)[0] || 'all'); route(); };
setMine(!!ME && !isCoord());
$$('.mineT').forEach(x => x.onchange = () => { setMine(x.checked); refresh(); });
const startEt = ET.find(e => today >= e.ini && today <= e.fim);
S.etapa = startEt ? startEt.n : 1; $('#etapa').value = S.etapa;
$('#etapa').onchange = e => { S.etapa = +e.target.value; S.week = null; S.rot = null; subSem(); refresh(); };
function weekFix() {
  const w = weeks(), cur = monday(today);
  if (!S.week || !w.includes(S.week)) S.week = w.includes(cur) ? cur : w[0];
  ['#wkP','#wkS'].forEach(id => { const sel = $(id); sel.innerHTML = w.map((m,i) => `<option value="${m}">Semana ${i+1} · ${wlabel(m)}</option>`).join(''); sel.value = S.week; });
}
$$('.wk').forEach(box => {
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const w = weeks(), i = w.indexOf(S.week) + +b.dataset.w; if (i >= 0 && i < w.length) { S.week = w[i]; refresh(); } });
  box.querySelector('select').onchange = e => { S.week = e.target.value; refresh(); };
});

/* ---------- PAINEL ---------- */
function painel() {
  const e = et(), w = S.week;
  $('#hi').textContent = ME ? (isCoord() ? 'Olá, Coordenação!' : `Olá, ${meName()}!`) : 'Bem-vinda!';
  $('#hiTxt').textContent = `${e.n}ª etapa de ${ANO}: de ${dmy(e.ini)} a ${dmy(e.fim)}. Semana em foco: ${wlabel(w)}.` + (ME ? '' : ' Escolha seu nome no topo para ver os seus componentes em destaque.');
  let tot = 0, ok = 0;
  $('#mx').innerHTML = vis(SER).map(s => `<div class="r"><b><a href="#semanal" data-go="${s}" style="color:inherit">${LAB[s]}</a></b><div class="dots">` + meus(s, compsOf(s)).map(c => {
    tot++; const f = filled(w,s,c); if (f) ok++;
    return `<span class="dot ${f?'f':''}" title="${esc(cname(s,c))}: ${f?'preenchido':'pendente'}">${esc(SHORT[c])}</span>`; }).join('') + '</div></div>').join('');
  $('#k1').textContent = `${ok} de ${tot}`; $('#k1t').textContent = tot ? `${Math.round(ok*100/tot)}% · ${wlabel(w)}` : '';
  let rt = 0, rk = 0; vis(PROVS).forEach(s => provasOf(s).filter(p => p.roteiro && (isCoord() || mineComp(s,p.comp))).forEach(p => { rt++; const r = ROT.get(p.id+'_'+s); if (r && lines(r.conteudo).length) rk++; }));
  $('#k2').textContent = `${rk} de ${rt}`;
  let it = 0, ik = 0; vis(SER).forEach(s => meus(s, (isEI(s) ? INF_EI : INF_EF).filter(c => atr(s)[c])).forEach(c => { it++; const d = INF.get(infId(s,c)); if (d && ((d.texto || '') + (d.conteudos || '') + (d.objetivos || '')).trim()) ik++; }));
  $('#k3').textContent = `${ik} de ${it}`;
  const from = today > e.ini ? today : e.ini;
  const nx = [...PROVAS.values()].filter(p => p.etapa === S.etapa && p.data >= from && (p.series || []).some(pode)).map(p => ({ data: p.data, nome: p.nome, tag: (p.series||[]).length >= 4 ? '2º–5º' : (p.series||[]).map(s=>s+'º').join(' ') }));
  const dg = diagOf().data; if (dg && dg >= from && pode('1')) nx.push({ data: dg, nome: 'Avaliação diagnóstica', tag: '1º ano' });
  nx.sort((a,b) => a.data.localeCompare(b.data));
  $('#next').innerHTML = nx.length ? nx.slice(0,8).map(p => `<div class="r"><span class="d">${dm(p.data)}<br><small class="mut" style="font-weight:500">${dow(p.data)}</small></span><span>${esc(p.nome)}</span><span class="pill b">${esc(p.tag)}</span></div>`).join('')
    : '<p class="mut">Nenhuma avaliação cadastrada para os próximos dias desta etapa.</p>';
}
$('#mx').addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) S.serie = b.dataset.go; });

/* ---------- PLANEJAMENTO SEMANAL ---------- */
function semanal() {
  fixSerie(vis(SER)); serChips('#serS', S.serie, vis(SER));
  const s = S.serie, m = S.week, ei = isEI(s);
  const cs = compsOf(s), show = S.mine && !isCoord() ? cs.filter(c => mineComp(s,c)) : cs;
  if (!show.length) $('#plist').innerHTML = `<div class="card"><p>${S.mine ? `Você não tem componentes cadastrados em ${LAB[s]}. Desmarque “Só os meus componentes” ou escolha outra turma.` : 'Nenhum componente cadastrado para esta turma. A coordenação define na aba Equipe.'}</p></div>`;
  else $('#plist').innerHTML = show.map(c => { const d = SEM.get(semId(m,s,c)) || {};
    return `<div class="pc ${ei?'ei':''} ${mineComp(s,c)?'mine':''}" data-c="${c}">
      <div class="cn"><b>${esc(cname(s,c))}</b><span>${esc(profs(s,c).join(' · ') || 'Professora a definir')}</span></div>
      <div><label class="f"><span>${ei ? 'Propostas e vivências da semana' : 'Descritivo das aulas'}${projDaSemana(s, m) && !READONLY && (ei ? CAMPOS.includes(c) : c === 'lp') ? ' <button type="button" class="btn g sm" data-ins style="padding:2px 10px;min-height:28px;margin-left:6px">+ projeto da semana</button>' : ''}</span><textarea data-f="desc" placeholder="${ei ? 'Roda de conversa…&#10;Proposta com…' : 'Aula 1: …&#10;Aula 2: …'}">${esc(d.desc || '')}</textarea></label><div class="meta">${esc(savedTxt(d))}</div></div>
      ${ei ? '' : `<div><label class="f">Atividade avaliativa<textarea data-f="aval" placeholder="${esc(autoAv(s,c,m))}">${esc(d.aval || '')}</textarea></label><div class="auto">${d.aval ? '<button class="btn g sm" data-auto>Voltar ao texto automático</button>' : '⟳ Automático, puxado do cronograma'}</div></div>`}
    </div>`; }).join('');
  projBox(s, m);
  const av = avisos(m); $('#semAv').innerHTML = av.length ? '<b>Nesta semana:</b> ' + av.map(esc).join(' · ') : ''; $('#semAv').style.display = av.length ? '' : 'none';
  semCount();
}
/* projetos na semana */
const projDaSemana = (s, m) => { const P = window.CBB_PROJ; if (!P) return null; return isEI(s) ? P.pcSemana(s, m) : P.flSemana(s, m); };
function projBox(s, m) { const pj = projDaSemana(s, m), box = $('#projBox');
  if (!pj) { box.style.display = 'none'; return; }
  const cs = compsOf(s).filter(c => isCoord() || mineComp(s,c)); const def = isEI(s) ? (cs.find(c => CAMPOS.includes(c)) || cs[0]) : (cs.includes('lp') ? 'lp' : cs[0]);
  box.style.display = ''; box.className = 'proj ' + (pj.proj === 'pc' ? 'pcb' : 'flb');
  box.innerHTML = `<div class="projImg" style="background-image:url('${pj.proj === 'pc' ? CBB_PROJ.IMG.pc : CBB_PROJ.IMG.feira}')"></div><div class="projTx">
    <span class="pill b">${pj.proj === 'pc' ? 'Pequenos Cientistas, Grandes Ideias' : 'Feira Literária · Nas Pegadas do Leão'} · semana ${pj.n} de 26</span>
    <h3 style="margin:8px 0">${esc(pj.titulo)}</h3><div class="projLn">${esc(pj.texto.split('\n').slice(1).join('\n'))}</div>
    ${READONLY || !cs.length ? '' : `<div class="bar" style="margin:12px 0 0"><span class="small">Inserir no planejamento de</span><select class="f" id="projComp" style="width:auto">${cs.map(c => `<option value="${c}" ${c===def?'selected':''}>${esc(cname(s,c))}</option>`).join('')}</select><button class="btn y sm" id="projIns">Inserir</button><a class="btn g sm" href="#projetos">Ver o projeto</a></div>`}</div>`;
}
function inserirProjeto(c) { const s = S.serie, m = S.week, pj = projDaSemana(s, m); if (!pj) return;
  const card = $(`.pc[data-c="${CSS.escape(c)}"]`); if (!card) { toast('Esse componente não está na lista desta turma.'); return; }
  const t = card.querySelector('[data-f=desc]'), head = pj.texto.split('\n')[0];
  if (t.value.includes(head)) { toast('O projeto desta semana já está nesse planejamento.'); return; }
  t.value = (t.value.trim() ? t.value.trim() + '\n\n' : '') + pj.texto; semWrite(card); toast('Projeto inserido em ' + cname(s, c) + '. Você pode editar o texto.'); t.focus(); }
$('#projBox').addEventListener('click', e => { if (e.target.id === 'projIns') inserirProjeto($('#projComp').value); });
function semCount() { const s = S.serie, cs = compsOf(s), ok = cs.filter(c => filled(S.week,s,c)).length;
  $('#semCount').textContent = `${ok} de ${cs.length} preenchidos`; $('#semProg').style.width = (cs.length ? ok*100/cs.length : 0) + '%'; }
$('#serS').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { S.serie = b.dataset.s; semanal(); } };
function semWrite(card) {
  const c = card.dataset.c, s = S.serie, m = S.week, id = semId(m,s,c), av = card.querySelector('[data-f=aval]');
  const data = { semana: m, serie: s, comp: c, desc: card.querySelector('[data-f=desc]').value, aval: av ? av.value : '', por: meName(), porId: UID, em: Date.now() };
  SEM.set(id, data); save('semanal/' + id, data); semCount();
}
$('#plist').addEventListener('input', e => { const card = e.target.closest('.pc'); if (card && e.target.matches('textarea')) semWrite(card); });
$('#plist').addEventListener('click', e => { if (e.target.matches('[data-ins]')) { e.preventDefault(); inserirProjeto(e.target.closest('.pc').dataset.c); return; } if (e.target.matches('[data-auto]')) { const card = e.target.closest('.pc'); card.querySelector('[data-f=aval]').value = ''; semWrite(card); e.target.parentNode.textContent = '⟳ Automático, puxado do cronograma'; } });
function patchSem(d) {
  if (!$('#v-semanal').classList.contains('on') || !d || d.semana !== S.week || d.serie !== S.serie) return;
  const card = $(`.pc[data-c="${CSS.escape(String(d.comp))}"]`); if (!card) return;
  ['desc','aval'].forEach(f => { const t = card.querySelector(`[data-f=${f}]`); if (t && document.activeElement !== t && t.value !== (d[f] || '')) t.value = d[f] || ''; });
  const mt = card.querySelector('.meta'); if (mt) mt.textContent = savedTxt(d);
}
const semData = () => { const s = S.serie, m = S.week;
  return { ei: isEI(s), semana: wlabel(m), serie: LAB[s].toUpperCase(), rows: compsOf(s).map(c => { const d = SEM.get(semId(m,s,c)) || {};
    return { comp: cname(s,c), profs: profs(s,c), desc: (d.desc || '').trim(), aval: (d.aval || '').trim() || autoAv(s,c,m) }; }) }; };
let mAct = null;
$('#prevS').onclick = () => { const d = semData(), L = window.CBB_LOGOS || {};
  $('#mT').textContent = (d.ei ? 'Planejamento semanal · ' : 'Roteiro de estudo semanal · ') + LAB[S.serie];
  $('#mB').innerHTML = `<div class="pvb"><img src="${L.w||''}" alt=""><div><h2>${d.ei ? 'PLANEJAMENTO SEMANAL' : 'ROTEIRO DE ESTUDO SEMANAL'}</h2><p>${d.ei ? 'Educação Infantil' : 'Ensino Fundamental · Anos Iniciais'}</p></div></div>
   <div class="pvw"><b>${esc(d.semana)}</b><br><span>${esc(d.serie)}</span></div>
   <table class="pvt"><tr><th>${d.ei ? 'CAMPO DE EXPERIÊNCIA / COMPONENTE' : 'COMPONENTE CURRICULAR'}</th><th>PROFESSOR(A)</th><th>${d.ei ? 'PROPOSTAS E VIVÊNCIAS DA SEMANA' : 'DESCRITIVO DAS AULAS'}</th>${d.ei ? '' : '<th>ATIVIDADE AVALIATIVA</th>'}</tr>
   ${d.rows.map(r => `<tr><td class="c">${esc(r.comp)}</td><td style="text-align:center">${esc(r.profs.join('\n'))}</td><td>${esc(r.desc || '—')}</td>${d.ei ? '' : `<td class="a ${/não acontecerá/i.test(r.aval)?'':'r'}">${esc(r.aval)}</td>`}</tr>`).join('')}</table>`;
  mAct = pdfSem; $('#modal').classList.add('on'); };
$('#mX').onclick = () => $('#modal').classList.remove('on');
$('#modal').onclick = e => { if (e.target.id === 'modal') $('#modal').classList.remove('on'); };
$('#mPdf').onclick = () => mAct && mAct();
function pdfSem() { const d = semData(), empty = d.rows.filter(r => !r.desc).length;
  if (empty) toast(`${empty} componente(s) ainda sem texto: aparecem com “—”.`);
  makePdf(() => CBB_PDF.semanal(jspdf.jsPDF, d), `${d.ei ? 'Planejamento Semanal' : 'Roteiro de Estudo Semanal'} - ${LAB[S.serie]} - ${d.semana}.pdf`); }
$('#pdfS').onclick = pdfSem;

/* ---------- PDF ---------- */
/* baixa um anexo guardado na plataforma (apostilas, diários, passaportes) */
async function baixarArquivo(btn) {
  if (btn.disabled) return; const txt = btn.textContent; btn.disabled = true; btn.textContent = 'Preparando…';
  try {
    const dl = await (dlP || (dlP = (window.claude ? claude.use('downloads') : Promise.resolve(null))));
    if (!dl) { window.open(btn.dataset.baixa, '_blank'); return; }
    const r = await fetch(btn.dataset.baixa); if (!r.ok) throw new Error('http');
    const blob = await r.blob(), base = btn.dataset.nome.replace(/[^\p{L}\p{N} ._-]+/gu, ' ').replace(/\s+/g, ' ').trim(), nome = /\.[a-z0-9]{2,4}$/i.test(base) ? base : base + '.pdf';
    await dl.save({ filename: nome, data: blob }); toast('Arquivo pronto: ' + nome);
  } catch (e) { if (!e || e.code !== 'declined') toast('Não foi possível baixar agora. Tente de novo.'); }
  finally { btn.disabled = false; btn.textContent = txt; }
}
async function makePdf(build, filename) {
  if (!window.jspdf || !window.CBB_PDF) { toast('Gerador de PDF ainda carregando. Tente em alguns segundos.'); return; }
  let doc; try { doc = build(); } catch (e) { console.error(e); toast('Não consegui montar o PDF.'); return; }
  const dl = await (dlP || (dlP = (window.claude ? claude.use('downloads') : Promise.resolve(null))));
  if (!dl) { toast('O download funciona com a página aberta no claude.ai.'); return; }
  try { await dl.save({ filename, data: doc.output('blob') }); toast('PDF pronto: ' + filename); }
  catch (e) { if (e && e.code !== 'declined') toast(e && e.code === 'rate_limited' ? 'Aguarde um instante e tente de novo.' : 'Não foi possível baixar o PDF aqui.'); }
}

/* ---------- CRONOGRAMA ---------- */
let editId = null;
$('#fComp').innerHTML = '<option value="">— nenhum —</option>' + C_EF.map(([k,n]) => `<option value="${k}">${esc(n)}</option>`).join('');
$('#fSer').innerHTML = 'Séries: ' + PROVS.map(s => `<label><input type="checkbox" value="${s}" checked> ${s}º</label>`).join('');
function provas() {
  const e = et(), c = adm();
  $('#provT').textContent = `Cronograma de provas · ${e.n}ª etapa`;
  $('#provP').textContent = `Início da etapa ${dmy(e.ini)} · Fechamento ${dmy(e.fim)} · Educação Infantil não tem provas` + (c ? '' : ' · Só a Coordenação altera este cronograma.');
  $('#eIni').value = e.ini; $('#eFim').value = e.fim;
  const ce = vis(EFS); if (!c && S.cser === 'all') S.cser = ce[0]; if (S.cser !== 'all' && !ce.includes(S.cser)) S.cser = c ? 'all' : ce[0];
  serChips('#serC', S.cser, ce, c);
  $$('.coord').forEach(x => x.style.display = c ? '' : 'none'); if (!c) $('#pform').style.display = 'none';
  $('#pdfC').style.display = S.cser === '1' ? 'none' : '';
  if (S.cser === '1') { const d = diagOf();
    $('#pbody').innerHTML = `<div class="card"><h3>1º ano: avaliação diagnóstica</h3><p>O 1º ano não faz provas. No início de cada etapa acontece a avaliação diagnóstica.</p>
      <p><b>${e.n}ª etapa:</b> ${d.data ? dmy(d.data) + ' · ' + dow(d.data) : 'data a definir'}</p><a class="btn g" href="#roteiros" data-go1>Abrir diagnóstica e arquivos</a></div>`; return; }
  const list = [...PROVAS.values()].filter(p => p.etapa === S.etapa && (S.cser === 'all' || (p.series||[]).includes(S.cser))).sort((a,b) => (a.data||'').localeCompare(b.data||''));
  const cols = 6 + (c ? 1 : 0);
  const head = `<thead><tr><th>Data</th><th>Avaliação</th><th>Componente</th><th>Pontuação</th><th>2ª chamada</th><th>Séries</th>${c?'<th></th>':''}</tr></thead>`;
  const grp = b => { const it = list.filter(p => String(p.bloco) === b); if (!it.length) return '';
    return `<tr class="grp"><td colspan="${cols}">${b}ª PROVA</td></tr>` + it.map(p => `<tr>
      <td><b>${dm(p.data)}</b> <span class="mut small">${dow(p.data)}</span></td><td>${esc(p.nome)} ${p.roteiro?'<span class="pill b">roteiro</span>':''}</td>
      <td>${esc(CN_EF[p.comp] || '—')}</td><td>${p.pontos ? String(p.pontos).replace('.',',') + ' pts' : '—'}</td><td>${p.chamada2 ? dm(p.chamada2) + ' · ' + dow(p.chamada2) : '—'}</td>
      <td>${(p.series||[]).length===4?'2º ao 5º':(p.series||[]).map(s=>s+'º').join(', ')}</td>${c?`<td><button class="btn g sm" data-ed="${esc(p.id)}">Editar</button></td>`:''}</tr>`).join(''); };
  const dg = diagOf().data;
  $('#pbody').innerHTML = (S.cser === 'all' ? `<p class="note">1º ano: avaliação diagnóstica ${dg ? 'em ' + dmy(dg) : '(data a definir)'}, no início da etapa. Ver em Roteiros e diagnósticas.</p>` : '') +
    `<table class="t stack" id="ptab">${list.length ? head + '<tbody>' + grp('1') + grp('2') + '</tbody>'
    : `<tbody><tr><td>Nenhuma prova cadastrada para a ${e.n}ª etapa ainda.${c ? ' Use “+ Nova prova” para montar o cronograma.' : ''}</td></tr></tbody>`}</table>`;
}
$('#serC').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { S.cser = b.dataset.s; provas(); } };
$('#pbody').addEventListener('click', e => { const b = e.target.closest('[data-ed]'); if (b) openForm(PROVAS.get(b.dataset.ed)); if (e.target.closest('[data-go1]')) S.serie = '1'; });
function openForm(p) {
  editId = p ? p.id : null; $('#pform').style.display = 'block'; $('#pformT').textContent = p ? 'Editar prova' : 'Nova prova';
  $('#fData').value = p ? p.data : et().ini; $('#fNome').value = p ? p.nome : ''; $('#fComp').value = p ? (p.comp || '') : '';
  $('#fBloco').value = p ? String(p.bloco) : '1'; $('#fPts').value = p ? p.pontos : 10; $('#fCh').value = p ? (p.chamada2 || '') : '';
  $$('#fSer input').forEach(i => i.checked = p ? (p.series||[]).includes(i.value) : true); $('#fRot').checked = p ? !!p.roteiro : true;
  $('#fDel').style.display = p ? '' : 'none'; $('#fDel').textContent = 'Excluir'; $('#fDel').dataset.k = '';
  $('#pform').scrollIntoView({ behavior: 'smooth', block: 'center' });
}
$('#addP').onclick = () => openForm(null);
$('#fCancel').onclick = () => { $('#pform').style.display = 'none'; };
$('#fSave').onclick = () => {
  const p = { etapa: S.etapa, data: $('#fData').value, nome: $('#fNome').value.trim(), comp: $('#fComp').value, bloco: +$('#fBloco').value,
    pontos: +$('#fPts').value || 0, chamada2: $('#fCh').value, series: $$('#fSer input').filter(i => i.checked).map(i => i.value), roteiro: $('#fRot').checked };
  if (!p.data || !p.nome) { toast('Preencha a data e o nome da avaliação.'); return; }
  const id = editId || ('e' + S.etapa + '-' + Date.now().toString(36));
  p.id = id; PROVAS.set(id, p); save('provas/' + id, p, 0); $('#pform').style.display = 'none'; refresh(); toast('Prova salva no cronograma.');
};
$('#fDel').onclick = async e => { const b = e.target;
  if (b.dataset.k !== '1') { b.dataset.k = '1'; b.textContent = 'Clique de novo para excluir'; return; }
  if (!editId || !db) return; const id = editId;
  try { await db.doc('provas/' + id).delete(); PROVAS.delete(id); $('#pform').style.display = 'none'; refresh(); toast('Prova excluída.'); } catch (er) { toast('Não foi possível excluir.'); } };
$('#eSave').onclick = () => { const ini = $('#eIni').value, fim = $('#eFim').value; if (!ini || !fim || fim < ini) { toast('Confira as datas da etapa.'); return; }
  ET = ET.map(e => e.n === S.etapa ? { n: e.n, ini, fim } : e); save('config/geral', { etapas: ET }, 0); S.week = null; subSem(); refresh(); toast('Datas da etapa salvas.'); };
const ptsTxt = v => v ? Number(v).toFixed(1).replace('.',',') + ' pontos' : '—';
const cronoData = s => { const e = et(), ps = provasOf(s);
  const it = b => ps.filter(p => String(p.bloco) === b).map(p => ({ data: `${dm(p.data)} – ${dow(p.data)}`, nome: p.nome, pontos: ptsTxt(p.pontos), extra: b === '2' && p.chamada2 ? `${dm(p.chamada2)} – ${dow(p.chamada2)}` : '' }));
  return { sub: `${e.n}ª ETAPA · ${ANO}`, titulo: `${s}º ANO – ANOS INICIAIS`, periodo: `Início da etapa ${dmy(e.ini)} – Fechamento da etapa ${dmy(e.fim)}`,
    blocos: [{ nome: '1ª PROVA', col4: 'PESO 2', itens: it('1') }, { nome: '2ª PROVA', col4: '2ª CHAMADA', itens: it('2') }].filter(b => b.itens.length), nota: NOTA }; };
$('#pdfC').onclick = () => { const ss = S.cser === 'all' ? vis(PROVS) : [S.cser];
  makePdf(() => CBB_PDF.cronograma(jspdf.jsPDF, ss.map(cronoData)), `Cronograma de Provas - ${S.etapa}a etapa ${ANO}${S.cser==='all'?'':' - '+S.cser+'º ano'}.pdf`); };

/* ---------- ROTEIROS E DIAGNÓSTICAS ---------- */
function roteiros() {
  fixSerie(vis(EFS)); serChips('#serR', S.serie, vis(EFS));
  $('#rBtns').style.display = S.serie === '1' ? 'none' : '';
  if (S.serie === '1') { diagView(); return; }
  const s = S.serie, list = provasOf(s).filter(p => p.roteiro && (isCoord() || mineComp(s,p.comp)));
  if (S.rot && !list.find(p => p.id === S.rot)) S.rot = null;
  $('#rwrap').innerHTML = `<div class="rgrid"><div class="rl" id="rlist">${list.length ? list.map(p => { const r = ROT.get(p.id + '_' + s), ok = r && lines(r.conteudo).length;
    return `<button class="ri ${S.rot===p.id?'on':''}" data-r="${esc(p.id)}"><span class="dd">${dm(p.data)}<small>${dow(p.data)}</small></span>
      <span><b>${esc(p.nome)}</b><br><span class="small mut">${esc(profs(s,p.comp).join(' · ') || '—')}</span></span><span class="pill ${ok?'ok':'no'}">${ok?'Pronto':'Pendente'}</span></button>`; }).join('')
    : `<div class="card"><p>Nenhuma prova com roteiro na ${S.etapa}ª etapa para o ${s}º ano. A coordenação marca “Tem roteiro de estudos” no cronograma.</p></div>`}</div><div class="card" id="redit"></div></div>`;
  redit();
}
const rotKey = () => S.rot + '_' + S.serie;
const rotDefaults = (p, s) => ({ turma: 'A/B', ensino: 'EFAI', prof: profs(s,p.comp).join(' / '), conteudo: '', onde: '', como: COMO.join('\n'), questoes: '' });
function redit() {
  const p = S.rot && PROVAS.get(S.rot), s = S.serie;
  if (!p) { $('#redit').innerHTML = '<p class="mut">Escolha uma prova na lista para preencher o roteiro de estudos. Data, série, etapa e professoras já vêm do cronograma.</p>'; return; }
  const r = Object.assign(rotDefaults(p,s), ROT.get(rotKey()) || {});
  const f = (k, lab, ph, rows) => `<label class="f">${lab}<textarea data-k="${k}" rows="${rows||4}" placeholder="${esc(ph)}">${esc(r[k] || '')}</textarea></label>`;
  $('#redit').innerHTML = `<div class="bar" style="margin:0"><div><h3>${esc(p.nome)}</h3><span class="small mut">Data da prova: ${dmy(p.data)} · ${dow(p.data)}</span></div><span class="sp"></span><button class="btn g" id="rPrev">Pré-visualizar</button><button class="btn y" id="rPdf">Baixar PDF</button></div>
    <div class="rh"><div><small>ETAPA</small>${S.etapa}ª</div><div><small>SÉRIE</small>${s}º</div><div><small>TURMA</small><input type="text" data-k="turma" value="${esc(r.turma)}" style="padding:4px 8px;border-radius:10px"></div><div><small>ENSINO</small>${esc(r.ensino)}</div><div style="grid-column:span 2"><small>PROFESSOR(A)</small><input type="text" data-k="prof" value="${esc(r.prof)}" style="padding:4px 8px;border-radius:10px"></div></div>
    <p class="small mut" style="margin:0 0 12px">Um item por linha: cada linha vira um tópico no PDF.</p>
    <div class="rf">${f('conteudo','Conteúdo','As cidades e suas diferentes formas de surgimento.\nCidades planejadas e cidades espontâneas.',5)}
    ${f('onde','Onde estudar','Material didático SAS — Geografia.\nLivro 1 — Unidade 1.\nCapítulo 1 — Páginas 10 a 25.',4)}
    ${f('como','Como estudar','',5)}
    ${f('questoes','Questões norteadoras (descritores)','Compreende…\nIdentifica…\nReconhece…',5)}</div>
    <div class="small mut" id="rMeta" style="margin-top:10px">${esc(savedTxt(ROT.get(rotKey())) || 'Ainda não salvo')}</div>`;
}
$('#serR').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { S.serie = b.dataset.s; S.rot = null; roteiros(); } };
$('#rwrap').addEventListener('click', e => {
  const b = e.target.closest('[data-r]'); if (b) { S.rot = b.dataset.r; roteiros(); if (innerWidth < 900) $('#redit').scrollIntoView({ behavior: 'smooth' }); return; }
  if (e.target.id === 'rPdf') pdfRot([S.rot]); if (e.target.id === 'rPrev') prevRot();
  const del = e.target.closest('[data-delf]'); if (del) delFile(del);
  if (e.target.id === 'upBtn') upload();
  const bx = e.target.closest('[data-baixa]'); if (bx) baixarArquivo(bx);
});
$('#rwrap').addEventListener('input', e => {
  if (e.target.closest('#dgForm')) { const d = { data: $('#dgData').value, obs: $('#dgObs').value, por: meName(), porId: UID, em: Date.now() }; DIAG.set('e' + S.etapa, d); save('diag/e' + S.etapa, d); return; }
  const k = e.target.dataset.k; if (!k || !S.rot || !e.target.closest('#redit')) return;
  const p = PROVAS.get(S.rot), id = rotKey(), cur = Object.assign(rotDefaults(p, S.serie), ROT.get(id) || {});
  $$('#redit [data-k]').forEach(x => cur[x.dataset.k] = x.value);
  Object.assign(cur, { prova: S.rot, serie: S.serie, etapa: S.etapa, por: meName(), porId: UID, em: Date.now() });
  ROT.set(id, cur); save('roteiros/' + id, cur); $('#rMeta').textContent = 'Salvando…';
  const st = $(`.ri[data-r="${CSS.escape(S.rot)}"] .pill`); if (st) { const ok = lines(cur.conteudo).length; st.className = 'pill ' + (ok?'ok':'no'); st.textContent = ok ? 'Pronto' : 'Pendente'; } });
function rotData(pid, s) { const p = PROVAS.get(pid), r = Object.assign(rotDefaults(p,s), ROT.get(pid + '_' + s) || {});
  const comp = (CN_EF[p.comp] || '').replace(' (Programa Bilíngue)','').toUpperCase();
  const tit = p.comp && /^[12]ª prova de/i.test(p.nome) ? `${comp} · ${p.bloco}ª PROVA · ${S.etapa}ª ETAPA` : `${p.nome.toUpperCase()} · ${S.etapa}ª ETAPA`;
  return { titulo: tit, etapa: S.etapa + 'ª', serie: s + 'º', turma: r.turma, ensino: r.ensino, prof: r.prof, data: dmy(p.data),
    conteudo: lines(r.conteudo), onde: lines(r.onde), como: lines(r.como), questoes: lines(r.questoes) }; }
function pdfRot(ids) { const s = S.serie, ds = ids.map(id => rotData(id, s));
  const empty = ds.filter(d => !d.conteudo.length).length; if (empty) toast(`${empty} roteiro(s) ainda sem conteúdo.`);
  const name = ids.length === 1 ? `Roteiro de Estudos - ${PROVAS.get(ids[0]).nome} - ${s}º ano.pdf` : `Roteiros de Estudos - ${S.etapa}a etapa - ${s}º ano.pdf`;
  makePdf(() => CBB_PDF.roteiros(jspdf.jsPDF, ds), name); }
function prevRot() { const d = rotData(S.rot, S.serie), L = window.CBB_LOGOS || {};
  const sec = (t, a) => a.length ? `<tr><td class="c" style="background:#0066b3;color:#fff;width:150px">${t}</td><td>${a.map(x => '•  ' + esc(x)).join('\n')}</td></tr>` : '';
  $('#mT').textContent = 'Roteiro de estudos · ' + d.titulo;
  $('#mB').innerHTML = `<div class="pvb"><img src="${L.w||''}" alt=""><div><h2>ROTEIRO DE ESTUDOS</h2><p>${esc(d.titulo)}</p></div></div>
    <div class="pvw"><b>Etapa ${d.etapa} · Série ${d.serie} · Turma ${esc(d.turma)} · ${esc(d.ensino)}</b><br><span class="small" style="font-weight:500">${esc(d.prof)}</span><br><span>DATA DA PROVA: ${d.data}</span></div>
    <table class="pvt" style="max-width:760px;margin:0 auto">${sec('CONTEÚDO', d.conteudo)}${sec('ONDE ESTUDAR', d.onde)}${sec('COMO ESTUDAR', d.como)}${sec('QUESTÕES NORTEADORAS', d.questoes)}</table>
    <p style="text-align:center;font-weight:700;color:#0066b3;margin-top:16px">BONS ESTUDOS!</p>`;
  mAct = () => pdfRot([S.rot]); $('#modal').classList.add('on'); }
['1','2'].forEach(b => $('#pdfR' + b).onclick = () => { const ids = provasOf(S.serie).filter(p => p.roteiro && String(p.bloco) === b && (isCoord() || mineComp(S.serie,p.comp))).map(p => p.id);
  if (!ids.length) { toast('Não há provas com roteiro nesse bloco.'); return; } pdfRot(ids); });

/* diagnóstica do 1º ano */
const DG_COMPS = [['lp','Língua Portuguesa'],['mat','Matemática'],['geral','Geral / outro']];
function diagView() {
  const e = et(), d = diagOf(), fs = [...DFILES.values()].filter(f => f.etapa === S.etapa).sort((a,b) => (a.em||0) - (b.em||0));
  $('#rwrap').innerHTML = `<div class="rgrid"><div class="card" id="dgForm">
      <h3>Avaliação diagnóstica · ${e.n}ª etapa · 1º ano</h3>
      <p class="small mut">O 1º ano não faz provas. A diagnóstica acontece no início de cada etapa (1ª, 2ª e 3ª).</p>
      <div class="ed" style="margin:12px 0"><label class="f">Data de aplicação<input type="date" id="dgData" value="${esc(d.data || '')}"></label></div>
      <label class="f">Observações para a equipe<textarea id="dgObs" rows="4" placeholder="Ex.: aplicação em duas partes, leitura e escrita / matemática.">${esc(d.obs || '')}</textarea></label>
      <div class="small mut" style="margin-top:8px">${esc(savedTxt(d))}</div>
    </div>
    <div class="card"><h3>Arquivos da diagnóstica</h3>
      <div class="drop" id="drop" style="margin-top:12px">${assets ? `<div class="ed" style="margin:0"><label class="f">Componente<select class="f" id="upComp">${DG_COMPS.map(([k,n]) => `<option value="${k}">${n}</option>`).join('')}</select></label>
        <label class="f">Arquivo (PDF ou imagem)<input type="file" id="upFile" accept="application/pdf,image/png,image/jpeg,image/webp"></label></div>
        <div class="bar" style="margin:0"><button class="btn" id="upBtn">Enviar diagnóstica</button><span class="small mut">Arquivo do Word: salve como PDF antes de enviar.</span></div>`
        : '<p class="small mut" style="margin:0">O envio de arquivos aparece para quem abre a página pelo claude.ai com acesso de Contribuidor ou Editor.</p>'}</div>
      <div class="files">${fs.length ? fs.map(f => `<div class="fi"><span class="ic">${/pdf/.test(f.tipo) ? 'PDF' : 'IMG'}</span>
        <span><b>${esc(f.nome)}</b><br><span class="small mut">${esc((DG_COMPS.find(c => c[0] === f.comp) || [,''])[1])} · enviado por ${esc(f.por || '—')} em ${hm(f.em)}</span></span>
        <span><button class="btn g sm" data-baixa="/_blob/${encodeURIComponent(f.asset)}" data-nome="${esc(f.nome)}">⬇ Baixar</button> ${adm() || f.porId === UID ? `<button class="btn g sm" data-delf="${esc(f.id)}" style="color:var(--warn)">Excluir</button>` : ''}</span></div>`).join('')
        : '<p class="mut">Nenhum arquivo enviado nesta etapa ainda.</p>'}</div>
    </div></div>`;
}
async function upload() {
  const inp = $('#upFile'), f = inp && inp.files[0];
  if (!f) { toast('Escolha o arquivo da diagnóstica.'); return; }
  if (!assets || !db) { toast('Envio indisponível neste acesso.'); return; }
  const type = f.type || (/\.pdf$/i.test(f.name) ? 'application/pdf' : '');
  const btn = $('#upBtn'); btn.disabled = true; btn.textContent = 'Enviando…';
  try {
    const r = await assets.upload(f, type ? { type } : undefined);
    const ref = db.collection('diagfiles').doc();
    const doc = { etapa: S.etapa, nome: f.name, tipo: r.contentType, tam: r.sizeBytes, asset: r.id, comp: $('#upComp').value, por: meName(), porId: UID, em: Date.now() };
    await ref.set(doc); DFILES.set(ref.id, { ...doc, id: ref.id }); toast('Diagnóstica enviada.'); diagView();
  } catch (e) {
    btn.disabled = false; btn.textContent = 'Enviar diagnóstica';
    toast(e && e.code === 'unsupported_type' ? (e.message || 'Tipo de arquivo não aceito: envie PDF ou imagem.') : e && e.code === 'too_large' ? 'Arquivo maior que 32 MB.' : 'Não foi possível enviar agora.');
  }
}
async function delFile(b) {
  if (b.dataset.k !== '1') { b.dataset.k = '1'; b.textContent = 'Confirmar exclusão'; return; }
  const f = DFILES.get(b.dataset.delf); if (!f || !db) return;
  try { if (assets) await assets.delete(f.asset); }
  catch (e) { if (e && e.code === 'not_uploader') { toast('Só quem enviou o arquivo pode excluí-lo.'); return; } }
  try { await db.doc('diagfiles/' + f.id).delete(); DFILES.delete(f.id); diagView(); toast('Arquivo excluído.'); } catch (e) { toast('Não foi possível excluir.'); }
}

/* ---------- BATISTA INFORMA ---------- */
const infMsg = () => Object.assign({ titulo: '', texto: '', autor: '', contatosEF: CONTATOS, contatosEI: CONTATOS_EI }, COORD.get('msg_e' + S.etapa) || {});
const infPts = s => Object.assign(defPts(s, S.etapa), COORD.get(`pts_e${S.etapa}_s${s}`) || {});
const projKey = s => `proj_e${S.etapa}_${isEI(s) ? 'ei' : 's' + s}`;
const infProj = s => Object.assign({ titulo: '', texto: '', compra: isEI(s) || !window.CBB_PROJ ? '' : CBB_PROJ.compra(s, S.etapa) }, (window.CBB_PROJ && CBB_PROJ.informa(s, S.etapa, isEI(s))) || {}, COORD.get(projKey(s)) || {});
const infComps = s => (isEI(s) ? INF_EI : INF_EF).filter(c => atr(s)[c]);
function informa() {
  fixSerie(vis(SER)); serChips('#serI', S.serie, vis(SER));
  const s = S.serie, ei = isEI(s), e = et(), c = adm(), m = infMsg(), dis = c ? '' : 'disabled';
  $('#infT').textContent = `Batista Informa · ${LAB[s]} · ${e.n}ª etapa`;
  $('#infP').textContent = (ei ? 'Mensagem, contatos, conteúdos e objetivos de cada componente e campo de experiência.' : s === '1' ? 'Mensagem, distribuição de pontos, diagnóstica e objetos do conhecimento.' : 'Mensagem, distribuição de pontos, cronograma de provas e objetos do conhecimento.') + (c ? '' : ' A mensagem e a distribuição de pontos são preenchidas pela Coordenação.');
  const cs = infComps(s), show = S.mine && !c ? cs.filter(k => mineComp(s,k)) : cs;
  let h = `<div class="card"><div class="bar" style="margin-bottom:10px"><h3>Mensagem da etapa</h3><span class="sp"></span><span class="small mut">Vale para todas as turmas da ${e.n}ª etapa</span></div>
    <div class="rf" id="imsg"><label class="f">Título<input type="text" data-m="titulo" value="${esc(m.titulo)}" placeholder="Ex.: Terminaremos firmes a nossa corrida" ${dis}></label>
    <label class="f">Texto<textarea data-m="texto" rows="7" placeholder="Mensagem da capelania / direção para as famílias." ${dis}>${esc(m.texto)}</textarea></label>
    <label class="f">Assinatura<input type="text" data-m="autor" value="${esc(m.autor)}" placeholder="Pr. Márcio Juk – Capelão do Colégio Batista Brasil" ${dis}></label>
    <label class="f">Contatos ${ei ? 'da Educação Infantil' : 'do Fundamental'} (um por linha)<textarea data-m="${ei ? 'contatosEI' : 'contatosEF'}" rows="3" ${dis}>${esc(ei ? m.contatosEI : m.contatosEF)}</textarea></label></div></div>`;
  if (!ei) { const p = infPts(s);
    h += `<div class="card"><div class="bar" style="margin-bottom:10px"><h3>Distribuição de pontos</h3><span class="sp"></span><span class="small mut">${s === '1' ? 'Deixe em branco se o 1º ano não tiver pontuação nesta etapa' : 'Um item por linha. Use | para separar o valor'}</span></div>
      <div id="ipts"><div class="ed"><label class="f">Total de pontos<input type="text" data-p="total" value="${esc(p.total)}" ${dis}></label><label class="f">Média (60%)<input type="text" data-p="media" value="${esc(p.media)}" ${dis}></label><label class="f">Média desafio (70%)<input type="text" data-p="desafio" value="${esc(p.desafio)}" ${dis}></label></div>
      <div class="pts">${PT_COLS.map(([k,n]) => `<label class="f"><span>${n} <span class="pill b" data-sum="${k}">${sumCol(p[k]).toFixed(1).replace('.',',')} pts</span></span><textarea data-p="${k}" rows="7" placeholder="1ª prova | 10,0 pontos" ${dis}>${esc(p[k] || '')}</textarea></label>`).join('')}</div>
      <p class="small mut" style="margin:10px 0 0">Valores-padrão da planilha RBE de Distribuição das Avaliações (${S.etapa === 1 ? '1ª etapa: 30 pontos' : '2ª e 3ª etapas: 35 pontos'}). O selo azul soma cada coluna para conferir o total.${S.etapa === 3 ? ' Na 3ª etapa, as atividades dos livros físicos também são avaliadas (vistadas pelos professores).' : ''}</p></div></div>`;
    if (s === '1') { const d = diagOf(); h += `<div class="card"><h3>Avaliação diagnóstica</h3><p>${d.data ? dmy(d.data) + ' · ' + dow(d.data) : 'Data a definir'}: entra no Batista Informa automaticamente. <a href="#roteiros">Alterar</a></p></div>`; }
    else { const n = provasOf(s).length; h += `<div class="card"><h3>Cronograma de provas</h3><p>${n} avaliação(ões) da ${e.n}ª etapa entram automaticamente, puxadas do <a href="#provas">cronograma</a>.</p></div>`; }
  }
  const pj = infProj(s);
  h += `<div class="card"><div class="bar" style="margin-bottom:10px"><h3>Nosso projeto</h3><span class="sp"></span><span class="small mut">Texto pronto a partir do projeto; a Coordenação pode ajustar</span></div>
    <div class="rf" id="iproj"><label class="f">Título<input type="text" data-j="titulo" value="${esc(pj.titulo)}" ${dis}></label><label class="f">Texto para as famílias<textarea data-j="texto" rows="7" ${dis}>${esc(pj.texto)}</textarea></label>
    ${ei ? `<p class="small mut" style="margin:0">A página do projeto no PDF traz a capa da apostila, o subtema da turma (${esc(CBB_PROJ.PC_SUB[s] || '')}), a fase da etapa e quatro quadros: Dia das Perguntas, Família Pesquisadora, Passaporte do Pequeno Viajante e Pegadas de Amor.</p>`
      : `<label class="f">Solicitação de compra (${LAB[s]})<textarea data-j="compra" rows="4" ${dis}>${esc(pj.compra)}</textarea></label>
    <p class="small mut" style="margin:0">A página do projeto no PDF traz a arte Nas Pegadas do Leão, o irmão e a virtude da turma, uma breve biografia de C. S. Lewis e a solicitação de compra.</p>
    ${c ? `<div class="bar" style="margin:0"><span class="small">Imagens opcionais (fotos de vocês, em JPG ou PNG):</span>${[['livro','Foto do livro'],['autor','Foto do autor']].map(([k,t]) => `<label class="btn g sm" style="cursor:pointer">${(COORD.get('projimg') || {})[k] ? '✓ ' : ''}${t}<input type="file" accept="image/jpeg,image/png" data-img="${k}" hidden></label>`).join('')}</div>` : ''}`}</div></div>`;
  h += `<div class="bar" style="margin:6px 0 -4px"><h3>${ei ? 'Conteúdos e objetivos' : 'Objetos do conhecimento'}</h3><span class="sp"></span><span class="small mut">Cada professora preenche o seu componente</span></div>`;
  h += show.length ? show.map(k => { const d = INF.get(infId(s,k)) || {};
    return `<div class="oc ${mineComp(s,k)?'mine':''}" data-c="${k}"><div class="cn"><span class="area">${ei ? (CAMPOS.includes(k) ? 'CAMPO DE EXPERIÊNCIA' : 'COMPONENTE') : AREA[k]}</span><b>${esc(cname(s,k))}</b><span>${esc(profs(s,k).join(' · ') || 'Professora a definir')}</span></div>
      <div>${ei ? `<div class="pts"><label class="f">Conteúdos<textarea data-o="${k}" data-fld="conteudos" rows="6" placeholder="Um por linha.\nEx.: Identidade e construção da autonomia.">${esc(d.conteudos || '')}</textarea></label><label class="f">Objetivos<textarea data-o="${k}" data-fld="objetivos" rows="6" placeholder="Um por linha.\nEx.: Ampliar a comunicação oral e o vocabulário.">${esc(d.objetivos || '')}</textarea></label></div>`
        : `<label class="f">Práticas de linguagem / objetos do conhecimento<textarea data-o="${k}" data-fld="texto" rows="6" placeholder="Capítulo 1 – …\nCapítulo 2 – …">${esc(d.texto || '')}</textarea></label>`}<div class="meta">${esc(savedTxt(d))}</div></div></div>`; }).join('')
    : `<div class="card"><p>${S.mine ? 'Você não tem componentes nesta turma.' : 'Nenhum componente cadastrado para esta turma.'}</p></div>`;
  $('#ibody').innerHTML = h;
}
$('#ibody').addEventListener('change', async e => { const k = e.target.dataset.img, f = e.target.files && e.target.files[0]; if (!k || !f) return;
  if (!assets) { toast('Envio de imagens indisponível neste acesso.'); return; }
  try { const r = await assets.upload(f, { type: f.type === 'image/png' ? 'image/png' : 'image/jpeg' }); const cur = Object.assign({}, COORD.get('projimg') || {}, { [k]: r.id });
    COORD.set('projimg', cur); await db.doc('coord/projimg').set(cur); toast('Imagem salva: vai aparecer no PDF.'); informa(); }
  catch (er) { toast(er && er.message ? er.message : 'Não foi possível enviar a imagem.'); } });
$('#serI').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { S.serie = b.dataset.s; informa(); } };
$('#ibody').addEventListener('input', e => { const t = e.target, s = S.serie;
  if (t.dataset.j) { const j = infProj(s); $$('#iproj [data-j]').forEach(x => j[x.dataset.j] = x.value); j.por = meName(); j.porId = UID; j.em = Date.now(); COORD.set(projKey(s), j); save('coord/' + projKey(s), j); return; }
  if (t.dataset.m) { const m = infMsg(); $$('#imsg [data-m]').forEach(x => m[x.dataset.m] = x.value); m.por = meName(); m.porId = UID; m.em = Date.now(); COORD.set('msg_e' + S.etapa, m); save('coord/msg_e' + S.etapa, m); }
  else if (t.dataset.p) { const p = infPts(s); $$('#ipts [data-p]').forEach(x => p[x.dataset.p] = x.value); PT_COLS.forEach(([k]) => { const b = $(`[data-sum="${k}"]`); if (b) b.textContent = sumCol(p[k]).toFixed(1).replace('.',',') + ' pts'; }); p.por = meName(); p.porId = UID; p.em = Date.now(); const id = `pts_e${S.etapa}_s${s}`; COORD.set(id, p); save('coord/' + id, p); }
  else if (t.dataset.o) { const k = t.dataset.o, id = infId(s,k), d = Object.assign({}, INF.get(id) || {}, { etapa: S.etapa, serie: s, comp: k, por: meName(), porId: UID, em: Date.now() });
    t.closest('.oc').querySelectorAll('[data-fld]').forEach(x => d[x.dataset.fld] = x.value);
    INF.set(id, d); save('informa/' + id, d); const mt = t.closest('.oc').querySelector('.meta'); if (mt) mt.textContent = 'Salvando…'; } });
function projData(s) { const pj = infProj(s), P = window.CBB_PROJ, ei = isEI(s);
  if (!P) return { titulo: pj.titulo, texto: pj.texto };
  if (ei) return { titulo: pj.titulo, texto: pj.texto, destaques: ['Turma: ' + (P.PC_SUB[s] || LAB[s]), 'Nesta etapa: ' + P.PC_FASES[S.etapa], 'Mostra do Conhecimento: culminância em setembro'],
    caixas: P.PC_CARDS.map(([t, x], i) => [t, x, i % 3 === 0 ? [255, 246, 214] : [234, 242, 250]]) };
  const T = P.FL_SERIE[s] || {};
  return { titulo: pj.titulo, texto: pj.texto, destaques: [`Irmão de jornada: ${T.irmao}`, `Lugar de Nárnia: ${T.lugar}`, `Virtude: ${T.virtude} (${T.ef})`, 'Feira Literária: culminância em setembro'],
    caixas: [['Quem foi C. S. Lewis', P.BIO, [234, 242, 250], 'autor'], ['Solicitação de compra · ' + LAB[s], lines(pj.compra).map(x => '• ' + x).join('\n'), [255, 246, 214], 'livro']] };
}
/* carrega imagens (arte do projeto e fotos opcionais) como data URL para o PDF */
async function imgData(url) { try { const r = await fetch(url); if (!r.ok) return null; const b = await r.blob();
  return await new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = () => res(null); fr.readAsDataURL(b); }); } catch (e) { return null; } }
async function prepImgs(d, s) { const P = d.projeto; if (!P || !window.CBB_PROJ) return;
  P.hero = await imgData(isEI(s) ? CBB_PROJ.IMG.pc : CBB_PROJ.IMG.feira); P.heroRatio = isEI(s) ? 1819 / 1287 : 1400 / 788;
  const pi = COORD.get('projimg') || {};
  for (const bx of P.caixas || []) { const k = bx[3]; bx[3] = k && pi[k] ? await imgData('/_blob/' + encodeURIComponent(pi[k])) : null; } }
function infData(s) { const e = et(), ei = isEI(s), m = infMsg(), p = infPts(s);
  const cols = PT_COLS.map(([k,n]) => ({ nome: n, itens: String(p[k] || '').split('\n').map(x => x.trim()).filter(Boolean).map(x => { const [t, v] = x.split('|'); return { t: t.trim(), v: (v || '').trim() }; }) })).filter(c => c.itens.length);
  const d = { ei, serie: LAB[s], seg: ei ? 'Educação Infantil' : 'Fundamental I', etapa: e.n, ano: ANO, inicio: dmy(e.ini), fim: dmy(e.fim),
    msg: { titulo: m.titulo, texto: m.texto, autor: m.autor }, projeto: projData(s), contatos: lines(ei ? m.contatosEI : m.contatosEF),
    pontos: !ei && cols.length ? { total: p.total, media: p.media, desafio: p.desafio, cols } : null,
    crono: PROVS.includes(s) ? cronoData(s) : null, diag: s === '1' ? (diagOf().data ? dmy(diagOf().data) : 'data a definir') : null,
    objetos: { head: ei ? ['ÁREA', 'CAMPO DE EXPERIÊNCIA / COMPONENTE', 'OBJETIVOS E EXPERIÊNCIAS DA ETAPA'] : ['ÁREAS DO CONHECIMENTO', 'COMPONENTE CURRICULAR', 'PRÁTICAS DE LINGUAGEM / OBJETO DO CONHECIMENTO'],
      rows: infComps(s).map(k => { const x = INF.get(infId(s,k)) || {}; return { area: AREA[k], campo: CAMPOS.includes(k), comp: cname(s,k).replace(' (Programa Bilíngue)',''), texto: (x.texto || '').trim(), conteudos: x.conteudos || '', objetivos: x.objetivos || '' }; }) }, contatosFim: ei };
  return d; }
$('#pdfI').onclick = () => { const d = infData(S.serie), empty = d.objetos.rows.filter(r => !(r.texto || r.conteudos.trim() || r.objetivos.trim())).length;
  if (empty) toast(`${empty} componente(s) ainda sem texto: aparecem com “—”.`);
  const btn = $('#pdfI'); btn.disabled = true; btn.textContent = 'Montando o PDF…';
  prepImgs(d, S.serie).finally(() => { btn.disabled = false; btn.textContent = 'Baixar Batista Informa'; makePdf(() => CBB_PDF.informa(jspdf.jsPDF, d), `Batista Informa - ${LAB[S.serie]} - ${S.etapa}a Etapa ${ANO}.pdf`); }); };

/* ---------- PROJETOS ---------- */
function projetos() {
  const P = window.CBB_PROJ; if (!P) return;
  fixSerie(vis(SER)); serChips('#serJ', S.serie, vis(SER));
  const s = S.serie, ei = isEI(s), m = S.week, mats = P.materiais(s, ei, false);
  const atual = P.semDe(monday(today)) || P.semDe(m);
  const lista = P.SEG.map(seg => ei ? P.pcSemana(s, seg) : P.flSemana(s, seg));
  const T = !ei && P.FL_SERIE[s];
  const cal = P.calendario();
  const calHtml = `<div class="card" style="margin-bottom:18px"><div class="bar" style="margin-bottom:8px"><h3>Calendário dos projetos 2027</h3><span class="sp"></span>
      <span class="small"><i class="ld pcd"></i> Pequenos Cientistas <i class="ld fld"></i> Feira Literária</span><button class="btn y sm" id="calPdf">Baixar calendário em PDF</button></div>
    <div class="cal">${cal.map(mo => `<div class="mes"><b class="mh">${mo.nome}</b>${mo.sa ? `<span class="sa">${esc(mo.sa)}</span>` : ''}
      ${mo.semanas.length ? mo.semanas.map(w => `<div class="cw ${w.n === atual ? 'now' : ''}"><span class="cd">S${w.n} · ${dm(w.ini)} a ${w.fim}</span>
        <span class="cl"><i class="ld pcd"></i>${esc(w.pc)}</span><span class="cl"><i class="ld fld"></i>${esc(w.fl)}</span>
        ${w.tags.map(([k, t]) => `<span class="tg t${k}">${esc(t)}</span>`).join('')}</div>`).join('') : '<div class="cw fer">Férias<br><span class="small">24/06 a 23/07 · missão de férias: Diário de Bordo</span></div>'}</div>`).join('')}</div></div>`;
  $('#jbody').innerHTML = calHtml + `<div class="proj ${ei ? 'pcb' : 'flb'}" style="margin-bottom:18px"><div class="projImg" style="background-image:url('${ei ? P.IMG.pc : P.IMG.feira}')"></div>
    <div class="projTx"><span class="pill b">${ei ? 'Educação Infantil · março a setembro' : 'Anos Iniciais · março a setembro'}</span>
    <h2 style="margin:8px 0;font-size:clamp(22px,3vw,30px)">${ei ? 'Pequenos Cientistas, Grandes Ideias · O que move o mundo?' : 'Feira Literária 2027 · Nas Pegadas do Leão'}</h2>
    <p class="small" style="margin:0 0 10px">${ei ? 'Três fases: O que me move? (mar–abr) · O que move as coisas? (mai–jun) · O que move as pessoas? (ago–set). Uma atividade de portfólio por semana, Dia das Perguntas e Família Pesquisadora todo mês. Culminância (Mostra) em setembro.'
      : esc(`${LAB[s]}: ${T.irmao} · ${T.lugar} · virtude: ${T.virtude} (${T.ef}). Leitura de O Leão, a Feiticeira e o Guarda-Roupa, um capítulo por semana, Diário de Bordo, visitas às salas e livro no Superautor. Culminância (Feira) em setembro.`)}</p>
    <div class="bar" style="margin:0">${mats[ei ? 'pc' : 'fl'].map(x => `<button class="btn g sm" data-baixa="${esc(x.u)}" data-nome="${esc(x.t)}">⬇ ${esc(x.t)}</button>`).join('')}</div></div></div>
    <p class="small mut">Toque numa semana para ver o planejamento completo. “Levar para o planejamento” abre a semana na aba Planejamento semanal com o botão de inserir.</p>
    <div class="ig">${lista.map((pj, i) => `<details class="card wkp" ${i + 1 === atual ? 'open' : ''}><summary><span class="dd">S${pj.n}</span><span><b>${esc(pj.titulo)}</b><br><span class="small mut">${dm(P.SEG[i])} · ${esc(ei ? pj.fase : pj.mes)}</span></span>${i + 1 === atual ? '<span class="pill ok">esta semana</span>' : ''}</summary>
      <div class="projLn" style="margin-top:12px">${esc(pj.texto.split('\n').slice(1).join('\n'))}</div>
      <button class="btn y sm" data-leva="${P.SEG[i]}" style="margin-top:10px">Levar para o planejamento</button></details>`).join('')}</div>`;
}
$('#serJ').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { S.serie = b.dataset.s; projetos(); } };
$('#jbody').addEventListener('click', async e => {
  if (e.target.id === 'calPdf') { makePdf(() => CBB_PDF.calendario(jspdf.jsPDF, CBB_PROJ.calendario()), 'Calendário dos Projetos 2027.pdf'); return; }
  const d = e.target.closest('[data-baixa]'); if (d) { baixarArquivo(d); return; }
  const b = e.target.closest('[data-leva]'); if (!b) return; const w = weeks();
  if (!w.includes(b.dataset.leva)) { const n = ET.find(x => b.dataset.leva >= monday(x.ini) && b.dataset.leva <= x.fim); if (n) { S.etapa = n.n; $('#etapa').value = n.n; subSem(); } }
  S.week = b.dataset.leva; location.hash = 'semanal'; });

/* ---------- EQUIPE ---------- */
function equipe() {
  $('#team').innerHTML = '<thead><tr><th>Nome no roteiro</th><th>Nome completo</th><th>RA (chapa)</th><th>Área</th><th>Turmas</th></tr></thead><tbody>' + TEAM.map(t => {
    const ss = SER.filter(s => Object.values(atr(s)).some(a => a.includes(t.id)));
    return `<tr><td><b>${esc(t.n)}</b></td><td>${esc(t.full)}</td><td>${t.id}</td><td>${esc(t.f)}</td><td>${ss.map(s => LAB[s]).join(', ') || '—'}</td></tr>`; }).join('') + '</tbody>';
  const c = adm();
  $('#agHint').textContent = c ? 'Coordenação: adicione ou remova professoras e componentes de cada turma.' : 'Só a Coordenação altera estas atribuições.';
  $('#ag').innerHTML = SER.map(s => `<div class="card"><h3>${LAB[s]}</h3>` + compList(s).map(([k,n]) => { const a = atr(s)[k];
    if (!a && !c) return '';
    return `<div class="ar"><span>${esc(n)}</span><span>${a ? (a.length ? a.map(id => `<span class="tc">${esc(TN[id] || id)}${c ? `<button data-rm="${s}|${k}|${id}" aria-label="Remover">×</button>` : ''}</span>`).join('') : '<span class="mut small">a definir</span>') : '<span class="mut small">não tem na turma</span>'}
      ${c ? `<select data-add="${s}|${k}" aria-label="Adicionar professora"><option value="">+ professora</option>${TEAM.map(t => `<option value="${t.id}">${esc(t.n)}</option>`).join('')}</select>${a ? `<button class="btn g sm" data-off="${s}|${k}">tirar da turma</button>` : ''}` : ''}</span></div>`; }).join('') + '</div>').join('');
}
const atrSave = () => { save('config/atrib', ATR, 0); refresh(); };
$('#ag').addEventListener('click', e => { const t = e.target;
  if (t.dataset.rm) { const [s,k,id] = t.dataset.rm.split('|'); ATR['s'+s][k] = ATR['s'+s][k].filter(x => x !== id); atrSave(); }
  if (t.dataset.off) { const [s,k] = t.dataset.off.split('|'); delete ATR['s'+s][k]; atrSave(); } });
$('#ag').addEventListener('change', e => { const t = e.target; if (!t.dataset.add || !t.value) return; const [s,k] = t.dataset.add.split('|');
  ATR['s'+s] = ATR['s'+s] || {}; const a = ATR['s'+s][k] || []; if (!a.includes(t.value)) a.push(t.value); ATR['s'+s][k] = a; atrSave(); });

/* ---------- navegação ---------- */
const VIEWS = ['painel','semanal','projetos','provas','roteiros','informa','equipe','acessos'];
let view = 'painel';
function route() { const h = location.hash.slice(1); view = VIEWS.includes(h) ? h : 'painel';
  VIEWS.forEach(v => $('#v-' + v).classList.toggle('on', v === view));
  $$('#tabs a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + view)); refresh(); }
const temEF = () => vis(EFS).length > 0;
const tabOk = v => v === 'acessos' ? ADMIN : v === 'equipe' ? isCoord() : isCoord() || v === 'painel' || (!!ME && minhasTurmas().length > 0 && (v === 'semanal' || v === 'informa' || v === 'projetos' || ((v === 'provas' || v === 'roteiros') && temEF())));
function gate() {
  $$('#tabs a').forEach(a => { const v = a.getAttribute('href').slice(1); a.style.display = tabOk(v) ? '' : 'none'; });
  $$('.mineT').forEach(x => x.closest('label').style.display = 'none');
}
function refresh() { weekFix(); gate();
  if (!tabOk(view)) { const el = $('#v-' + view);
    if (view !== 'painel') { const box = el.querySelector('.gatemsg') || el.insertBefore(Object.assign(document.createElement('div'), { className: 'card gatemsg' }), el.firstChild);
      box.innerHTML = !ME ? '<h3>Escolha seu nome no topo</h3><p class="mut">Assim aparecem só as turmas e os componentes que você leciona.</p>'
        : minhasTurmas().length ? '<h3>Esta área não faz parte das suas turmas</h3><p class="mut">Use o Painel ou o Planejamento semanal.</p>' : '<h3>Você ainda não tem turma atribuída</h3><p class="mut">Peça à Coordenação para atribuir suas turmas e componentes na aba Equipe.</p>';
      [...el.children].forEach(ch => { if (ch === box) return; if (ch.style.display !== 'none') { ch.dataset.gh = '1'; ch.style.display = 'none'; } }); }
    return; }
  const el = $('#v-' + view); const g = el.querySelector('.gatemsg'); if (g) { g.remove(); [...el.children].forEach(ch => { if (ch.dataset.gh) { delete ch.dataset.gh; ch.style.display = ''; } }); }
  $$('.coord').forEach(x => x.style.display = adm() ? '' : 'none');
  if (!adm()) $('#pform').style.display = 'none';
  ({ painel, semanal, projetos, provas, roteiros, informa, equipe, acessos })[view]();
  if (READONLY) { $$('#plist textarea, #redit textarea, #redit input, #ibody [data-o], #dgForm input, #dgForm textarea, #upBtn, #upFile').forEach(x => x.disabled = true); } }
addEventListener('hashchange', route);
if (window.CBB_AUTH) $('#trocaSenha').style.display = '';
$('#trocaSenha').onclick = () => lock(`<h2>Trocar senha</h2><p class="mut" style="margin:0 0 16px">Escolha uma senha nova, só sua.</p>
  <form id="tsForm" class="rf"><label class="f">Nova senha<input type="password" id="tsA" autocomplete="new-password" minlength="8" required></label>
  <label class="f">Repita a senha<input type="password" id="tsB" autocomplete="new-password" minlength="8" required></label>
  <p class="small mut" style="margin:0">Mínimo de 8 caracteres, com letras e números.</p>
  <p class="small" id="tsMsg" style="margin:0;color:var(--warn);min-height:18px"></p>
  <button class="btn" type="submit" style="width:100%;justify-content:center">Salvar nova senha</button></form>
  <button class="btn g sm" id="tsVoltar" style="margin-top:14px">Voltar</button>`);
$('#auth').addEventListener('click', e => { if (e.target.id === 'tsVoltar') enter(ME); });
$('#auth').addEventListener('submit', async e => { if (e.target.id !== 'tsForm') return; e.preventDefault();
  const a = $('#tsA').value, b = $('#tsB').value, m = $('#tsMsg');
  if (a.length < 8 || !/[A-Za-z]/.test(a) || !/\d/.test(a)) { m.textContent = 'A senha precisa ter 8 caracteres ou mais, com letras e números.'; return; }
  if (a !== b) { m.textContent = 'As senhas não são iguais.'; return; }
  m.textContent = 'Salvando…'; const r = await CBB_AUTH.trocarSenha(a); if (r.erro) { m.textContent = r.erro; return; }
  toast('Senha trocada.'); enter(ME); });
$('#sair').onclick = () => { if (window.CBB_AUTH) { CBB_AUTH.signOut().finally(() => location.reload()); return; } AUTHED = false; LOGIN = ''; sess.clear(); ME = ''; login(); };
route();

/* ---------- base compartilhada ---------- */
let unSem = null, tm = null;
const busy = () => { const a = document.activeElement; return a && a.matches('textarea,input,select') && a.closest('#plist,#redit,#pform,#etapaEd,#ibody,#rwrap'); };
const softRefresh = () => { if (busy()) { if (view === 'painel') painel(); return; } refresh(); };
const ok = () => { clearTimeout(tm); banner(''); };
const err = () => { clearTimeout(tm); banner('A base compartilhada não respondeu. O que aparece pode estar desatualizado, e alterações podem não ser salvas.'); };
const newer = (loc, d) => !loc || !loc.em || (d.em || 0) >= loc.em;
function subSem() { if (!db) return; if (unSem) unSem();
  const e = et(); unSem = db.collection('semanal').where('semana', '>=', monday(e.ini)).where('semana', '<=', e.fim).onSnapshot(sn => {
    sn.docChanges().forEach(ch => { if (ch.type === 'removed') SEM.delete(ch.doc.id); else { const d = ch.doc.data(); if (newer(SEM.get(ch.doc.id), d)) { SEM.set(ch.doc.id, d); patchSem(d); } } });
    if (!sn.metadata.fromCache) ok(); if (view === 'painel') painel(); else if (view === 'semanal') semCount(); }, err); }
const mapSub = (col, M, after) => db.collection(col).onSnapshot(sn => {
  sn.docChanges().forEach(ch => { if (ch.type === 'removed') M.delete(ch.doc.id); else { const d = ch.doc.data(); if (newer(M.get(ch.doc.id), d)) M.set(ch.doc.id, { ...d, id: ch.doc.id }); } });
  if (!sn.metadata.fromCache) ok(); after(); }, err);
/* ---------- entrada: login corporativo, cadastro e liberação ---------- */
const lock = html => { document.body.classList.add('locked'); const L = window.CBB_LOGOS || {};
  $('#auth').innerHTML = `<div class="lg"><div class="lgL"><img src="${L.w || ''}" alt="Colégio Batista Brasil"><h1>Planejamento Pedagógico</h1>
    <p>Educação Infantil e Anos Iniciais · Unidade Vila Mariana · ${ANO}</p>
    <ul><li>Planejamento semanal e roteiros de estudo</li><li>Cronograma de provas e diagnósticas</li><li>Batista Informa em PDF, no padrão do Colégio</li></ul>
    <span class="yb" aria-hidden="true"></span></div>
    <div class="lgR"><div class="lgC">${PREVIEW ? '<p class="pill b" style="margin:0 0 12px">Pré-visualização da tela de entrada</p>' : ''}${html}
    <p class="small mut" style="margin:18px 0 0">Depois do primeiro acesso, a Coordenação libera as suas turmas. A senha fica guardada criptografada.</p>
    ${window.CBB_AUTH && !PREVIEW && UID ? '<button class="btn g sm" id="msSair" style="margin-top:12px">Sair / trocar de conta</button>' : ''}
    ${PREVIEW ? '<button class="btn g" id="lgVoltar" style="margin-top:14px">Voltar para a plataforma</button>' : ''}</div></div></div>`; };
const lockMsg = (t, txt) => lock(`<h2>${esc(t)}</h2>${txt ? `<p class="mut">${esc(txt)}</p>` : ''}`);
const quem = () => LOGIN || EMAIL;
const nomeConta = () => quem() === ANA ? 'Ana Flávia Silva' : ((ACESSO && TN[ACESSO.ra]) || (PEDIDO && (TN[PEDIDO.teamId] || PEDIDO.nomeInformado)) || NOMEMEU || quem());
const papelTxt = () => quem() === ANA && ADMIN ? 'Coordenadora · gestora' : OWNER ? 'Administrador' : !ACESSO ? '' : ACESSO.papel === 'coordenacao' ? 'Coordenação' : ACESSO.papel === 'leitura' ? 'Professora · somente leitura' : 'Professora';
function ready(me) { if (AUTHED) enter(me); else login(); }

/* ---------- login com e-mail e senha ---------- */
let AUTHED = false, IDOK = false, PENDPED = null;
const SESS = 'cbb-sessao', HORAS = 8;
const sess = { ok() { try { const x = JSON.parse(sessionStorage.getItem(SESS) || 'null'); return !!x && x.uid === UID && x.exp > Date.now(); } catch (e) { return false; } },
  set() { try { sessionStorage.setItem(SESS, JSON.stringify({ uid: UID, login: LOGIN, exp: Date.now() + HORAS * 3600e3 })); } catch (e) {} },
  login() { try { return (JSON.parse(sessionStorage.getItem(SESS) || 'null') || {}).login || ''; } catch (e) { return ''; } },
  clear() { try { sessionStorage.removeItem(SESS); } catch (e) {} } };
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
async function hashSenha(senha, saltB64, iter) {
  const salt = Uint8Array.from(atob(saltB64), c => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(senha), 'PBKDF2', false, ['deriveBits']);
  return b64(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, key, 256));
}
const tent = { get() { try { return JSON.parse(localStorage.getItem('cbb-tent') || '{"n":0,"t":0}'); } catch (e) { return { n: 0, t: 0 }; } }, set(v) { try { localStorage.setItem('cbb-tent', JSON.stringify(v)); } catch (e) {} } };
function login(msg) {
  lock(`<h2>Entrar</h2><p class="mut" style="margin:0 0 16px">Use seu e-mail e sua senha.</p>
    <form id="lgForm" class="rf" autocomplete="on"><label class="f">E-mail<input type="email" id="lgEmail" autocomplete="username" placeholder="seu e-mail" required></label>
    <label class="f">Senha<input type="password" id="lgSenha" autocomplete="current-password" required></label>
    <p class="small" id="lgMsg" style="margin:0;color:var(--warn);min-height:18px">${esc(msg || '')}</p>
    <button class="btn" type="submit" style="width:100%;justify-content:center">Entrar</button></form>
    <div class="bar" style="margin:14px 0 0;justify-content:space-between"><button class="btn g sm" id="lgCriar">Primeiro acesso: criar senha</button><button class="btn g sm" id="lgEsqueci">Esqueci minha senha</button></div>`);
}
function criar(msg) {
  const opts = TEAM.slice().sort((a,b) => a.full.localeCompare(b.full)).map(t => `<option value="${t.id}">${esc(t.full)}</option>`).join('');
  lock(`<h2>Primeiro acesso</h2><p class="mut" style="margin:0 0 16px">Selecione seu nome, confirme seu e-mail e crie sua senha.</p>
    <form id="crForm" class="rf"><label class="f">Quem é você?<select class="f" id="crQuem"><option value="">Selecione seu nome…</option>${ADMIN ? '<option value="coord">Coordenação</option>' : ''}${opts}<option value="novo">Não encontrei meu nome</option></select></label>
    <label class="f" id="crNovoW" style="display:none">Nome completo<input type="text" id="crNovo" maxlength="120"></label>
    <label class="f">E-mail<input type="email" id="crEmail" autocomplete="username" placeholder="seu e-mail" required></label>
    <label class="f">Nova senha<input type="password" id="crSenha" autocomplete="new-password" minlength="8" required></label>
    <label class="f">Repita a senha<input type="password" id="crSenha2" autocomplete="new-password" minlength="8" required></label>
    <p class="small mut" style="margin:0">Mínimo de 8 caracteres, com letras e números.</p>
    <p class="small" id="crMsg" style="margin:0;color:var(--warn);min-height:18px">${esc(msg || '')}</p>
    <button class="btn" type="submit" style="width:100%;justify-content:center">Criar senha e continuar</button></form>
    <button class="btn g sm" id="lgVoltarLogin" style="margin-top:14px">Já tenho senha</button>`);
}
/* verificação: o e-mail digitado precisa ser o da conta verificada no login do claude.ai e do domínio da Rede Batista */
function verificaEmail(typed) {
  typed = String(typed || '').trim().toLowerCase();
  if (!DOM.test(typed)) return 'Digite um e-mail válido.';
  if (!IDOK) return 'Não foi possível identificar sua conta. Abra o link pelo claude.ai.';
  if (!EMAIL) return '';
  if (typed !== EMAIL) return 'Este e-mail não corresponde à conta conectada' + (EMAIL ? ' (' + EMAIL + ')' : '') + '.';
  if (typed === ANA && !ADMIN) return 'Falta o acesso de gestora: a página precisa ser compartilhada com este e-mail como Editor.';
  return '';
}
$('#auth').addEventListener('submit', async e => {
  e.preventDefault(); if (PREVIEW) { toast('Pré-visualização: nada foi enviado.'); return; }
  if (e.target.id === 'lgForm') {
    const t = tent.get(); if (t.n >= 5 && Date.now() - t.t < 5 * 60e3) { $('#lgMsg').textContent = 'Muitas tentativas. Aguarde 5 minutos.'; return; }
    if (window.CBB_AUTH) { const em = $('#lgEmail').value.trim().toLowerCase();
      if (!DOM.test(em)) { $('#lgMsg').textContent = 'Digite um e-mail válido.'; return; }
      $('#lgMsg').textContent = 'Verificando…'; const r = await CBB_AUTH.signIn(em, $('#lgSenha').value);
      if (r.erro) { tent.set({ n: (Date.now() - t.t < 5 * 60e3 ? t.n : 0) + 1, t: Date.now() }); $('#lgMsg').textContent = r.erro; return; }
      tent.set({ n: 0, t: 0 }); return iniciar(); }
    const er = verificaEmail($('#lgEmail').value); if (er) { $('#lgMsg').textContent = er; return; }
    $('#lgMsg').textContent = 'Verificando…';
    try { const sn = await db.doc('senhas/' + UID).get();
      if (!sn.exists) { $('#lgMsg').textContent = 'Você ainda não criou sua senha. Use “Primeiro acesso”.'; return; }
      const d = sn.data(); const h = await hashSenha($('#lgSenha').value, d.salt, d.iter);
      if (h !== d.hash) { tent.set({ n: (Date.now() - t.t < 5 * 60e3 ? t.n : 0) + 1, t: Date.now() }); $('#lgMsg').textContent = 'E-mail ou senha incorretos.'; return; }
      tent.set({ n: 0, t: 0 }); LOGIN = $('#lgEmail').value.trim().toLowerCase(); AUTHED = true; sess.set(); proceed();
    } catch (x) { $('#lgMsg').textContent = 'Não foi possível verificar agora. Tente de novo.'; }
  }
  if (e.target.id === 'crForm') {
    const qsel = $('#crQuem').value, ra = qsel !== 'novo' ? qsel : '', novo = $('#crNovo').value.trim().slice(0, 120);
    if (!ADMIN) {
      if (!qsel) { $('#crMsg').textContent = 'Selecione o seu nome.'; return; }
      if (qsel === 'novo' && !novo) { $('#crMsg').textContent = 'Escreva seu nome completo.'; return; } }
    const er = window.CBB_AUTH ? (DOM.test($('#crEmail').value.trim()) ? '' : 'Digite um e-mail válido.') : verificaEmail($('#crEmail').value); if (er) { $('#crMsg').textContent = er; return; }
    const a = $('#crSenha').value, b = $('#crSenha2').value;
    if (a.length < 8 || !/[A-Za-z]/.test(a) || !/\d/.test(a)) { $('#crMsg').textContent = 'A senha precisa ter 8 caracteres ou mais, com letras e números.'; return; }
    if (a !== b) { $('#crMsg').textContent = 'As senhas não são iguais.'; return; }
    if (window.CBB_AUTH) { $('#crMsg').textContent = 'Criando…';
      const r = await CBB_AUTH.signUp($('#crEmail').value.trim().toLowerCase(), a);
      if (r.erro) { $('#crMsg').textContent = r.erro; return; }
      PENDPED = qsel ? { ra, teamId: qsel === 'novo' ? '' : qsel, nomeInformado: qsel === 'novo' ? novo : '', funcao: (TEAM.find(t => t.id === qsel) || {}).f || 'Professora', obs: '' } : null;
      if (r.confirmar) return login('Enviamos um link de confirmação para o seu e-mail. Confirme e depois entre aqui.');
      toast('Senha criada.'); return iniciar(); }
    try { const sn = await db.doc('senhas/' + UID).get();
      if (sn.exists) { $('#crMsg').textContent = 'Você já tem uma senha. Para trocar, peça à Coordenação para redefinir.'; return; }
      const salt = b64(crypto.getRandomValues(new Uint8Array(16))), iter = 210000;
      await db.doc('senhas/' + UID).set({ salt, iter, hash: await hashSenha(a, salt, iter), em: Date.now() });
      LOGIN = $('#crEmail').value.trim().toLowerCase();
      if (!ADMIN) { const pa = await db.doc('acessos/' + UID).get(), pp = await db.doc('pedidos/' + UID).get();
        if (!pa.exists && !pp.exists) await db.doc('pedidos/' + UID).set({ uid: UID, ra, teamId: qsel === 'novo' ? '' : qsel, nomeInformado: qsel === 'novo' ? novo : '', funcao: (TEAM.find(t => t.id === qsel) || {}).f || 'Professora', obs: '', em: Date.now() }); }
      AUTHED = true; sess.set(); toast('Senha criada.'); proceed();
    } catch (x) { $('#crMsg').textContent = 'Não foi possível salvar. Confirme que a página foi compartilhada com você como Contribuidor.'; }
  }
});
let started = false;
function proceed() {
  if (!started) { started = true; startData();
    if (ADMIN) {
      mapSub('pedidos', PEDIDOS, () => { $('#acCount').textContent = PEDIDOS.size ? ' (' + PEDIDOS.size + ')' : ''; if (view === 'acessos' && !busy()) acessos(); });
      mapSub('acessos', ACESSOS, () => { if (view === 'acessos' && !busy()) acessos(); });
      mapSub('senhas', SENHAS, () => { if (view === 'acessos' && !busy()) acessos(); });
    } else {
      db.doc('acessos/' + UID).onSnapshot(sn => { if (sn.metadata.fromCache && !sn.exists) return; seenA = true; ACESSO = sn.exists ? sn.data() : null; decide(); }, err);
      db.doc('pedidos/' + UID).onSnapshot(sn => { if (sn.metadata.fromCache && !sn.exists) return; seenP = true; PEDIDO = sn.exists ? sn.data() : null; decide(); }, err);
    } }
  if (ADMIN) enter('coord'); else { lockMsg('Carregando…'); decide(); }
}
function enter(me) {
  PREVIEW = false; ME = me; READONLY = !ADMIN && !!ACESSO && ACESSO.papel === 'leitura'; setMine(!!ME && !isCoord());
  document.body.classList.remove('locked');
  $('#meWrap').style.display = ADMIN ? '' : 'none';
  $('#meTag').textContent = nomeConta() + ' · ' + papelTxt(); $('#meTag').title = quem();
  if (ADMIN) $('#me').value = ME;
  S.cser = isCoord() ? 'all' : (vis(EFS)[0] || 'all'); S.rot = null; route();
}
let seenA = false, seenP = false;
function decide() {
  if (ADMIN || !AUTHED || !seenA || !seenP) return;
  if (ACESSO && ACESSO.status === 'ativo') { const me = ACESSO.papel === 'coordenacao' ? 'coord' : ACESSO.ra;
    enter(me); return; }
  ME = '';
  if (ACESSO && ACESSO.status === 'bloqueado') return lockMsg('Seu acesso está suspenso', 'Fale com a Coordenação Pedagógica (prof.anaflavia@redebatista.edu.br).');
  if (!PEDIDO && !ACESSO && PENDPED) { const ped = Object.assign({ uid: UID, em: Date.now() }, PENDPED); PENDPED = null;
    db.doc('pedidos/' + UID).set(ped).then(() => { PEDIDO = ped; decide(); }, () => cadastro()); return lockMsg('Enviando seu cadastro…'); }
  if (PEDIDO) return lockMsg('Cadastro enviado', `Recebemos seu pedido em ${hm(PEDIDO.em)}. Assim que a Coordenação liberar, a plataforma abre sozinha nesta página, já com as suas turmas.`);
  cadastro();
}
function cadastro() {
  const opts = TEAM.slice().sort((a,b) => a.n.localeCompare(b.n)).map(t => `<option value="${t.id}">${esc(t.full)}</option>`).join('');
  lock(`<h2>Cadastro de acesso</h2><p class="mut">Você entrou como <b>${esc(EMAIL)}</b>. Preencha seus dados: a Coordenação confere e libera as turmas e componentes que você leciona.</p>
    <div class="rf" style="margin-top:14px"><label class="f">Seu nome na equipe<select class="f" id="cdNome"><option value="">Escolha…</option>${opts}<option value="novo">Não estou na lista</option></select></label>
    <label class="f" id="cdNovoW" style="display:none">Nome completo<input type="text" id="cdNovo" maxlength="120"></label>
    <label class="f">Função<select class="f" id="cdFun"><option>Professora regente</option><option>Professora especialista</option><option>Coordenação</option><option>Outra</option></select></label>
    <label class="f">Turmas e componentes que você leciona<textarea id="cdObs" rows="3" maxlength="600" placeholder="Ex.: 3º ano – regente; Inglês do 2º e 3º ano"></textarea></label>
    <button class="btn" id="cdEnviar">Enviar cadastro</button></div>`);
}
$('#auth').addEventListener('change', e => { if (e.target.id === 'crQuem') { $('#crNovoW').style.display = e.target.value === 'novo' ? '' : 'none'; }
  if (e.target.id === 'cdNome') { $('#cdNovoW').style.display = e.target.value === 'novo' ? '' : 'none'; } });
$('#auth').addEventListener('click', async e => {
  if (e.target.id === 'msSair') { CBB_AUTH.signOut().finally(() => location.reload()); return; }
  if (e.target.id === 'lgCriar') { criar(); return; }
  if (e.target.id === 'lgVoltarLogin') { login(); return; }
  if (e.target.id === 'lgEsqueci') { const m = $('#lgMsg'); if (m) { m.style.color = 'var(--ink)'; m.textContent = window.CBB_AUTH ? 'Peça à Coordenação: ela gera uma senha provisória para você na aba Acessos. Depois de entrar, troque a senha no botão “Trocar senha”.' : 'Peça à Coordenação para redefinir sua senha na aba Acessos. Depois, use “Primeiro acesso” para criar uma nova.'; } return; }
  if (e.target.id === 'lgVoltar') { enter('coord'); return; }
  if (e.target.id !== 'cdEnviar') return;
  if (PREVIEW) { toast('Pré-visualização: nada foi enviado.'); return; }
  const sel = $('#cdNome').value, ra = sel !== 'novo' ? sel : '', novo = $('#cdNovo').value.trim().slice(0, 120);
  if (!sel || (sel === 'novo' && !novo)) { toast('Selecione ou escreva o seu nome.'); return; }
  e.target.disabled = true;
  try { const ped = { uid: UID, ra, teamId: sel === 'novo' ? '' : sel, nomeInformado: sel === 'novo' ? novo : '', funcao: $('#cdFun').value, obs: $('#cdObs').value.slice(0, 600), em: Date.now() };
    await db.doc('pedidos/' + UID).set(ped); PEDIDO = ped; seenP = true; decide(); }
  catch (er) { e.target.disabled = false; toast('Não foi possível enviar. Confirme que a página foi compartilhada com você como Contribuidor.'); } });

/* ---------- ACESSOS (somente gestora) ---------- */
const NIVEIS = cur => [['professora','Professora: edita as próprias turmas'],['leitura','Professora: somente leitura'],['coordenacao','Coordenação: vê e edita todas as turmas']].map(([v,t]) => `<option value="${v}" ${v===cur?'selected':''}>${t}</option>`).join('');
async function acessos() {
  const ped = [...PEDIDOS.values()].sort((a,b) => a.em - b.em), act = [...ACESSOS.values()].sort((a,b) => (a.em||0) - (b.em||0));
  const ps = USER ? await USER.profiles([...ped, ...act].map(x => x.uid).filter(Boolean)) : {};
  const who = id => { const p = ps[id] || {}; return `<b>${esc(p.name || 'Usuária')}</b><br><span class="small mut">${esc(p.email || 'e-mail não disponível')}</span>`; };
  const emailOk = id => { const em = (ps[id] || {}).email; return em ? DOM.test(em) : null; };
  const opts = sel => TEAM.slice().sort((a,b) => a.n.localeCompare(b.n)).map(t => `<option value="${t.id}" ${t.id===sel?'selected':''}>${esc(t.n)} (RA ${t.id})</option>`).join('');
  const turmas = ra => SER.filter(s => Object.values(atr(s)).some(a => (a||[]).includes(ra))).map(s => LAB[s]).join(', ') || 'sem turma atribuída';
  $('#acBody').innerHTML = `<div class="card" style="margin-bottom:18px"><h3>Testar a entrada</h3><p class="small mut" style="margin:4px 0 10px">Veja as telas como uma professora vê. Para ver a plataforma com as turmas de uma professora, use “Visualizar como” no topo.</p>
    <div class="bar" style="margin:0"><button class="btn g sm" data-prev="login">Tela de entrada</button>${window.CBB_AUTH ? '' : '<button class="btn g sm" data-prev="criar">Criar senha</button>'}<button class="btn g sm" data-prev="cadastro">Cadastro</button><button class="btn g sm" data-prev="espera">Aguardando liberação</button></div></div>
    <div class="card" style="margin-bottom:18px"><h3>Pedidos aguardando liberação (${ped.length})</h3>
    ${ped.length ? ped.map(p => { const ok = emailOk(p.uid); return `<div class="fi" style="grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) auto;margin-top:10px" data-u="${esc(p.uid)}">
      <span>${who(p.uid)}</span>
      <span class="small">Informou: <b>${esc(p.teamId ? (TN[p.teamId] || p.teamId) : p.nomeInformado)}</b>${p.ra ? ' · RA ' + esc(p.ra) : ''} · ${esc(p.funcao)}<br>${esc(p.obs || '')}
        <span style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px"><select class="f" data-papel style="width:auto">${NIVEIS(/Coord/.test(p.funcao) ? 'coordenacao' : 'professora')}</select>
        <select class="f" data-ra style="width:auto"><option value="">Vincular à professora…</option>${opts(p.teamId)}<option value="novo">+ Cadastrar na equipe</option></select></span>
        <span data-novo style="display:none;gap:6px;flex-wrap:wrap;margin-top:6px"><input type="text" data-nn placeholder="Nome no roteiro" value="${esc(p.nomeInformado || '')}" style="width:auto"><input type="text" data-nr placeholder="RA (da planilha)" value="${esc(p.ra || '')}" style="width:auto"><input type="text" data-nf placeholder="Área (ex.: Regente)" style="width:auto"></span></span>
      <span style="display:grid;gap:6px"><button class="btn sm" data-lib>Liberar</button><button class="btn g sm" data-rec>Recusar</button></span></div>`; }).join('') : '<p class="mut">Nenhum pedido no momento.</p>'}</div>
    <div class="card"><h3>Pessoas com acesso (${act.length})</h3>
    ${act.length ? act.map(a => `<div class="fi" style="grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) auto;margin-top:10px" data-u="${esc(a.uid)}"><span>${who(a.uid)}</span>
      <span class="small">${a.papel === 'coordenacao' ? '<b>Coordenação</b> · vê e edita todas as turmas' : `<b>${esc(TN[a.ra] || a.ra)}</b> · RA ${esc(a.ra)}<br>${esc(turmas(a.ra))}`}<br>
        <span style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0"><select class="f" data-nivel style="width:auto">${NIVEIS(a.papel)}</select><button class="btn g sm" data-salvanivel>Salvar nível</button></span><span class="pill ${a.status==='ativo'?'ok':'no'}">${a.status === 'ativo' ? 'Ativo' : 'Suspenso'}</span> <span class="mut">liberado em ${hm(a.em)}</span></span>
      <span style="display:grid;gap:6px">${window.CBB_AUTH || SENHAS.has(a.uid) ? '<button class="btn g sm" data-reset>Redefinir senha</button>' : '<span class="small mut">sem senha criada</span>'}<button class="btn g sm" data-sus>${a.status === 'ativo' ? 'Suspender' : 'Reativar'}</button><button class="btn g sm" data-rem style="color:var(--warn)">Remover</button></span></div>`).join('') : '<p class="mut">Ninguém liberado ainda.</p>'}</div>`;
}
$('#acBody').addEventListener('change', e => { if (e.target.matches('[data-ra]')) e.target.closest('.fi').querySelector('[data-novo]').style.display = e.target.value === 'novo' ? 'flex' : 'none'; });
$('#acBody').addEventListener('click', async e => {
  const pv = e.target.closest('[data-prev]'); if (pv && ADMIN) { PREVIEW = true; const k = pv.dataset.prev;
    if (k === 'login') login();
    else if (k === 'criar') criar();
    else if (k === 'cadastro') cadastro();
    else if (k === 'espera') lockMsg('Cadastro enviado', 'Recebemos seu pedido. Assim que a Coordenação liberar, a plataforma abre nesta página, já com as suas turmas.');
    else lockMsg('Acesso suspenso', 'Fale com a Coordenação Pedagógica.');
    return; }
  const row = e.target.closest('[data-u]'); if (!row || !e.target.matches('button') || !ADMIN) return; const uid = row.dataset.u;
  try {
    if (e.target.matches('[data-lib]')) { const papel = row.querySelector('[data-papel]').value; let ra = row.querySelector('[data-ra]').value;
      if (papel !== 'coordenacao' && !ra) { toast('Vincule o cadastro a uma professora da equipe.'); return; }
      if (ra === 'novo') { const pd0 = PEDIDOS.get(uid) || {}, n = row.querySelector('[data-nn]').value.trim(), f = row.querySelector('[data-nf]').value.trim() || 'Professora';
        const raN = (row.querySelector('[data-nr]') || {}).value || pd0.ra || ''; if (!n || !raN) { toast('Informe o nome no roteiro e o RA.'); return; } ra = raN.replace(/\D/g, '');
        if (!TN[ra]) { const ex = (COORD.get('equipe') || {}).extra || []; await db.doc('coord/equipe').set({ extra: [...ex, { id: ra, n, full: pd0.nomeInformado || n, f }] }); addExtra([{ id: ra, n, full: pd0.nomeInformado || n, f }]); } }
      await db.doc('acessos/' + uid).set({ uid, papel, ra: papel === 'coordenacao' ? (ra || '') : ra, status: 'ativo', porId: UID, em: Date.now() });
      await db.doc('pedidos/' + uid).delete(); toast('Acesso liberado.' + (papel === 'professora' ? ' Confira as turmas dela na aba Equipe.' : '')); }
    else if (e.target.matches('[data-salvanivel]')) { const { id: _i, ...a } = ACESSOS.get(uid), papel = row.querySelector('[data-nivel]').value;
      if (papel !== 'coordenacao' && !a.ra) { toast('Vincule a pessoa a uma professora antes.'); return; }
      await db.doc('acessos/' + uid).set({ ...a, papel, porId: UID, em: Date.now() }); toast('Nível de acesso atualizado.'); }
    else if (e.target.matches('[data-reset]') && window.CBB_AUTH) { if (e.target.dataset.k !== '1') { e.target.dataset.k = '1'; e.target.textContent = 'Confirmar'; return; }
      const ab = 'abcdefghjkmnpqrstuvwxyz', rnd = n => [...crypto.getRandomValues(new Uint8Array(n))];
      const nova = 'Cbb-' + rnd(4).map(x => ab[x % ab.length]).join('') + rnd(4).map(x => x % 10).join('');
      const r = await CBB_AUTH.redefinir(uid, nova); if (r.erro) { toast(r.erro); return; }
      const box = document.createElement('span'); box.className = 'small'; box.style.cssText = 'grid-column:1/-1;background:var(--soft,#eef3fb);padding:8px 12px;border-radius:12px';
      box.innerHTML = 'Senha provisória: <b style="user-select:all;letter-spacing:.5px">' + nova + '</b> · entregue à professora; ela troca em “Trocar senha” depois de entrar.';
      row.appendChild(box); e.target.remove(); return; }
    else if (e.target.matches('[data-reset]')) { if (e.target.dataset.k !== '1') { e.target.dataset.k = '1'; e.target.textContent = 'Confirmar'; return; } await db.doc('senhas/' + uid).delete(); toast('Senha apagada. A pessoa cria uma nova em “Primeiro acesso”.'); }
    else if (e.target.matches('[data-rec]')) { if (e.target.dataset.k !== '1') { e.target.dataset.k = '1'; e.target.textContent = 'Confirmar'; return; } await db.doc('pedidos/' + uid).delete(); toast('Pedido recusado.'); }
    else if (e.target.matches('[data-sus]')) { const { id: _i, ...a } = ACESSOS.get(uid); await db.doc('acessos/' + uid).set({ ...a, status: a.status === 'ativo' ? 'bloqueado' : 'ativo', porId: UID, em: Date.now() }); }
    else if (e.target.matches('[data-rem]')) { if (e.target.dataset.k !== '1') { e.target.dataset.k = '1'; e.target.textContent = 'Confirmar remoção'; return; } await db.doc('acessos/' + uid).delete(); toast('Acesso removido.'); }
  } catch (er) { toast('Não foi possível concluir. Só a gestora (Editor da página) pode liberar acessos.'); } });
function addExtra(list) { (list || []).forEach(t => { if (!t || !t.id || TN[t.id]) return; TEAM.push({ id: String(t.id), n: String(t.n || t.id), full: String(t.full || t.n || ''), f: String(t.f || '') }); TN[t.id] = String(t.n || t.id); }); }

function startData() {
  tm = setTimeout(() => banner('Carregando os dados da equipe… a conexão está lenta.'), 10000);
  db.doc('config/geral').onSnapshot(sn => { if (sn.exists && Array.isArray(sn.data().etapas)) { ET = sn.data().etapas.map(e => ({...e})); subSem(); softRefresh(); } }, err);
  db.doc('config/atrib').onSnapshot(sn => { if (sn.exists) { const d = JSON.parse(JSON.stringify(sn.data())); ATR = Object.assign(JSON.parse(JSON.stringify(DEF_ATR)), d); softRefresh(); } }, err);
  mapSub('coord', COORD, () => { addExtra((COORD.get('equipe') || {}).extra); softRefresh(); });
  mapSub('provas', PROVAS, softRefresh);
  mapSub('roteiros', ROT, () => { if (view === 'roteiros' && S.rot) { const d = ROT.get(rotKey()); if (d) { $$('#redit [data-k]').forEach(x => { if (document.activeElement !== x && d[x.dataset.k] != null) x.value = d[x.dataset.k]; }); const m = $('#rMeta'); if (m) m.textContent = savedTxt(d); } }
    if (!busy()) softRefresh(); else if (view === 'painel') painel(); });
  mapSub('informa', INF, () => { if (view === 'informa' && busy()) { $$('#ibody [data-o]').forEach(t => { const d = INF.get(infId(S.serie, t.dataset.o)); if (d && document.activeElement !== t) { t.value = d[t.dataset.fld] || ''; } const mt = t.closest('.oc').querySelector('.meta'); if (d && mt) mt.textContent = savedTxt(d); }); return; } softRefresh(); });
  mapSub('diag', DIAG, softRefresh);
  mapSub('diagfiles', DFILES, () => { if (view === 'roteiros' && S.serie === '1' && !busy()) diagView(); });
  subSem();
  claude.use('assets').then(a => { assets = a; if (view === 'roteiros' && S.serie === '1') diagView(); }).catch(() => {});
}
async function iniciar() {
  lockMsg('Verificando seu acesso…');
  if (!window.claude) return lockMsg(window.CBB_CONFIG ? 'Plataforma não configurada' : 'Acesso restrito', window.CBB_CONFIG ? 'Preencha o endereço e a chave do Supabase em config.js.' : 'Abra esta página pelo link do claude.ai.');
  if (window.CBB_AUTH && !(await CBB_AUTH.session())) return login();
  const [u, d] = await Promise.all([claude.use('user'), claude.use('db')]);
  if (!u || !d) return lockMsg('Acesso restrito', 'Entre no claude.ai e abra o link que a Coordenação compartilhou.');
  USER = u; db = d;
  const me = await u.me(); UID = me.id; EMAIL = String(me.email || '').toLowerCase(); OWNER = me.isOwner; NOMEMEU = me.name || '';
  ADMIN = OWNER || (me.canEdit && EMAIL === ANA);
  IDOK = !!UID;
  if (window.CBB_AUTH) {
    LOGIN = EMAIL; AUTHED = true; return proceed(); }
  if (UID && sess.ok()) { LOGIN = sess.login(); AUTHED = true; return proceed(); }
  login();
}
iniciar();
}
