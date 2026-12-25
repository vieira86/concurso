// Lê o formato das aulas:  "@ id | título | origem",  texto simples,  "?C item :: comentário"  ou  "?E ..."
const MATERIAS=[],AULAS={},ITENS={};
function MATERIA(id,nome,prova,txt){
  const m={id,nome,prova,aulas:[]};MATERIAS.push(m);
  for(const bloco of txt.split(/^@ /m).slice(1)){
    const [cab,...ls]=bloco.split('\n'),[aid,t,origem]=cab.split(' | ').map(s=>s.trim());
    const a={id:aid,t,origem,mat:m,itens:[],corpo:[]};
    for(const l of ls){const q=l.match(/^\?([CE]) (.*?) :: (.*)$/);
      if(q){const i={id:aid+'-'+a.itens.length,g:q[1],p:q[2],c:q[3],aula:a};a.itens.push(i);ITENS[i.id]=i}else a.corpo.push(l)}
    m.aulas.push(a);AULAS[aid]=a;
  }
}
const inl=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/(^|[\s("“;,>])\*([^\s*][^*]*?)\*(?=[\s).,;:!?"”<]|$)/g,'$1<em>$2</em>').replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
function render(ls){let h='',modo='',n=0;const fecha=()=>{h+=({ul:'</ul>',ol:'</ol>',tb:'</tbody></table></div>'})[modo]||'';modo=''};const abre=(m,t)=>{if(modo!==m){fecha();h+=t;modo=m}};
  for(const l of ls){if(!l.trim()){fecha();continue}
    if(l[0]==='|'){const c=l.replace(/^\||\|\s*$/g,'').split('|').map(x=>inl(x.trim()));
      if(modo!=='tb'){fecha();h+='<div class="scroll"><table><thead><tr>'+c.map(x=>`<th>${x}</th>`).join('')+'</tr></thead><tbody>';modo='tb'}else h+='<tr>'+c.map(x=>`<td>${x}</td>`).join('')+'</tr>'}
    else if(l.startsWith('- ')){abre('ul','<ul>');h+=`<li>${inl(l.slice(2))}</li>`}
    else if(/^\d+\. /.test(l)){abre('ol','<ol>');for(const x of l.split(/(?:^|\s)\d+\. /).filter(Boolean))h+=`<li>${inl(x)}</li>`}
    else{fecha();if(l.startsWith('## '))h+=`<h3 id="s${++n}">${inl(l.slice(3))}</h3>`;else if(l.startsWith('> '))h+=`<div class="alerta"><strong>Atenção ao item.</strong> ${inl(l.slice(2))}</div>`;else h+=`<p>${inl(l)}</p>`}
  }fecha();return h}
