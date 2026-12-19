import { books, route, further } from './books.js';
import { quizzes, score } from './quiz.js';
import { legal } from './legal.js';
import { glossary } from './glossary.js';

const paths = {
  home:'<path d="m3 10 9-7 9 7v10h-6v-7H9v7H3z"/>',
  reading:'<path d="M4 5c4-1 6 0 8 2 2-2 4-3 8-2v14c-4-1-6 0-8 2-2-2-4-3-8-2zM12 7v14"/>',
  bible:'<path d="M6 3h13v17H7a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2zM4 17c0-2 1-3 3-3h12M12 6v6m-3-3h6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h2m4 0h2"/>',
  chart:'<path d="M4 20h16M7 16v-5m5 5V6m5 10V9"/>',
  bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
  profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3-8 8-8s8 3 8 8"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  moon:'<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  chevron:'<path d="m9 18 6-6-6-6"/>',
  search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>'
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
const pages = [
  ['inicio','Início','home'],['leitura','Minha leitura','reading'],['biblia','Bíblia digital','bible'],
  ['cronograma','Cronograma','calendar'],['progresso','Meu progresso','chart'],
  ['favoritos','Favoritos','bookmark'],['perfil','Perfil','profile']
];
const content = document.querySelector('#content');
const nav = document.querySelector('#navigation');
const sidebar = document.querySelector('#sidebar');
document.querySelector('.skip-link').onclick=e=>{ e.preventDefault(); content.focus(); };
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem('hm:'+key)) ?? fallback; } catch { return fallback; } };
const save = (key, value) => { try { localStorage.setItem('hm:'+key, JSON.stringify(value)); return true; } catch { return false; } };
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function loadText(id) {
  if (window.__BIBLE__) return {ok:true,json:async()=>window.__BIBLE__[id-1]};
  return fetch(new URL('./text/'+id+'.json',document.baseURI));
}
let theme = read('theme','system');
function applyTheme() {
  document.documentElement.dataset.theme = theme === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : theme;
  document.querySelector('#theme').innerHTML = icon(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon');
}
applyTheme();
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
document.querySelector('#theme').onclick = () => { theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; save('theme',theme); applyTheme(); };
document.querySelector('#menu-toggle').onclick = e => {
  const open = sidebar.classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded',String(open));
  sidebar.inert=matchMedia('(max-width:760px)').matches && !open;
};
const mobileMenu=matchMedia('(max-width:760px)');
function closeMenu() {
  sidebar.classList.remove('open');
  sidebar.inert=mobileMenu.matches;
  document.querySelector('#menu-toggle').setAttribute('aria-expanded','false');
}
mobileMenu.addEventListener('change',closeMenu);
document.addEventListener('keydown',e=>{
  if (e.key==='Escape' && sidebar.classList.contains('open')) {
    closeMenu(); document.querySelector('#menu-toggle').focus();
  }
});
function home() {
  const last=read('last',null);
  const current=last && books.find(b=>b.id===Number(last.id));
  const chapter=current ? Math.max(1,Math.min(current.chapters,Number(last.ch)||1)) : 1;
  const records=readingRecords();
  const count=current ? Object.keys(records).filter(k=>Number(k.split(':')[0])===current.id).length : 0;
  content.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <h1>HOLY MARKER</h1>
        <h2>Se você quer começar a estudar a Bíblia, comece por aqui.</h2>
        <p>Um espaço tranquilo para ler, compreender e aprofundar seu conhecimento da Palavra.</p>
        <div class="hero-actions">
          <a class="button primary" href="${current?'#leitura/'+current.id+'/'+chapter:'#leitura'}">${current?'Retomar leitura':'Começar a leitura'} ${icon('arrow')}</a>
          <button class="button secondary" id="explore">Conhecer a plataforma</button>
        </div>
      </div>
      <div class="hero-art" role="img" aria-label="Ilustração de uma Bíblia aberta diante de montanhas ao amanhecer"></div>
    </section>
    ${current ? `<section class="resume-strip" aria-label="Continuar estudo">
      <div class="resume-icon">${icon('reading')}</div>
      <div class="resume-info"><span>Última leitura</span><h2>${current.name} ${chapter}</h2></div>
      <div class="resume-progress"><span>${count} de ${current.chapters} capítulos lidos</span><progress value="${count}" max="${current.chapters}"></progress></div>
      <a class="button primary" href="#leitura/${current.id}/${chapter}">Continuar ${icon('arrow')}</a>
    </section>` : ''}
    <div class="home-grid"><section class="path-section" id="caminho">
      <div class="section-heading">
        <div><h2>Seu caminho pela Palavra.</h2><p>Uma sequência sugerida para começar seus estudos bíblicos.</p></div>
        <a class="text-link" href="#cronograma">Ver cronograma ${icon('arrow')}</a>
      </div>
      <div class="path-list">${route.slice(0,3).map(([id,reason],i) => {
        const book = books[id-1];
        return `<a class="path-row" href="#leitura/${id}"><span class="book-tile tile-${i}"><span>${String(i+1).padStart(2,'0')}</span></span>
          <span class="row-title"><strong>${book.name}</strong><small>${reason}</small></span>
          <span class="chapter-count">${book.chapters} capítulos</span><span class="row-arrow">${icon('chevron')}</span></a>`;
      }).join('')}</div>
    </section>
    <aside class="verse-feature"><div class="verse-ornament" aria-hidden="true">“</div><div class="verse-label">${icon('reading')} Versículo para refletir</div>
      <blockquote><p>“A tua palavra é uma lampada para os meus pés e uma luz para o meu caminho.”</p><cite>Salmos 119:105 <span>· Almeida 1911</span></cite></blockquote>
      <a href="#biblia/19/119/105" class="verse-link">Abrir passagem ${icon('arrow')}</a>
    </aside></div>
    <section class="platform-section" id="plataforma">
      <h2>Um espaço para estudar com calma.</h2>
      <p>Explore os livros bíblicos, escolha seu caminho de leitura e organize suas reflexões no seu ritmo.</p>
      <a class="text-link" href="#biblia">Explorar a Bíblia digital ${icon('arrow')}</a>
      <a class="text-link" href="#glossario">Consultar glossário ${icon('arrow')}</a>
    </section>`;
  document.querySelector('#explore').onclick = () => document.querySelector('#plataforma').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
    }),{threshold:.08});
    content.querySelectorAll('.path-section,.verse-quote,.platform-section').forEach(el=>{ el.classList.add('reveal'); observer.observe(el); });
  }
}
function heading(title, subtitle) { return `<div class="page-heading"><h1>${title}</h1><p>${subtitle}</p></div>`; }
function readingRecords() {
  return {...read('complete',{}),...read('read-chapters',{})};
}
function nextReference(book,ch) {
  if (ch<book.chapters) return [book.id,ch+1];
  const order=[...route,...further].map(([id])=>id);
  const next=order[order.indexOf(book.id)+1];
  return next ? [next,1] : null;
}
function studySummary(book,ch) {
  const records=readingRecords();
  const count=Object.keys(records).filter(key=>Number(key.split(':')[0])===book.id).length;
  const next=nextReference(book,ch), nextBook=next && books[next[0]-1];
  return `<aside class="study-sidebar" aria-label="Resumo do estudo">
    <div class="study-summary">
      <div class="summary-icon">${icon('reading')}</div>
      <h2>Seu estudo</h2>
      <p>${book.name} · capítulo ${ch}</p>
      <div class="summary-progress"><span>Leitura do livro</span><strong>${Math.round(count/book.chapters*100)}%</strong></div>
      <progress value="${count}" max="${book.chapters}" aria-label="Capítulos lidos de ${book.name}"></progress>
      <small>${count} de ${book.chapters} capítulos lidos</small>
      <div class="summary-divider"></div>
      <span class="summary-caption">Capítulo atual</span>
      <strong class="summary-current">${book.name} ${ch}</strong>
      ${next ? `<a class="summary-next" href="#leitura/${next[0]}/${next[1]}"><span><small>Próxima leitura</small><strong>${nextBook.name} ${next[1]}</strong></span>${icon('arrow')}</a>` : ''}
    </div>
    <p class="study-local">Seu progresso é salvo neste navegador.</p>
  </aside>`;
}
function glossaryPage() {
  content.innerHTML=heading('Glossário bíblico','Termos para acompanhar sua leitura.')+
    `<div class="panel">${glossary.map(([term,definition,ref])=>`<div class="glossary-entry"><h2>${term}</h2><p>${definition}</p><small>Referência bíblica · ${ref}</small></div>`).join('')}</div>`;
}
function searchPanel() {
  return `<details class="search-panel"><summary>Pesquisar na Bíblia</summary>
    <form id="search-form"><label>Palavra, expressão ou referência<input id="search-input" required minlength="2" placeholder="Ex. caminho ou João 3:16"></label>
    <button class="button primary">Pesquisar</button></form><div id="search-results" role="status"></div></details>`;
}
const fold = s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let searchCache;
function bindSearch() {
  const form=document.querySelector('#search-form');
  if (!form) return;
  form.onsubmit=async e=>{
    e.preventDefault();
    const query=document.querySelector('#search-input').value.trim(), out=document.querySelector('#search-results');
    if (query.length<2) return;
    const ref=fold(query).match(/^(.+?)\s+(\d+)(?::(\d+))?$/);
    if (ref) {
      const b=books.find(b=>fold(b.name)===ref[1]), ch=Number(ref[2]), v=Number(ref[3]||1);
      if (b && ch>=1 && ch<=b.chapters) { out.innerHTML=`<a class="text-link" href="#biblia/${b.id}/${ch}/${v}">Abrir ${b.name} ${ch}${ref[3]?':'+v:''}</a>`; return; }
    }
    out.textContent='Pesquisando na tradução Almeida 1911…';
    try {
      if (!searchCache) {
        searchCache=(async()=>{
          const data=[];
          for (let i=0;i<books.length;i+=6) {
            const part=await Promise.all(books.slice(i,i+6).map(async b=>{
              const r=await loadText(b.id); if (!r.ok) throw new Error();
              return [b,await r.json()];
            }));
            data.push(...part);
          }
          return data;
        })();
      }
      const data=await searchCache, results=[];
      for (const [b,chapters] of data) chapters.forEach((vs,c)=>vs.forEach((v,i)=>{
        if (results.length<100 && fold(v).includes(fold(query))) results.push(`<a class="search-result" href="#biblia/${b.id}/${c+1}/${i+1}"><strong>${b.name} ${c+1}:${i+1}</strong><span>${escape(v)}</span></a>`);
      }));
      out.innerHTML=results.join('') || 'Nenhum resultado encontrado.';
    } catch { searchCache=null; out.textContent='Não foi possível pesquisar. Tente novamente.'; }
  };
}
async function library(mode, id, chapter, verseNumber) {
  const book = books.find(b => b.id === Number(id)) || books[40];
  const ch = Math.min(book.chapters,Math.max(1,Number(chapter)||1));
  const last = mode === 'biblia' ? 'biblia' : 'leitura';
  content.innerHTML = heading(mode === 'biblia' ? 'Bíblia digital' : 'Minha leitura',mode==='biblia'?'Explore as Escrituras no seu ritmo.':'Continue seu estudo e acompanhe cada capítulo.') + (mode==='biblia'?searchPanel():'') + `
    <div class="reader-layout ${mode==='leitura'?'with-summary':''}"><div class="panel reader-panel">
      <div class="field-grid">
        <label>Livro<select id="book-select">${['Antigo Testamento','Novo Testamento'].map(t => `<optgroup label="${t}">${books.filter(b=>b.testament===t).map(b=>`<option value="${b.id}" ${b.id===book.id?'selected':''}>${b.name}</option>`).join('')}</optgroup>`).join('')}</select></label>
        <label>Capítulo<select id="chapter-select">${Array.from({length:book.chapters},(_,i)=>`<option ${i+1===ch?'selected':''}>${i+1}</option>`).join('')}</select></label>
      </div>
      <div class="reading-title"><span>${book.testament}</span><h2>${book.name} ${ch}</h2><p>${book.chapters} capítulos neste livro.</p></div>
      <div class="reader-tools"><span>Almeida 1911</span><button class="button secondary" id="font-minus" aria-label="Diminuir fonte">A−</button><button class="button secondary" id="font-plus" aria-label="Aumentar fonte">A+</button></div>
      <progress class="reading-meter" id="reading-meter" value="0" max="100" aria-label="Posição de leitura no capítulo"></progress>
      <div id="verses" class="verses" aria-live="polite">Carregando capítulo…</div>
      <div class="inline-actions">
        <button class="button secondary" id="prev" ${ch===1?'disabled':''}>Anterior</button>
        <button class="button secondary" id="next" ${ch===book.chapters?'disabled':''}>Próximo</button>
        <button class="button secondary" id="mark">Salvar referência</button>
        <button class="button secondary" id="copy-ref">Copiar referência</button>
      </div>
      <label class="note-label">Reflexão pessoal<textarea id="note" rows="4" placeholder="Escreva sua reflexão sobre este capítulo…">${escape(read('notes',{})[book.id+':'+ch]||'')}</textarea></label>
      <p class="autosave-hint" id="autosave-status" role="status">Suas reflexões são salvas automaticamente neste navegador.</p>
      <button class="button primary" id="save-note">Salvar reflexão neste dispositivo</button><span id="feedback" role="status"></span>
      <div id="study"></div>
    </div>${mode==='leitura'?studySummary(book,ch):''}</div>`;
  const go = (b,c) => { location.hash = `${last}/${b}/${c}`; };
  bindSearch();
  document.querySelector('#book-select').onchange = e => go(e.target.value,1);
  document.querySelector('#chapter-select').onchange = e => go(book.id,e.target.value);
  document.querySelector('#prev').onclick = () => go(book.id,ch-1);
  document.querySelector('#next').onclick = () => go(book.id,ch+1);
  document.querySelector('#copy-ref').onclick = async () => {
    const ref=book.name+' '+ch;
    try { await navigator.clipboard.writeText(ref); feedback.textContent='Referência copiada.'; }
    catch { feedback.textContent='Referência: '+ref; }
  };
  if (mode==='leitura') save('last',{id:book.id,ch});
  const feedback = document.querySelector('#feedback');
  document.querySelector('#mark').onclick = () => {
    const marks = read('marks',[]), key = book.id+':'+ch;
    if (!marks.includes(key)) marks.push(key);
    save('marks',marks); feedback.textContent = 'Referência salva neste dispositivo.';
  };
  const note=document.querySelector('#note'), autosave=document.querySelector('#autosave-status');
  const saveNote=()=>{
    const notes=read('notes',{}); notes[book.id+':'+ch]=note.value;
    const saved=save('notes',notes);
    autosave.textContent=saved?'Reflexão salva neste navegador.':'Não foi possível salvar neste navegador.';
    return saved;
  };
  note.addEventListener('input',saveNote);
  document.querySelector('#save-note').onclick=()=>{
    feedback.textContent=saveNote()?'Reflexão salva neste dispositivo.':'Salvamento indisponível.';
  };
  const savedSize=Number(read('font-size',23));
  let size=Number.isFinite(savedSize) ? Math.min(32,Math.max(16,savedSize)) : 23;
  const setSize = () => { document.querySelector('#verses').style.fontSize = size+'px'; save('font-size',size); };
  setSize();
  document.querySelector('#font-minus').onclick = () => { size=Math.max(16,size-2); setSize(); };
  document.querySelector('#font-plus').onclick = () => { size=Math.min(32,size+2); setSize(); };
  const verses = document.querySelector('#verses');
  const meter=document.querySelector('#reading-meter');
  const updateMeter=()=>{
    if (!meter.isConnected) { window.removeEventListener('scroll',updateMeter); return; }
    const rect=verses.getBoundingClientRect();
    meter.value=Math.max(0,Math.min(100,100*(window.innerHeight-rect.top)/Math.max(1,rect.height)));
  };
  window.addEventListener('scroll',updateMeter,{passive:true});
  try {
    const response = await loadText(book.id);
    if (!response.ok) throw new Error('Falha ao carregar');
    const chapters = await response.json();
    if (!verses.isConnected) return;
    const text = chapters[ch-1];
    if (!text?.length) throw new Error('Capítulo indisponível');
    verses.innerHTML = text.map((v,i)=>`<div class="verse" id="verse-${i+1}"><span><sup>${i+1}</sup> ${escape(v)}</span><button class="verse-save" data-verse="${i+1}" aria-label="Salvar versículo ${i+1}" title="Salvar versículo">${icon('bookmark')}</button></div>`).join('');
    if (verseNumber) document.getElementById('verse-'+Number(verseNumber))?.scrollIntoView({block:'center'});
    updateMeter();
    verses.querySelectorAll('[data-verse]').forEach(btn=>btn.onclick=()=>{
      const marks=read('marks',[]), key=book.id+':'+ch+':'+btn.dataset.verse;
      if (!marks.includes(key)) marks.push(key);
      save('marks',marks); btn.classList.add('saved'); feedback.textContent='Versículo salvo neste dispositivo.';
    });
    const study = document.querySelector('#study'), quiz=quizzes[book.id+':'+ch];
    if (mode==='leitura') {
      const key=book.id+':'+ch, isRead=Boolean(readingRecords()[key]);
      study.innerHTML=`<div class="study-box"><h2>Concluir a leitura</h2>
        <p>Confirme quando terminar de ler o capítulo.</p>
        <button class="button ${isRead?'secondary':'primary'}" id="confirm-read" ${isRead?'disabled':''}>${isRead?'Leitura registrada':'Confirmar leitura'}</button>
        ${quiz?'<button class="button secondary" id="start-quiz" '+(isRead?'':'disabled')+'>Verificar o que aprendi</button>':'<p class="notice">O questionário deste capítulo está em preparação.</p>'}
        <div id="quiz-area"></div></div>`;
      document.querySelector('#confirm-read').onclick=()=>{
        const records=read('read-chapters',{}); records[key]=new Date().toISOString(); save('read-chapters',records);
        const button=document.querySelector('#confirm-read'); button.textContent='Leitura registrada'; button.disabled=true;
        if (quiz) document.querySelector('#start-quiz').disabled=false;
        document.querySelector('.study-sidebar').outerHTML=studySummary(book,ch);
      };
      if (quiz) document.querySelector('#start-quiz').onclick=()=>runQuiz(quiz,book.id,ch,document.querySelector('#quiz-area'));
    }
  } catch {
    if (verses.isConnected) verses.textContent='Não foi possível carregar o capítulo. Tente novamente.';
  }
}
function runQuiz(quiz, book, chapter, target) {
  quiz=quiz.map(q=>{
    const choices=q.options.map((text,i)=>({text,correct:i===q.answer}));
    for (let i=choices.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1)); [choices[i],choices[j]]=[choices[j],choices[i]];
    }
    return {...q,options:choices.map(c=>c.text),answer:choices.findIndex(c=>c.correct)};
  });
  const answers=[]; let index=0;
  function show() {
    const q=quiz[index];
    target.innerHTML=`<div class="study-box"><p>Questão ${index+1} de 5</p><progress value="${index}" max="5"></progress><h2>${q.q}</h2>
      <form id="quiz-form">${q.options.map((o,i)=>`<label class="check-label"><input required type="radio" name="answer" value="${i}"> ${o}</label>`).join('')}
      <button class="button primary">Continuar</button></form></div>`;
    target.scrollIntoView({block:'center'});
    target.querySelector('form').onsubmit=e=>{
      e.preventDefault(); answers.push(Number(new FormData(e.currentTarget).get('answer')));
      if (++index<5) show(); else finish();
    };
  }
  function finish() {
    const hits=score(quiz,answers), key=book+':'+chapter;
    const attempts=read('attempts',{}); attempts[key]={hits,date:new Date().toISOString()}; save('attempts',attempts);
    if (hits>=3) { const complete=read('complete',{}); complete[key] ??= new Date().toISOString(); save('complete',complete); }
    const result=['Recomendamos uma nova leitura','Recomendamos uma nova leitura','Recomendamos uma nova leitura','Bom progresso','Muito bom','Excelente compreensão'][hits];
    target.innerHTML=`<div class="study-box"><h2>${hits} de 5 acertos</h2><strong>${result}</strong><p>${hits>=3?'Seu estudo foi registrado neste dispositivo. Continue no seu ritmo.':'Que tal voltar ao capítulo e ler novamente com calma? Você não precisa ter pressa. O importante é compreender a Palavra.'}</p>
      ${quiz.map((q,i)=>`<details><summary>${i+1}. ${q.q}</summary><p>Resposta correta · ${q.options[q.answer]}</p><p>${q.explanation} <small>${q.ref} · Almeida 1911</small></p></details>`).join('')}
      <button class="button secondary" id="retry">Refazer questionário</button></div>`;
    target.querySelector('#retry').onclick=()=>{ answers.length=0; index=0; show(); };
  }
  show();
}
function schedule() {
  const ordered = [...route, ...further];
  content.innerHTML = heading('Seu caminho pela Palavra.','A ordem é uma sugestão pedagógica. Escolha livremente seu ritmo.') +
    `<div class="panel plan-settings">
      <h2>Seu ritmo de leitura</h2>
      <form id="plan-form">
        <div class="field-grid">
          <label>Livro escolhido<select id="plan-book"><option value="0">Sequência sugerida</option>${books.map(b=>`<option value="${b.id}">${b.name}</option>`).join('')}</select></label>
          <label>Meta opcional de capítulos<input id="plan-goal" type="number" min="1" max="150" placeholder="Sem meta"></label>
        </div>
        <fieldset><legend>Dias de leitura opcionais</legend><div class="days">${['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map((d,i)=>`<label class="check-label"><input type="checkbox" name="day" value="${i}">${d}</label>`).join('')}</div></fieldset>
        <button class="button primary">Salvar plano</button>
        <button class="button secondary" type="button" id="pause-plan"></button>
        <span id="plan-status" role="status"></span>
      </form>
    </div>` +
    `<div class="path-list study-timeline">${ordered.map(([id,reason],i)=>`<a class="path-row" href="#leitura/${id}/1"><span class="number">${String(i+1).padStart(2,'0')}</span><span class="row-title"><strong>${books[id-1].name}</strong><small>${reason}</small></span><span class="chapter-count">${books[id-1].chapters} capítulos</span><span class="row-arrow">${icon('chevron')}</span></a>`).join('')}</div>`;
  let plan=read('plan',{book:0,goal:'',days:[],paused:false});
  const form=document.querySelector('#plan-form'), pause=document.querySelector('#pause-plan'), status=document.querySelector('#plan-status');
  document.querySelector('#plan-book').value=String(plan.book);
  document.querySelector('#plan-goal').value=plan.goal;
  form.querySelectorAll('[name=day]').forEach(el=>el.checked=plan.days.includes(Number(el.value)));
  const update=()=>{ pause.textContent=plan.paused?'Retomar plano':'Pausar plano'; status.textContent=plan.paused?'Plano pausado.':''; };
  update();
  form.onsubmit=e=>{
    e.preventDefault(); plan={...plan,book:Number(document.querySelector('#plan-book').value),goal:document.querySelector('#plan-goal').value,days:[...new FormData(form).getAll('day')].map(Number)};
    save('plan',plan); status.textContent='Plano salvo neste dispositivo.';
  };
  pause.onclick=()=>{ plan.paused=!plan.paused; save('plan',plan); update(); if(!plan.paused) status.textContent='Plano retomado.'; };
}
function favorites() {
  const marks = read('marks',[]);
  content.innerHTML = heading('Favoritos','Referências salvas neste dispositivo.') + (marks.length ? `<div class="path-list">${marks.map(key=>{
    const [id,ch,v] = key.split(':').map(Number), b=books[id-1];
    return b ? `<div class="path-row"><a class="row-title" href="#biblia/${id}/${ch}/${v||1}"><strong>${b.name} ${ch}${v?':'+v:''}</strong></a><button class="button secondary" data-remove="${key}">Remover</button></div>` : '';
  }).join('')}</div>` : `<div class="panel"><p>Você ainda não salvou referências.</p><a class="button primary" href="#biblia">Explorar livros ${icon('arrow')}</a></div>`);
  content.querySelectorAll('[data-remove]').forEach(btn => btn.onclick = () => { save('marks',marks.filter(k=>k!==btn.dataset.remove)); favorites(); });
}
function profile() {
  content.innerHTML = heading('Perfil','Preferências deste dispositivo.') + `<div class="panel"><label>Tema<select id="theme-select"><option value="system">Seguir dispositivo</option><option value="light">Claro</option><option value="dark">Escuro</option></select></label><div class="notice">Contas e sincronização ainda não estão conectadas. Seus favoritos e reflexões ficam neste navegador.</div>
    <a class="text-link" href="#cookies">Gerenciar preferências de cookies</a></div>
    <section class="panel history"><h2>Transferir seus estudos</h2>
      <p>Exporte seus registros para continuar em outro dispositivo. O arquivo inclui suas reflexões pessoais. Guarde-o em um local privado.</p>
      <button class="button primary" id="export-data">Exportar registros</button>
      <label class="note-label">Importar arquivo de estudos<input type="file" id="import-data" accept=".json,application/json"></label>
      <p id="transfer-status" role="status"></p>
    </section>`;
  const select = document.querySelector('#theme-select'); select.value=theme;
  select.onchange = () => { theme=select.value; save('theme',theme); applyTheme(); };
  const keys=['complete','read-chapters','attempts','marks','notes','last','plan','theme','font-size'];
  const status=document.querySelector('#transfer-status');
  document.querySelector('#export-data').onclick=()=>{
    const data={format:'holy-marker-1',records:Object.fromEntries(keys.map(k=>[k,read(k,null)]))};
    const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
    const a=document.createElement('a'); a.href=url; a.download='holy-marker-estudos.json'; a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000); status.textContent='Arquivo preparado para download.';
  };
  document.querySelector('#import-data').onchange=async e=>{
    const file=e.target.files[0]; if (!file) return;
    try {
      if (file.size>5000000) throw new Error();
      const data=JSON.parse(await file.text());
      if (data.format!=='holy-marker-1' || !data.records || typeof data.records!=='object') throw new Error();
      for (const key of keys) {
        const incoming=data.records[key]; if (incoming==null) continue;
        const current=read(key,null);
        if (['complete','read-chapters','attempts','notes'].includes(key)) {
          if (typeof incoming==='object' && !Array.isArray(incoming)) {
            const valid=Object.fromEntries(Object.entries(incoming).filter(([k,v])=>{
              if (!/^\d+:\d+$/.test(k)) return false;
              const [id,ch]=k.split(':').map(Number), book=books[id-1];
              if (!book || ch<1 || ch>book.chapters) return false;
              if (key==='notes') return typeof v==='string';
              if (key==='attempts') return v && Number.isInteger(v.hits) && v.hits>=0 && v.hits<=5;
              return typeof v==='string' && Number.isFinite(Date.parse(v));
            }));
            save(key,{...valid,...(current||{})});
          }
        } else if (key==='marks' && Array.isArray(incoming)) {
          save(key,[...new Set([...(Array.isArray(current)?current:[]),...incoming.filter(k=>{
            if (typeof k!=='string'||!/^\d+:\d+(:\d+)?$/.test(k)) return false;
            const [id,ch,v]=k.split(':').map(Number), book=books[id-1];
            return book && ch>=1 && ch<=book.chapters && (v===undefined || v>=1);
          })])]);
        } else if (current===null) save(key,incoming);
      }
      status.textContent='Registros mesclados. Os dados locais existentes foram preservados.';
    } catch { status.textContent='Não foi possível importar este arquivo.'; }
    e.target.value='';
  };
}
function cookieChoices() {
  const choices=read('consent',{preferences:false,analytics:false,marketing:false});
  return `<section class="panel history"><h2>Gerenciar preferências</h2><p>Serviços de análise e marketing ainda não estão conectados. Suas escolhas podem ser alteradas a qualquer momento.</p>
    <form id="consent-form"><label class="check-label"><input type="checkbox" checked disabled> Essenciais</label>
    ${[['preferences','Preferências'],['analytics','Análise'],['marketing','Marketing']].map(([key,label])=>`<label class="check-label"><input type="checkbox" name="${key}" ${choices[key]?'checked':''}> ${label}</label>`).join('')}
    <button class="button primary">Salvar escolhas</button><button type="button" class="button secondary" id="reject-optional">Rejeitar opcionais</button><span id="consent-status" role="status"></span></form></section>`;
}
function bindConsent() {
  const form=document.querySelector('#consent-form');
  const persist=()=>{
    const data=new FormData(form);
    save('consent',{preferences:data.has('preferences'),analytics:data.has('analytics'),marketing:data.has('marketing')});
    document.querySelector('#consent-status').textContent='Escolhas salvas.';
  };
  form.onsubmit=e=>{e.preventDefault();persist();};
  document.querySelector('#reject-optional').onclick=()=>{form.querySelectorAll('input:not(:disabled)').forEach(el=>el.checked=false);persist();};
}
function progress() {
  const complete=readingRecords(), attempts=read('attempts',{});
  const entries=Object.entries(complete), started=new Set(entries.map(([key])=>Number(key.split(':')[0])));
  const days=new Set(entries.map(([,date])=>date.slice(0,10)));
  content.innerHTML=heading('Meu progresso','Cada capítulo compreendido é um passo a mais na sua jornada.')+
    `<div class="stats"><div><strong>${started.size}</strong><span>Livros iniciados</span></div><div><strong>${entries.length}</strong><span>Capítulos lidos</span></div><div><strong>${days.size}</strong><span>Dias de estudo registrados</span></div></div>
    <div class="panel"><h2>Conclusão por livro</h2>${[...started].map(id=>{
      const book=books[id-1], count=entries.filter(([key])=>Number(key.split(':')[0])===id).length;
      return `<div class="book-progress"><span>${book.name} · ${count}/${book.chapters}</span><progress value="${count}" max="${book.chapters}"></progress></div>`;
    }).join('') || '<p>O progresso por livro aparecerá após um estudo concluído.</p>'}</div>
    <div class="panel history"><h2>Histórico de estudos</h2>${entries.length ? entries.map(([key,date])=>{
      const [id,ch]=key.split(':').map(Number), b=books[id-1];
      return `<div class="path-row"><a class="row-title" href="#leitura/${id}/${ch}"><strong>${b.name} ${ch}</strong><small>${new Date(date).toLocaleDateString('pt-BR')}</small></a><span>${attempts[key] ? attempts[key].hits+'/5' : 'Sem quiz'}</span></div>`;
    }).join('') : '<p>Seus estudos concluídos aparecerão aqui.</p>'}
    <a class="button primary" href="#leitura">Abrir minha leitura</a></div>
    <div class="notice">Os registros desta versão ficam neste navegador.</div>`;
}
function render() {
  const [page='inicio',id,ch,verse] = location.hash.slice(1).split('/');
  const active = pages.find(p=>p[0]===page) || pages[0];
  nav.innerHTML = pages.map(([key,label,ico])=>`<a href="#${key}" class="nav-item ${key===active[0]?'active':''}" ${key===active[0]?'aria-current="page"':''}>${icon(ico)}<span>${label}</span></a>`).join('');
  document.querySelector('#crumb').textContent = legal[page]?.title || active[1];
  closeMenu();
  if (Object.hasOwn(legal,page)) {
    const doc=legal[page];
    content.innerHTML=heading(doc.title,'Documento preliminar para revisão antes da publicação.')+
      `<article class="panel legal-doc">${doc.paragraphs.map(p=>`<p>${p}</p>`).join('')}
      ${(doc.links||[]).map(([label,url])=>`<p><a class="text-link" href="${url}">${label}</a></p>`).join('')}</article>` + (page==='cookies'?cookieChoices():'');
    if (page==='cookies') bindConsent();
    window.scrollTo(0,0); return;
  }
  if (page==='glossario') {
    document.querySelector('#crumb').textContent='Glossário';
    glossaryPage(); window.scrollTo(0,0); return;
  }
  switch(active[0]) {
    case 'inicio': home(); break;
    case 'leitura': case 'biblia': {
      const plan=read('plan',{book:0,paused:false});
      const last=read('last',{id:!plan.paused && plan.book ? plan.book : 41,ch:1});
      library(active[0],id || (active[0]==='leitura'?last.id:41),ch || (id?1:active[0]==='leitura'?last.ch:1),verse); break;
    }
    case 'cronograma': schedule(); break;
    case 'favoritos': favorites(); break;
    case 'perfil': profile(); break;
    case 'progresso': progress(); break;
  }
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();
