/* Efeitos das páginas de serviço (mesmo estilo da página principal) */
(function(){
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;

/* seta no botão secundário do topo */
document.querySelectorAll('.top .cta .btn.gh').forEach(b=>{
 b.insertAdjacentHTML('beforeend','<svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>');
});

/* botões "atraídos" pelo mouse */
const mags=[...document.querySelectorAll('.top .cta .btn.pri,.side .card .btn.pri,.cta2 .btn.pri')];
mags.forEach(b=>{const s=document.createElement('span');s.className='mt';while(b.firstChild)s.appendChild(b.firstChild);b.appendChild(s)});
if(fine&&!rm){
 const c=(v,m)=>Math.max(-m,Math.min(m,v));
 const rs=b=>{b.classList.remove('on');b.style.transform='';b.firstChild.style.transform=''};
 document.addEventListener('pointermove',e=>{mags.forEach(b=>{const r=b.getBoundingClientRect(),x=e.clientX-(r.left+r.width/2),y=e.clientY-(r.top+r.height/2);
  const d=Math.hypot(Math.max(0,Math.abs(x)-r.width/2),Math.max(0,Math.abs(y)-r.height/2));
  if(d<90){b.classList.add('on');b.style.transform=`translate(${c(x*.12,6)}px,${c(y*.2,6)}px)`;b.firstChild.style.transform=`translate(${c(x*.06,4)}px,${c(y*.08,3)}px)`}else if(b.classList.contains('on'))rs(b)})},{passive:true});
}

/* passo a passo em cartões coloridos com linha pontilhada */
const cols=[['#e4f1fd','#c9e2f8'],['#fff3df','#fde0b4'],['#e6f8ea','#c4ecce'],['#fdeaf1','#f8d0de'],['#eef0fb','#dde1f6'],['#fff8dc','#fbeaa8']];
const emoT={'Visita e diagnóstico':'🔎','Plano de adequação':'🗺️','Documentos':'📝','Acompanhamento até a liberação':'🚀','Diagnóstico e escolha da esfera':'🔎','Projeto técnico':'📐','Registro de produtos e rótulos':'🏷️','Programas de autocontrole':'📊','Vistoria e responsabilidade técnica':'🏅','Leitura do auto':'📄','Análise técnica':'🔬','Provas e correções':'📸','Defesa escrita':'⚖️','Regularização':'✅','Visita e levantamento':'🔎','Redação':'✍️','Implantação':'🧑‍🍳','Revisão periódica':'🔄','Envio do rótulo e da receita':'📨','Tabela nutricional':'🧮','Revisão completa':'🧐','Conferência final':'🖨️','Conversa inicial':'💬','Conteúdo sob medida':'✂️','Treinamento no local':'👩‍🏫','Certificado':'🎓','Entendimento da demanda':'💬','Visita técnica':'🔎','Análise e fundamentação':'📚','Entrega do documento':'📑','Conversa e visita':'🤝','Plano de trabalho':'🗓️','Formulação e padronização':'🧪','Acompanhamento contínuo':'🔄'},emoF=['🔎','📝','🚀','✅','🎯','📌'];
document.querySelectorAll('ol.steps').forEach(ol=>{
 ol.classList.add('fx');
 [...ol.children].forEach((li,i)=>{const [a,b]=cols[i%cols.length];li.style.setProperty('--c1',a);li.style.setProperty('--c2',b);
  const t=(li.querySelector('b')||li).textContent.trim();const e=emoT[t]||emoF[i%emoF.length];
  const box=li.querySelector('div')||li;
  box.insertAdjacentHTML('afterbegin',`<span class="fx-e" aria-hidden="true">${e}</span><small>Passo ${String(i+1).padStart(2,'0')}</small>`)});
 const host=ol.parentNode;host.classList.add('fx-steps-wrap');
 const colsEl=host.closest('.cols');if(colsEl){const w=document.createElement('div');w.className='wrap fx-wrap';w.appendChild(host);colsEl.parentNode.insertBefore(w,colsEl.nextSibling)}
 ol.style.setProperty('--n',ol.children.length);
 /* celular: arrasta com o dedo e passa sozinho */
 const mob=matchMedia('(max-width:760px)');let idle=0,tm=null;
 const glide=to=>{const from=ol.scrollLeft,t0=performance.now(),D=700;ol.style.scrollSnapType='none';const st=n=>{const k=Math.min(1,(n-t0)/D),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;ol.scrollLeft=from+(to-from)*e;if(k<1)requestAnimationFrame(st);else ol.style.scrollSnapType=''};requestAnimationFrame(st)};
 const nextCard=()=>{if(!mob.matches||over||Date.now()<idle||document.hidden)return;const lis=[...ol.children],b=lis[0].offsetLeft,x=ol.scrollLeft;let i=lis.findIndex(li=>li.offsetLeft-b>x+10);if(i<0||x+ol.clientWidth>=ol.scrollWidth-4)i=0;glide(lis[i].offsetLeft-b)};
 ['touchstart','pointerdown','wheel'].forEach(ev=>ol.addEventListener(ev,()=>{idle=Date.now()+6000},{passive:true}));
 let over=false;ol.addEventListener('mouseenter',()=>over=true);ol.addEventListener('mouseleave',()=>{over=false;idle=Date.now()+1500});
 if(!rm)tm=setInterval(nextCard,3000);
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','fx-line');svg.setAttribute('viewBox','0 0 2000 220');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');
 svg.innerHTML='<path d="M-40 110 C 60 40, 160 40, 260 110 S 460 180, 560 110 S 760 40, 860 110 S 1060 180, 1160 110 S 1360 40, 1460 110 S 1660 180, 1760 110 S 1960 40, 2060 110"/>';
 host.insertBefore(svg,ol);
 const place=()=>{svg.style.top=(ol.offsetTop+ol.offsetHeight/2-100)+'px';const hr=host.getBoundingClientRect();svg.style.left=(-hr.left)+'px';svg.style.width=document.documentElement.clientWidth+'px'};
 place();addEventListener('resize',place);addEventListener('load',place);
 if('IntersectionObserver' in window&&!rm){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){ol.classList.add('in');io.disconnect();setTimeout(place,900);setTimeout(()=>ol.classList.add('done'),1700)}}),{threshold:.15});io.observe(ol)}else ol.classList.add('in','done');
});
/* Outros serviços: vitrine com fotos */
const SV={'/alvara-sanitario/':['servico-alvara-card','🏪'],'/selo-de-inspecao/':['servico-selo-card','🥩'],'/defesa-auto-de-infracao/':['servico-defesa','⚖️'],'/boas-praticas-pops-appcc/':['servico-boas-praticas','📋'],'/rotulagem-de-alimentos/':['servico-rotulagem-card','🏷️'],'/treinamento-boas-praticas/':['servico-treinamento','👩‍🍳'],'/laudos-e-pareceres/':['laudos-card','🔬'],'/responsavel-tecnico/':['industria','🧪']};
document.querySelectorAll('.more .grid').forEach(g=>{
 const as=[...g.querySelectorAll('a')];g.classList.add('fxs');g.style.setProperty('--n',as.length);
 as.forEach(a=>{const s=SV[a.getAttribute('href')];if(!s)return;a.style.setProperty('--img',`url(/img/${s[0]}.jpg)`);a.insertAdjacentHTML('afterbegin',`<span class="fxs-e" aria-hidden="true">${s[1]}</span>`)});
 if('IntersectionObserver' in window&&!rm){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){g.classList.add('in');io.disconnect()}}),{threshold:.15});io.observe(g)}else g.classList.add('in');
 /* celular: passa sozinho, para quando a pessoa arrasta */
 const mob=matchMedia('(max-width:1000px)');let idle=0;
 ['touchstart','pointerdown','wheel'].forEach(ev=>g.addEventListener(ev,()=>{idle=Date.now()+6000},{passive:true}));
 if(!rm)setInterval(()=>{if(!mob.matches||Date.now()<idle||document.hidden)return;const b=as[0].offsetLeft,x=g.scrollLeft;let i=as.findIndex(a=>a.offsetLeft-b>x+10);if(i<0||x+g.clientWidth>=g.scrollWidth-4)i=0;const from=x,to=as[i].offsetLeft-b,t0=performance.now();g.style.scrollSnapType='none';const st=n=>{const k=Math.min(1,(n-t0)/700),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;g.scrollLeft=from+(to-from)*e;if(k<1)requestAnimationFrame(st);else g.style.scrollSnapType=''};requestAnimationFrame(st)},3000);
});
/* seta no botão da chamada final */
document.querySelectorAll('.cta2 .btn.pri .mt').forEach(m=>m.insertAdjacentHTML('beforeend','<svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'));
/* emoji que muda ao lado dos títulos (igual à página principal) */
const EM={
 'alvara-sanitario':{t1:['🏪','📜','✅','🍽️','🥖'],s1:['🍔','🥖','🥩','🛒','🏭'],s2:['🔦','🧼','🌡️','📋','🐀'],s3:['🔎','🗺️','📝','🚀'],'t-faq':['💡','🙋','❓'],'t-cta':['🕵️','✅','🏆']},
 'selo-de-inspecao':{t1:['🥩','🧀','🥚','🍯','🐟','🌭'],s1:['🐄','🐔','🐝','🐟','🐖'],s2:['🏘️','🗺️','🇧🇷','🌎'],s3:['🔎','📐','🏷️','✅'],'t-faq':['💡','🙋','❓'],'t-cta':['🚚','🏅','🎉']},
 'defesa-auto-de-infracao':{t1:['⚖️','📄','🛡️','✍️'],s1:['⏱️','📅','🧘','📞'],s2:['🔍','📑','⚖️','✍️'],s3:['📝','👀','📬'],'t-faq':['💡','🙋','❓'],'t-cta':['🧐','💸','🛑']},
 'boas-praticas-pops-appcc':{t1:['📋','🧼','🧤','🌡️','✅'],s1:['📘','🧽','🎯'],s2:['🏛️','📜','🔍'],s3:['👀','✍️','🧑‍🍳','✅'],'t-faq':['💡','🙋','❓'],'t-cta':['🤔','📖','✅']},
 'rotulagem-de-alimentos':{t1:['🏷️','🔍','🥫','📊'],s1:['⚠️','🔎','💸'],s2:['🏷️','📏','🥜','🔍'],s3:['📚','🏛️','📜'],s4:['💬','🔎','✅'],'t-faq':['💡','🙋','❓'],'t-cta':['🖨️','🛑','✅']},
 'treinamento-boas-praticas':{t1:['👩‍🍳','🧼','🧤','🎓','🧑‍🍳'],s1:['🦠','🛡️','💪'],s2:['🧼','🌡️','🧤','🧽','🐀'],s3:['🏫','🧑‍🏫','📍'],s4:['📅','🎓','📜'],'t-faq':['💡','🙋','❓'],'t-cta':['👀','🕵️','✅']},
 'laudos-e-pareceres':{t1:['📑','🔬','🖊️','📊'],s1:['🏛️','🤝','🏗️','📈'],s2:['📝','📸','📋','✅'],s3:['💬','🔎','📚','📑'],'t-faq':['💡','🙋','❓'],'t-cta':['📨','🏛️','✅']},
 'responsavel-tecnico':{t1:['🧪','🏭','🥫','🧑‍🔬'],s1:['🏅','📜','🏭'],s2:['🧪','📋','🗓️','🏷️'],s3:['🤝','🗓️','🧪','🔄'],'t-faq':['💡','🙋','❓'],'t-cta':['💡','🚀','🥫']}
};
const pg=location.pathname.split('/').filter(Boolean)[0],sets=EM[pg];
if(sets){const all=[];Object.keys(sets).forEach(id=>{const h=document.getElementById(id);if(!h)return;const s=document.createElement('span');s.className='emo';s.setAttribute('aria-hidden','true');s.textContent=sets[id][0];h.appendChild(s);all.push({s,l:sets[id],i:0})});
 if(!rm)setInterval(()=>{if(document.hidden)return;all.forEach((o,k)=>setTimeout(()=>{o.i=(o.i+1)%o.l.length;o.s.textContent=o.l[o.i];o.s.classList.remove('flip');void o.s.offsetWidth;o.s.classList.add('flip')},k*60))},2400)}
})();