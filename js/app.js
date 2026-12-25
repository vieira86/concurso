{
const $=s=>document.querySelector(s),tela=$('#tela'),CHAVE='estudo-camara-2027';
let E={r:{},l:{},s:[],d:{},sim:null},REV0=null,sujo=false;
try{const g=JSON.parse(localStorage.getItem(CHAVE)||'{}');E=Object.assign(E,g);REV0=localStorage.getItem(CHAVE+'-rev')}catch(e){}
const temDado=()=>!!(Object.keys(E.r).length||Object.keys(E.l).length||E.s.length||Object.values(E.d).some(Boolean)||E.sim);
// http e https guardam progressos separados: quem chega sem progresso por http vai para https
if(location.protocol==='http:'&&/(rafaelvieira\.org|github\.io)$/.test(location.hostname)&&!temDado())location.replace(location.href.replace('http:','https:'));
const local=()=>{try{localStorage.setItem(CHAVE,JSON.stringify(E));REV0?localStorage.setItem(CHAVE+'-rev',REV0):0;return true}catch(e){return false}};
const estado=t=>{const x=document.getElementById('estado');if(x)x.textContent=t};
const salva=()=>{const ok=local();sujo=true;agenda(1200);if(!NUVEM)estado(ok?'Progresso salvo neste navegador.':'Este navegador não está guardando o progresso. Baixe uma cópia no fim da página inicial.')};
// Junta dois progressos; "novo" vence nos conflitos e nenhum texto escrito se perde
function junta(velho,novo){const d={...velho.d};for(const k in novo.d){const a=(velho.d||{})[k]||'',b=novo.d[k]||'';d[k]=!b?a:!a||b.includes(a)?b:a.includes(b)?a:b+'\n\n[Outra versão guardada]\n'+a}
  const vs=new Set(),ss=[...(velho.s||[]),...(novo.s||[])].filter(x=>{const k=JSON.stringify(x);return vs.has(k)?false:vs.add(k)});
  return{r:{...velho.r,...novo.r},l:{...velho.l,...novo.l},d,s:ss,sim:novo.sim||((novo.s||[]).length>(velho.s||[]).length?null:velho.sim)||null,pos:novo.pos||velho.pos||null,ult:novo.ult||velho.ult||null}}
const limpo=x=>({r:x.r||{},l:x.l||{},s:x.s||[],d:x.d||{},sim:x.sim||null,pos:x.pos||null,ult:x.ult||null});
const copia=x=>JSON.parse(JSON.stringify(x));
// Conta do Claude: só existe quando a página roda como artefato
let NUVEM=null,relogioN,enviando=false,falhas=0;
let prazo=0;const agenda=ms=>{if(!NUVEM)return;const q=Date.now()+ms;if(prazo&&prazo<=q)return;clearTimeout(relogioN);prazo=q;relogioN=setTimeout(envia,ms)}; // vale o prazo mais próximo
async function envia(){clearTimeout(relogioN);prazo=0;if(!NUVEM||enviando||!sujo)return;enviando=true;sujo=false;
  try{const at=await NUVEM.get();if(at.exists){const v=copia(at.data());if(v.rev!==REV0){const sim=E.sim;E=junta(limpo(v),limpo(E));if(sim)E.sim=sim}}
    const rev=Date.now().toString(36)+Math.random().toString(36).slice(2,7);await NUVEM.set({...copia(limpo(E)),rev});REV0=rev;local();falhas=0;estado('Progresso salvo na sua conta.')}
  catch(e){sujo=true;falhas++;estado('Sem conexão com a sua conta agora. Suas respostas serão enviadas assim que voltar.');agenda(Math.min(60000,3000*2**falhas))}
  enviando=false;if(sujo&&!falhas)agenda(800)}
async function busca(){const at=await NUVEM.get();if(!at.exists)return false;const v=copia(at.data());if(v.rev===REV0)return false;
  E=temDado()&&(sujo||!REV0)?junta(limpo(v),limpo(E)):limpo(v);if(!sujo)REV0=v.rev;local();return true}
const aulas=Object.values(AULAS),itens=Object.values(ITENS),PROVA=new Date(2027,0,17),REV=new Date(2027,0,11);
const hoje=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate())},dias=d=>Math.round((d-hoje())/864e5);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const mistura=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const conta=ls=>{let c=0,e=0;for(const i of ls){const r=E.r[i.id];if(r)r===i.g?c++:e++}return{c,e,b:ls.length-c-e,n:ls.length}};
const nome={C:'Certo',E:'Errado'};
// Ordem do plano: específicas primeiro, intercaladas com as básicas
const fila=(()=>{const f=p=>{const g=MATERIAS.filter(m=>m.prova===p).map(m=>[...m.aulas]),o=[];while(g.some(x=>x.length))for(const x of g)if(x.length)o.push(x.shift());return o.filter(a=>a.id!=='ap-extra')};
  const a=f('P2'),b=f('P1'),o=[];while(a.length||b.length){if(a.length)o.push(a.shift());if(b.length)o.push(b.shift());if(b.length>a.length&&b.length)o.push(b.shift())}return o})();
const linhaAula=a=>{const k=conta(a.itens);return`<li><a href="#aula-${a.id}"><b class="${E.l[a.id]?'feita':''}">${a.t}</b><span class="sub">${k.c+k.e?`${k.c} de ${k.n} certas`:`${k.n} itens`}</span></a></li>`};

const pct=(a,b)=>b?Math.round(100*a/b):0,sinal=n=>String(n).replace('-','−');
// Critério do edital: certa +1, errada −1, em branco 0
const cespe=ls=>{const k=conta(ls),n=k.c+k.e;return{n,v:pct(k.c-k.e,n)}};
function placar(N){const k=conta(itens),n=k.c+k.e,t=(x,y,z,c,b,m='middle')=>`<text x="${x}" y="${y}" text-anchor="${m}" font-family="Archivo,sans-serif" font-size="${z}" font-weight="${b}" fill="${c}">`;
  if(!n)return t(420,372,22,'#fff',700)+`${N} questões</text>`+t(420,398,16,'#fff',400)+'Responda para ver sua nota</text>';
  const a=pct(k.c,n);
  const nota='Nota Cebraspe: '+sinal(cespe(itens).v)+'%</text>';
  return'<g class="gr">'+t(360,346,40,'#6fe3a6',750)+a+'%</text>'+t(360,367,16,'#fff',500)+'acertos</text>'+t(480,346,40,'#ff9d8a',750)+(100-a)+'%</text>'+t(480,367,16,'#fff',500)+'erros</text>'+t(420,396,18,'#ffc928',700)+nota+t(420,417,14,'#fff',400)+'certas menos erradas</text></g>'
    +'<g class="pq">'+t(368,350,42,'#6fe3a6',750)+a+'%</text>'+t(364,376,25,'#fff',500)+'acertos</text>'+t(472,350,42,'#ff9d8a',750)+(100-a)+'%</text>'+t(476,376,25,'#fff',500)+'erros</text>'+t(420,412,27,'#ffc928',700)+nota+'</g>'}
function plenario(){const N=itens.length,F=11,r0=150,r1=400,raios=[...Array(F)].map((_,i)=>r0+i*(r1-r0)/(F-1)),soma=raios.reduce((a,b)=>a+b);
  let pts=[];raios.forEach((r,i)=>{const n=i===F-1?N-pts.length:Math.round(N*r/soma);for(let j=0;j<n;j++)pts.push([Math.PI-Math.PI*j/(n-1),r])});
  pts.sort((a,b)=>b[0]-a[0]||a[1]-b[1]);
  return`<svg viewBox="0 0 840 440" role="img" aria-label="Plenário com ${N} cadeiras, uma por questão. As verdes são acertos e as vermelhas, erros. ${(k=>k.c+k.e?`${pct(k.c,k.c+k.e)}% de acertos e nota Cebraspe de ${cespe(itens).v}% nas questões respondidas.`:``)(conta(itens))}">`+pts.map(([t,r],i)=>{const q=itens[i],k=E.r[q.id];return`<circle class="cad ${k?(k===q.g?'c':'e'):''}" data-q="${q.id}" cx="${(420+r*Math.cos(t)).toFixed(1)}" cy="${(420-r*Math.sin(t)).toFixed(1)}" r="8.4"><title>${q.aula.mat.nome}: ${q.aula.t}</title></circle>`}).join('')+placar(N)+`</svg>`}

function inicio(){const d=dias(PROVA),k=conta(itens),falta=fila.filter(a=>!E.l[a.id]),dr=Math.max(1,dias(REV)),porDia=Math.ceil(falta.length/dr),prox=falta.slice(0,porDia);
  tela.innerHTML=`<section class="abre"><div class="dentro"><div><h1>${d>1?`Faltam ${d} dias para a prova`:d===1?'A prova é amanhã':d===0?'A prova é hoje':'A prova já passou'}</h1>
  <p>Analista Legislativo, Registro e Redação. Prova em 17 de janeiro de 2027: 180 itens pela manhã e discursiva à tarde.</p><div class="linha"><a class="bt p" href="${prox[0]?'#aula-'+prox[0].id:'#simulado'}">${prox[0]?(k.c+k.e?'Continuar estudando':'Começar pela primeira aula'):'Fazer um simulado'}</a><a class="bt v" href="#treino">Treinar questões</a></div>${E.ult&&AULAS[E.ult]?`<p style="margin:18px 0 0"><a href="#aula-${E.ult}" style="color:#fff">Última aula aberta: ${AULAS[E.ult].t}</a></p>`:''}</div>
  <div>${plenario()}<div class="plac"><span><i style="background:#6fe3a6"></i>${k.c} acertos</span><span><i style="background:#ff9d8a"></i>${k.e} erros</span><span><i style="background:#ffffff60"></i>${k.b} a responder</span></div>${k.c+k.e?`<p class="porprova">${[['P1',20,'Básicos'],['P2',30,'Específicos']].map(([p,m,t])=>{const x=cespe(itens.filter(i=>i.aula.mat.prova===p));return`${t} (${p}): ${x.n?`<strong>${sinal(x.v)}%</strong>, ${x.v>=m?'acima':'abaixo'} do mínimo de ${m}%`:'nenhuma respondida'}`}).join('<br>')}<br>Conta só as respondidas: certas menos erradas.</p>`:''}</div></div></section>
  <section class="faixa"><div class="dentro duas"><div><h2>Para hoje</h2>${prox.length?`<p class="sub">${porDia} ${porDia>1?'aulas':'aula'} por dia deixam o conteúdo visto até 10 de janeiro. O plano se recalcula conforme você marca as aulas.</p><ul class="rol">${prox.map(linhaAula).join('')}</ul>`:'<p>Você viu todas as aulas. Agora o ganho vem de revisar os erros e fazer simulados.</p><a class="bt" href="#treino">Revisar meus erros</a>'}</div>
  <div><h2>Reta final</h2><ul class="rol">${[['Até 10 de janeiro','Aulas do dia e os itens de cada uma'],['11 a 14 de janeiro','Um simulado de 180 itens a cada dois dias; no intervalo, só os erros'],['15 e 16 de janeiro','Prazos e quóruns do Regimento, discursiva, descanso'],['17 de janeiro','5 horas para 180 itens: menos de 1 min 40 s por item, com o gabarito incluído']].map(x=>`<li style="padding:12px 2px"><b>${x[0]}</b><br><span class="sub" style="white-space:normal;font-size:16px">${x[1]}</span></li>`).join('')}</ul></div></div></section>
  <section class="faixa campo"><div class="dentro"><h2>Seu desempenho por matéria</h2><div class="duas">${['P2','P1'].map(p=>`<div><h3 style="margin-top:0">${p==='P2'?'Conhecimentos específicos (P2)':'Conhecimentos básicos (P1)'}</h3>${MATERIAS.filter(m=>m.prova===p).map(m=>{const x=conta(m.aulas.flatMap(a=>a.itens)),f=m.aulas.filter(a=>E.l[a.id]).length;return`<div class="linha" style="justify-content:space-between;gap:4px 16px"><a href="#materias-${m.id}" style="color:inherit;font-weight:600">${m.nome}</a><span class="sub">${x.c+x.e?Math.round(100*x.c/(x.c+x.e))+'% de acerto, ':''}${f} de ${m.aulas.length} aulas</span></div><div class="barra"><i style="width:${100*f/m.aulas.length}%"></i></div>`}).join('')}</div>`).join('')}</div></div></section>`;
  tela.insertAdjacentHTML('beforeend',`<section class="faixa"><div class="dentro"><h2>Cópia do seu progresso</h2><p style="max-width:70ch">Um arquivo com suas respostas, aulas marcadas, simulados e rascunhos. Serve para trocar de computador ou de endereço sem perder nada.</p><div class="linha"><button class="bt" id="baixa">Baixar cópia</button><button class="bt v" id="traz">Restaurar cópia</button><input type="file" id="arq" accept=".json,application/json" hidden></div><p id="cop" role="status" style="margin-top:14px"></p></div></section>`);
  $('#baixa').onclick=async()=>{const nomeA='progresso-estudo-camara.json',txt=JSON.stringify(limpo(E)),av=t=>{const c=$('#cop');if(c)c.textContent=t};try{const dl=window.claude&&window.claude.use?await window.claude.use('downloads'):null;if(dl)await dl.save({filename:nomeA,data:txt});else{const u=URL.createObjectURL(new Blob([txt],{type:'application/json'})),k=document.createElement('a');k.href=u;k.download=nomeA;k.click();setTimeout(()=>URL.revokeObjectURL(u),2000)}av('Cópia baixada.')}catch(e){av('A cópia não foi baixada. Tente de novo.')}};
  $('#traz').onclick=()=>$('#arq').click();$('#arq').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const x=JSON.parse(await f.text());if(!x||typeof x.r!=='object'||typeof x.l!=='object')throw 0;const p=E.pos;E=junta(limpo(x),limpo(E));E.pos=p;salva();inicio();$('#cop').textContent=`Cópia restaurada: ${Object.keys(E.r).length} questões respondidas e ${Object.keys(E.l).length} aulas marcadas.`;$('#cop').scrollIntoView({block:'center'})}catch(_){$('#cop').textContent='Este arquivo não é uma cópia do progresso. Escolha o arquivo progresso-estudo-camara.json.'}e.target.value=''};
  tela.querySelectorAll('.cad').forEach(c=>c.onclick=()=>{location.hash='aula-'+ITENS[c.dataset.q].aula.id;setTimeout(()=>document.getElementById('q-'+c.dataset.q)?.scrollIntoView(),60)})}

function materias(foco){tela.innerHTML=`<section class="faixa"><div class="dentro"><h1>Aulas</h1><p class="sub" style="max-width:70ch">No alto de cada aula está a origem do conteúdo: sua pasta, os resumos das aulas do seu curso no Gran, provas anteriores do Cebraspe ou complemento do edital.</p><label style="max-width:420px;margin-bottom:28px">Buscar nas aulas<input id="busca" type="search" placeholder="crase, veto, diarização"></label><div id="lista"></div></div></section>`;
  const lista=f=>{const n=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),q=n(f);$('#lista').innerHTML=MATERIAS.map(m=>{const as=m.aulas.filter(a=>!q||n(a.t+a.corpo.join(' ')+a.itens.map(i=>i.p).join(' ')).includes(q));return as.length?`<div class="mat" id="materias-${m.id}"><h2>${m.nome}</h2><p class="sub">${m.prova==='P2'?'Conhecimentos específicos':'Conhecimentos básicos'}</p><ul class="rol">${as.map(linhaAula).join('')}</ul></div>`:''}).join('')||'<p>Nenhuma aula contém esse termo. Tente uma palavra mais curta.</p>'};
  lista('');$('#busca').oninput=e=>lista(e.target.value.trim());if(foco)document.getElementById('materias-'+foco)?.scrollIntoView()}

// Itens que dependem de texto levam o texto junto quando aparecem fora da aula
const base=i=>{const m=i.p.match(/^\((Texto|Text) (\d)\)/),h=m?`## ${m[1]} ${m[2]}`:i.aula.id==='en-leitura'?'## Texto para treino':'';if(!h)return'';const c=i.aula.corpo,k=c.indexOf(h);if(k<0)return'';let f=c.findIndex((l,j)=>j>k&&l.startsWith('## '));if(f<0)f=c.length;return`<details class="base"><summary>Ler o texto deste item</summary>${render(c.slice(k+1,f).filter(l=>!/^(Itens|Items) |^> /.test(l)))}</details>`};
const htmlItem=(i,n,etiqueta)=>{const r=E.r[i.id];return`<div class="item" id="q-${i.id}" data-q="${i.id}"><p><strong>${n}.</strong> ${inl(i.p)}</p>${etiqueta?`<div class="et" style="margin:-6px 0 10px">${i.aula.mat.nome}, ${i.aula.t}</div>${base(i)}`:''}<div class="voto">${['C','E'].map(v=>`<button data-v="${v}" aria-pressed="${r===v}">${nome[v]}</button>`).join('')}</div><div class="resp" aria-live="polite"></div></div>`};
const mostra=(el,i,v)=>{const ok=v===i.g;el.querySelectorAll('.voto button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.v===v);b.className=b.dataset.v===i.g?'ok':b.dataset.v===v?'no':''});el.querySelector('.resp').innerHTML=`<b class="${ok?'c':'e'}">${ok?'Você acertou.':'Você errou.'}</b> Gabarito: ${nome[i.g]}. ${inl(i.c)}`};
const ligaItens=(raiz,depois)=>raiz.querySelectorAll('.item').forEach(el=>{const i=ITENS[el.dataset.q];el.querySelectorAll('.voto button').forEach(b=>b.onclick=()=>{E.r[i.id]=b.dataset.v;salva();mostra(el,i,b.dataset.v);depois&&depois()})});

function aula(id){const a=AULAS[id];if(!a)return inicio();const p=fila.indexOf(a),prox=fila[p+1],h=a.corpo.filter(l=>l.startsWith('## '));
  tela.innerHTML=`<section class="faixa campo"><div class="dentro"><a href="#materias-${a.mat.id}">${a.mat.nome}</a><h1 style="margin-top:8px">${a.t}</h1><p class="sub" style="margin:0">${a.origem.startsWith('pasta')?'Baseada na '+a.origem.replace(': ',' '):a.origem.startsWith('Provas')?'Montada a partir do que cobraram as p'+a.origem.slice(1):a.origem.startsWith('Gran')?'Escrita com base nos resumos das suas aulas do '+a.origem.replace(': ',', '):'Complemento do edital, ausente da sua pasta'}. ${a.mat.prova==='P2'?'Conhecimentos específicos':'Conhecimentos básicos'}.</p></div></section>
  <section class="faixa"><div class="dentro aula"><div><article class="texto">${render(a.corpo)}</article><h2 id="itens" style="margin-top:44px">Julgue os itens</h2><p class="sub">Questões inéditas, no formato Certo ou Errado do Cebraspe.</p><div id="qs">${a.itens.map((i,n)=>htmlItem(i,n+1)).join('')}</div>
  <div class="linha" style="margin-top:26px"><button class="bt" id="feita"></button>${prox?`<a class="bt v" href="#aula-${prox.id}">Próxima: ${prox.t}</a>`:''}</div></div>
  <aside class="lado"><strong>Nesta aula</strong>${h.map((x,n)=>`<a href="#" data-s="s${n+1}">${inl(x.slice(3))}</a>`).join('')}<a href="#" data-s="itens">Julgue os itens</a></aside></div></section>`;
  tela.querySelectorAll('[data-s]').forEach(x=>x.onclick=e=>{e.preventDefault();document.getElementById(x.dataset.s).scrollIntoView()});
  const b=$('#feita'),t=()=>b.textContent=E.l[id]?'Desmarcar aula estudada':'Marcar aula como estudada';t();b.onclick=()=>{E.l[id]?delete E.l[id]:E.l[id]=1;salva();t()};
  ligaItens($('#qs'));for(const el of $('#qs').children){const i=ITENS[el.dataset.q];if(E.r[i.id])mostra(el,i,E.r[i.id])}}

let T={m:'',q:'novas'};
function treino(){tela.innerHTML=`<section class="faixa"><div class="dentro"><h1>Treinar questões</h1><p class="sub">Resposta comentada na hora. O que você errar fica guardado para revisão.</p><div class="filtros"><label>Matéria<select id="fm"><option value="">Todas</option><option value="P2">Só específicas (P2)</option><option value="P1">Só básicas (P1)</option>${MATERIAS.map(m=>`<option value="${m.id}">${m.nome}</option>`).join('')}</select></label><label>Quais questões<select id="fq"><option value="novas">Ainda não respondidas</option><option value="erradas">As que errei</option><option value="todas">Todas, misturadas</option></select></label></div><div id="qs"></div></div></section>`;
  $('#fm').value=T.m;$('#fq').value=T.q;
  const faz=()=>{T={m:$('#fm').value,q:$('#fq').value};let ls=itens.filter(i=>!T.m||i.aula.mat.id===T.m||i.aula.mat.prova===T.m);const er=ls.filter(i=>E.r[i.id]&&E.r[i.id]!==i.g);if(T.q==='novas')ls=ls.filter(i=>!E.r[i.id]);if(T.q==='erradas')ls=er;const n=ls.length;ls=mistura(ls).slice(0,10);
    $('#qs').innerHTML=n?`<p><strong>${n}</strong> ${n>1?'questões':'questão'} neste filtro.</p>${ls.map((i,k)=>htmlItem(i,k+1,1)).join('')}<button class="bt" id="mais" style="margin-top:20px">${n>10?'Mais 10 questões':'Sortear de novo'}</button>`:`<p>${T.q==='erradas'?'Nenhum erro guardado neste filtro. Responda questões novas para alimentar a revisão.':'Você já respondeu todas deste filtro. Mude para "As que errei" ou "Todas".'}</p>`;
    $('#qs').querySelectorAll('.voto button').forEach(b=>b.setAttribute('aria-pressed',false));ligaItens($('#qs'));const m=$('#mais');if(m)m.onclick=()=>{faz();scrollTo(0,0)}};
  $('#fm').onchange=$('#fq').onchange=faz;faz()}

let rel;
function sorteia(n1,n2){const pega=(p,n)=>{const l=mistura(itens.filter(i=>i.aula.mat.prova===p&&i.aula.id!=='ap-extra')),c=l.filter(i=>i.g==='C'),e=l.filter(i=>i.g==='E'),nc=Math.min(c.length,Math.round(n*(.42+Math.random()*.1)));return[...c.slice(0,nc),...e.slice(0,n-nc)].sort((a,b)=>MATERIAS.indexOf(a.aula.mat)-MATERIAS.indexOf(b.aula.mat)).map(i=>i.id)};return[...pega('P1',n1),...pega('P2',n2)]}
function simulado(){clearInterval(rel);const s=E.sim;
  if(!s){tela.innerHTML=`<section class="faixa"><div class="dentro"><h1>Simulado</h1><p style="max-width:70ch">Vale a regra do edital: cada acerto soma 1 ponto, cada erro tira 1 e o item em branco vale zero. A resposta só aparece no fim.</p><div class="linha">${[[15,15,50,'30 itens, 50 min'],[30,30,100,'60 itens, 1 h 40'],[90,90,300,'Prova completa: 180 itens, 5 h']].map(x=>`<button class="bt" data-n="${x.slice(0,3)}">${x[3]}</button>`).join('')}</div>
  ${E.s.length?`<h2 style="margin-top:46px">Resultados anteriores</h2><div class="scroll"><table><thead><tr><th>Data</th><th>Itens</th><th>Certas</th><th>Erradas</th><th>Em branco</th><th>Nota líquida</th></tr></thead><tbody>${[...E.s].reverse().map(x=>`<tr><td>${x.d}</td><td>${x.n}</td><td>${x.c}</td><td>${x.e}</td><td>${x.b}</td><td><strong>${x.c-x.e}</strong> (${Math.round(100*(x.c-x.e)/x.n)}%)</td></tr>`).join('')}</tbody></table></div>`:''}</div></section>`;
    tela.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const[n1,n2,m]=b.dataset.n.split(',').map(Number);E.sim={q:sorteia(n1,n2),r:{},fim:Date.now()+m*6e4};salva();simulado();scrollTo(0,0)});return}
  tela.innerHTML=`<div class="relogio"><div class="dentro"><span id="tp"></span><span id="ct"></span><button class="bt p" id="fimb">Encerrar e corrigir</button></div></div><section class="faixa"><div class="dentro"><h1>Simulado em andamento</h1>${s.q.map((id,n)=>{const i=ITENS[id];return(n===0||i.aula.mat!==ITENS[s.q[n-1]].aula.mat?`<h2 style="margin-top:36px">${i.aula.mat.nome}</h2>`:'')+`<div class="item" data-q="${id}"><p><strong>${n+1}.</strong> ${inl(i.p)}</p>${base(i)}<div class="voto">${['C','E',''].map(v=>`<button data-v="${v}" aria-pressed="${(s.r[id]||'')===v}">${nome[v]||'Em branco'}</button>`).join('')}</div></div>`}).join('')}<div id="conf" style="margin-top:20px"></div></div></section>`;
  const ct=()=>{const n=Object.values(s.r).filter(Boolean).length;$('#ct').textContent=`${n} marcados, ${s.q.length-n} em branco`};ct();
  const corrige=()=>{clearInterval(rel);const x={c:0,e:0,b:0,n:s.q.length,d:new Date().toLocaleDateString('pt-BR'),p:{P1:[0,0],P2:[0,0]}};for(const id of s.q){const i=ITENS[id],v=s.r[id],p=x.p[i.aula.mat.prova];p[1]++;if(!v)x.b++;else{E.r[id]=v;if(v===i.g){x.c++;p[0]++}else{x.e++;p[0]--}}}E.s.push(x);E.sim=null;salva();resultado(x,s)};
  const tic=()=>{const f=Math.max(0,s.fim-Date.now())/1e3|0,el=$('#tp');if(!el)return clearInterval(rel);el.textContent=`Tempo: ${f/3600|0}h ${String((f/60|0)%60).padStart(2,'0')}min ${String(f%60).padStart(2,'0')}s`;if(!f)corrige()};
  tela.querySelectorAll('.item').forEach(el=>el.querySelectorAll('button').forEach(b=>b.onclick=()=>{s.r[el.dataset.q]=b.dataset.v;salva();el.querySelectorAll('button').forEach(y=>y.setAttribute('aria-pressed',y===b));ct()}));
  let conf=0;$('#fimb').onclick=e=>{if(!conf&&Object.values(s.r).filter(Boolean).length<s.q.length){conf=1;e.target.textContent='Há itens em branco. Confirmar?';setTimeout(()=>{conf=0;const b=$('#fimb');if(b)b.textContent='Encerrar e corrigir'},5000)}else corrige()};
  tic();rel=setInterval(tic,1000)}
function resultado(x,s){const l=x.c-x.e,f=(p,c)=>{const[a,n]=x.p[p],q=100*a/n;return`<li style="padding:10px 0">${p==='P1'?'Básicos':'Específicos'}: nota ${a} de ${n} (${Math.round(q)}%). Mínimo do edital: ${c}%. <strong>${q>=c?'Acima do mínimo':'Abaixo do mínimo'}</strong></li>`};
  tela.innerHTML=`<section class="faixa campo"><div class="dentro"><h1>Nota líquida: ${l} de ${x.n}</h1><div class="nums"><div><span class="num">${x.c}</span>certas</div><div><span class="num">${x.e}</span>erradas</div><div><span class="num">${x.b}</span>em branco</div></div><ul class="rol">${f('P1',20)}${f('P2',30)}<li style="padding:10px 0">Total: ${Math.round(100*l/x.n)}%. Mínimo do edital: 30%. O mínimo evita a eliminação, mas a classificação costuma pedir bem mais.</li></ul><div class="linha" style="margin-top:20px"><button class="bt" id="novo">Voltar aos simulados</button></div></div></section><section class="faixa"><div class="dentro"><h2>Correção comentada</h2><div id="qs">${s.q.map((id,n)=>htmlItem(ITENS[id],n+1,1)).join('')}</div></div></section>`;
  scrollTo(0,0);$('#novo').onclick=()=>{simulado();scrollTo(0,0)};for(const el of $('#qs').children){const i=ITENS[el.dataset.q],v=s.r[i.id];if(v)mostra(el,i,v);else el.querySelector('.resp').innerHTML=`<b>Em branco.</b> Gabarito: ${nome[i.g]}. ${inl(i.c)}`;el.querySelectorAll('button').forEach(b=>b.disabled=true)}}

function discursiva(){tela.innerHTML=`<section class="faixa"><div class="dentro"><h1>Prova discursiva</h1><div class="duas"><div><p>São <strong>duas questões</strong> de até 20 linhas (15 pontos cada) e uma <strong>peça técnica</strong> de até 50 linhas (30 pontos), em 3 horas. Todas tratam dos conhecimentos específicos. É preciso somar <strong>30 dos 60 pontos</strong>. Só são corrigidas as provas dos 62 primeiros de cada modalidade.</p><p>O edital não diz qual será a peça. As atribuições do cargo apontam para nota técnica, parecer ou sumário de discurso, mas isso é uma suposição.</p>
  <h3>Como montar a resposta</h3><ol><li>Leia o comando e numere cada aspecto pedido.</li><li>Dedique um parágrafo a cada aspecto, na ordem do comando.</li><li>Comece com o conceito, siga com o fundamento e feche com a consequência.</li><li>Use as palavras do comando: o examinador corrige por espelho.</li><li>Ocupe as linhas. Na fórmula, mais linhas diluem o peso de cada erro.</li></ol></div>
  <div><h2>Quanto custa cada erro de português</h2><p class="sub">Fórmulas do edital: questão = conteúdo − 3 × erros ÷ linhas; peça = conteúdo − 6 × erros ÷ linhas.</p><div class="filtros"><label>Texto<select id="k0"><option value="3">Questão (até 15)</option><option value="6">Peça (até 30)</option></select></label><label>Nota de conteúdo<input id="k1" type="number" min="0" max="30" step="0.5" value="12" style="width:130px"></label><label>Erros<input id="k2" type="number" min="0" value="6" style="width:100px"></label><label>Linhas<input id="k3" type="number" min="1" max="50" value="18" style="width:100px"></label></div><span class="num" id="kr"></span><p id="kt" aria-live="polite"></p></div></div></div></section>
  <section class="faixa campo"><div class="dentro"><h2>Temas para treinar</h2><p class="sub">Escreva primeiro; só depois abra o que a resposta deveria conter. O rascunho é salvo enquanto você escreve. Treine também à mão: a prova é manuscrita.</p>${DISCURSIVAS.map(d=>`<details><summary>${d.t} <span class="sub">(${d.tipo==='Q'?'questão, 20 linhas':'peça técnica, 50 linhas'})</span></summary><p style="margin-top:12px;max-width:74ch">${d.c}</p><textarea id="t-${d.id}" aria-label="Sua resposta: ${esc(d.t)}">${esc(E.d[d.id]||'')}</textarea><p class="sub" id="n-${d.id}"></p><details><summary style="font-size:16px">Ver o que a resposta deveria conter</summary><ul style="margin-top:10px">${d.e.map(x=>`<li>${x}</li>`).join('')}</ul></details></details>`).join('')}</div></section>`;
  const calc=()=>{const f=+$('#k0').value,m=f===3?15:30,c=Math.min(m,+$('#k1').value||0),e=+$('#k2').value||0,l=Math.max(1,+$('#k3').value||1),n=Math.max(0,c-f*e/l);$('#kr').textContent=n.toFixed(2).replace('.',',');$('#kt').textContent=`Cada erro tira ${(f/l).toFixed(2).replace('.',',')} ponto. Total descontado: ${(c-n).toFixed(2).replace('.',',')}.`};['k0','k1','k2','k3'].forEach(i=>$('#'+i).oninput=calc);calc();
  for(const d of DISCURSIVAS){const t=$('#t-'+d.id),n=()=>{const l=t.value.split('\n').reduce((a,p)=>a+(p.trim()?Math.ceil(p.length/75):0),0),m=d.tipo==='Q'?20:50;$('#n-'+d.id).textContent=`Cerca de ${l} de ${m} linhas manuscritas${l>m?': passou do limite, e o excedente não é corrigido':''}.`};n();t.oninput=()=>{E.d[d.id]=t.value;salva();n()}}}

function banca(){tela.innerHTML=`<section class="faixa"><div class="dentro"><h1>Como o Cebraspe cobra</h1><div class="duas"><div>${render(String.raw`
## A conta do item
Certo soma 1, errado tira 1, branco vale 0. Chutar entre duas opções tem ganho médio **zero** e aumenta a oscilação da nota.
- Marque quando sua confiança for **maior que 50%**, mesmo que não chegue à certeza.
- Se você elimina uma leitura com argumento, já passou dos 50%.
- Deixe em branco o item sobre o qual não sabe **nada**.
- No treino, anote se foi certeza, dúvida ou chute. Se você acerta mais de 60% das dúvidas, marque-as na prova.
## Os mínimos do edital
| Prova | Itens | Nota líquida mínima |
| P1, básicos | 90 | 18 |
| P2, específicos | 90 | 27 |
| Soma | 180 | 54 |
| Discursiva | 60 pontos | 30 |
Abaixo de qualquer um deles, há eliminação. No empate, a ordem é: 60 anos ou mais, maior nota na **P2**, mais acertos na P2, maior nota na discursiva.
## Datas
Gabarito preliminar e padrão da discursiva: a partir de **19/1/2027**. Recursos: **20 e 21/1/2027**. Datas previstas, sujeitas a alteração.`.split('\n'))}</div><div>${render(String.raw`
## Como o item errado é construído
| Técnica | Exemplo |
| Troca de rótulo | "Governabilidade" no lugar de "governança" |
| Troca de número | 1/10 por 1/6 no quórum |
| Inversão de sujeitos | A Câmara "julga"; o Senado "autoriza" |
| Exceção apagada | "Em nenhuma hipótese" quando há ressalva |
| Causa falsa | Duas verdades unidas por um "porque" errado |
| Restrição indevida | "Apenas", "somente", "exclusivamente" |
| Extrapolação | Conclusão que o texto não autoriza |
## Leitura em três passos
1. Separe o item em afirmações. **Uma** falsa derruba o conjunto.
2. Circule o que quantifica: prazos, frações, "sempre", "pode", "deve".
3. Compare com a norma, e não com o que parece razoável.
Palavra absoluta é **suspeita**, não sentença: "nenhum brasileiro nato será extraditado" está certo. E item **incompleto** não é item errado, desde que não diga "apenas".
## O que o edital diz sobre atualização
- Legislação: vale a que estava em vigor **até a publicação do edital** (2/10/2026), mesmo que não citada (item 13.33).
- Jurisprudência dos tribunais superiores: publicada **até 30 dias antes** da prova (item 13.34.1).
Por isso, as ECs 140 a 143, promulgadas depois, ficam de fora.`.split('\n'))}</div></div><div style="margin-top:44px;max-width:900px">${render(String.raw`
## Raio-x das provas do Cebraspe para a Câmara
Foram analisadas, item a item, as provas de nível superior do [edital de 2025](https://cdn.cebraspe.org.br/concursos/cd_25_ns/arquivos/E61A04B682ABA7AF746F702D22B1516C4A4BC005855CE5CFFF5D2280F3E790CE.pdf), de [policial legislativo de 2026](https://cdn.cebraspe.org.br/concursos/CD_26_PL/arquivos/6BA6C911910A9996895927100E426BD4733C0601F6E27F998FD96D420A356EDC.pdf) e de [taquígrafo de 2012](https://www2.camara.leg.br/transparencia/recursos-humanos/concursos/2012/provas/grupo-2/taquigrafo-legislativo/Prova_Tipo22_ObjPrtica_Taqugrafo.pdf), esta a mais próxima do seu cargo. São outros cargos e editais: use como tendência, e não como previsão.
| Matéria | O que se repetiu |
| **Português** (26 itens em 2025 e em 2026) | Função sintática, troca de palavra ou de sinal, inferência, valor do tempo verbal, tipologia predominante |
| **Inglês** (10 itens em 2025, 12 em 2026) | Texto analítico sobre Parlamento, referente de pronome, conectivos, falso cognato, inferência |
| **Administrativo** (2025 e 2026) | Lei 8.112, Lei 9.784, improbidade com dolo, LAI e LGPD |
| **Administração pública** (2025) | Accountability, governança, participação social, corporativismo |
| **Linguística e gramática** (30 itens em 2012) | Textos de linguistas, norma e uso, reescrita, coesão, abreviaturas |
| **Regimento da Câmara** (19 itens em 2012) | Regra seca: prazos, quóruns, quem pode |
| **Regimento Comum** (11 itens em 2012) | Quórum de abertura, líderes, duração, votação, orçamento, veto |
**Cuidado com gabarito antigo**: regimentos, improbidade, licitações e LGPD mudaram depois de 2012. Refaça a prova, mas confira a regra atual.
**Como usar**: resolva as três provas inteiras, com tempo marcado, depois de revisar as aulas. O gabarito oficial está na página de cada concurso.`.split('\n'))}</div></div></section>`}

function rota(){clearInterval(rel);const h=decodeURIComponent(location.hash.slice(1)),[v]=h.split('-');
  document.querySelectorAll('nav a').forEach(a=>{const at=a.hash.slice(1);at===(v==='aula'?'materias':v||'inicio')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  scrollTo(0,0);if(v==='aula')aula(h.slice(5));else if(v==='materias')materias(h.slice(9));else({treino,simulado,discursiva,banca}[v]||inicio)()}

let pronto=false,rp,mexeu=false;
const guardaPos=()=>{if(!pronto)return;clearTimeout(rp);rp=setTimeout(()=>{const h=location.hash.slice(1)||'inicio',y=Math.round(scrollY);if(E.pos&&E.pos.h===h&&Math.abs(E.pos.y-y)<40)return;E.pos={h,y};if(h.startsWith('aula-'))E.ult=h.slice(5);local();sujo=true;agenda(4000)},400)};
const desce=y=>{scrollTo(0,y);document.fonts&&document.fonts.ready.then(()=>{if(!mexeu)scrollTo(0,y)})};
const recado=t=>{const x=document.createElement('p');x.className='recado';x.setAttribute('role','status');x.textContent=t;document.body.append(x);setTimeout(()=>x.remove(),5000)};
const existe=h=>!h.startsWith('aula-')||AULAS[h.slice(5)];
function abre(){const chegou=location.hash.slice(1),p=E.pos;pronto=true;
  if((!chegou||chegou==='inicio')&&p&&p.h&&p.h!=='inicio'&&existe(p.h)){history.replaceState(null,'','#'+p.h);rota();desce(p.y||0);recado('Você voltou para onde parou.')}
  else{rota();if(p&&p.h===chegou)desce(p.y||0)}}
const ocupado=()=>/^(treino|discursiva)/.test(location.hash.slice(1))||!!document.querySelector('.relogio');
['pointerdown','wheel','keydown','touchstart'].forEach(e=>addEventListener(e,()=>{mexeu=true},{passive:true}));
addEventListener('hashchange',()=>{if(!pronto)return;mexeu=true;rota();guardaPos()});
addEventListener('scroll',guardaPos,{passive:true});
document.addEventListener('visibilitychange',async()=>{if(!NUVEM)return;if(document.hidden)return envia();if(!sujo&&!enviando)try{if(await busca()&&!ocupado()){const y=scrollY;rota();scrollTo(0,y)}}catch(e){}});
const nuvem=async()=>{const c=window.claude;if(!c||!c.use)return null;const[db,user]=await Promise.all([c.use('db'),c.use('user')]);if(!db||!user)return null;const id=await user.id();return id?db.doc('data/users/'+id+'/progresso'):null};
(async()=>{
  if(!(window.claude&&window.claude.use)){abre();estado(temDado()?'Progresso salvo neste navegador.':'Seu progresso será salvo neste navegador.');return}
  tela.innerHTML='<section class="faixa"><div class="dentro"><p role="status">Abrindo seu progresso…</p></div></section>';
  let aberto=false;const seguranca=setTimeout(()=>{aberto=true;abre();estado('Sua conta está demorando a responder. Pode estudar: as respostas serão enviadas depois.')},10000);
  try{NUVEM=await nuvem();if(!NUVEM)throw 0;await busca();
    clearTimeout(seguranca);if(!aberto)abre();else if(!ocupado()){const y=scrollY;rota();scrollTo(0,y)}
    estado('Progresso salvo na sua conta.');if(sujo||(temDado()&&!REV0)){sujo=true;agenda(300)}}
  catch(e){clearTimeout(seguranca);if(!aberto)abre();if(NUVEM&&e!==0){sujo=true;agenda(5000);estado('Não consegui abrir o progresso da sua conta agora. Vou tentar de novo.')}else{NUVEM=null;estado('Progresso salvo só neste navegador. Baixe uma cópia no fim da página inicial.')}}
})();
}
