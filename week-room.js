(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  const week = Number(params.get('w')) || 6;
  const unit = DraftingPairs[week];
  if (!unit) { document.querySelector('main').textContent = '6주부터 17주 사이의 수업을 선택하세요.'; return; }
  const get = id => document.getElementById(id);
  const text = (id, value) => { get(id).textContent = value; };
  const url = 'week-room.html?w=' + week;
  const model = draftingWeeks.demo[unit.source];
  const mainTitle = week + '주 · ' + unit.title;
  const makeButton = (name, action) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = name; b.onclick = action; return b;
  };
  const link = (id, href, label) => { get(id).href = href; if (label) text(id, label); };
  document.title = mainTitle + ' · 기초 제도';
  text('title', unit.title); text('week','기초 제도 · '+week+'주 · '+(week*2-1)+'·'+week*2+'차시');
  text('case',unit.case); text('opening',unit.first); text('question',unit.first);
  text('guide-demo', model.p); text('demo-text', model.p); text('oral',unit.first); text('reason',unit.orders[0][3]);
  const modelBox = document.createElement('template'); modelBox.innerHTML = model.html;
  const ref = modelBox.content.querySelector('.hd-ref'), example = modelBox.content.querySelector('.hd-ex');
  get('source').append(ref.cloneNode(true));
  get('worked').append(example.cloneNode(true));
  link('existing', unit.page+'?w='+week+'#slides');
  link('paper-link',url+'&paper=1'); link('back',url);
  link('exam-link',url+'&mode=assessment#exam');
  link('old-paper','handout/w'+String(unit.source).padStart(2,'0')+'.html');
  if(week<17) link('next','week-room.html?w='+(week+1),'다음 수업 · '+DraftingPairs[week+1].title);
  else link('next','index.html','학기 마무리 · 과목 홈으로');
  get('review').onclick=()=>{get('review-box').hidden=false;};
  get('explain').onclick=()=>{get('reason').hidden=false;};
  let round=0;
  const notes=[];
  function showOrder(){
    const [prompt,correct,other,reason]=unit.orders[round];
    text('roles', round===0?'첫 주문 · 가 출고 / 나 검토':'두 번째 주문 · 나 출고 / 가 검토');
    text('order',prompt); text('feedback',''); text('saved',''); get('basis').value='';
    get('record').hidden=true; get('swap').hidden=true; get('confirm').disabled=false; get('basis').disabled=false;
    const choices=(week+round)%2?[other,correct]:[correct,other];
    get('options').replaceChildren(...choices.map(choice=>makeButton(choice,()=>{
      if(choice!==correct){text('feedback','도면과 지시가 다릅니다. '+prompt+' 두 표시를 다시 대조하세요.');return;}
      get('options').querySelectorAll('button').forEach(b=>{b.disabled=true;});
      text('feedback','지시를 받았습니다. 검토자는 근거가 된 선·숫자·표제란을 짚어 주세요.');
      get('record').hidden=false;get('basis').focus();
    })));
  }
  get('confirm').onclick=()=>{
    const value=get('basis').value.trim();
    if(!value){text('saved','짝이 짚은 곳과 읽은 값을 한 줄 적으세요.');return;}
    notes.push(value);get('confirm').disabled=true;get('basis').disabled=true;text('saved','대조할 근거 · '+unit.orders[round][3]);
    if(round===0) get('swap').hidden=false;
    else {get('finish').hidden=false;get('history').replaceChildren(...notes.map(v=>{const li=document.createElement('li');li.textContent=v;return li;}));}
  };
  get('swap').onclick=()=>{round=1;showOrder();};showOrder();
  const [question,options,answer,explanation]=unit.exam;
  text('exam-q',question);let chosen;
  options.forEach((option,i)=>get('exam-choices').append(makeButton(option,()=>{
    chosen=i;get('exam-choices').querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
    get('solution').disabled=false;text('solution','풀이 보기');
  })));
  get('solution').onclick=()=>{
    text('exam-result',(chosen===answer?'맞았습니다. ':'다시 짚을 곳 · ')+options[answer]+' — '+explanation);
    get('solution').disabled=true;get('exam-choices').querySelectorAll('button').forEach(b=>b.disabled=true);
  };
  text('paper-title',mainTitle+' · '+unit.case);text('paper-question',unit.first);
  get('paper-source').append(ref.cloneNode(true));
  unit.orders.forEach(([prompt,correct,other],index)=>{
    const q=document.createElement('p'),line=document.createElement('div');
    const choices=(week+index)%2?[other,correct]:[correct,other];
    q.textContent=(index+1)+'차 주문 · '+prompt+'  □ '+choices.join('   □ ');
    line.className='write';line.textContent='검토자가 짚은 근거 ';get('paper-orders').append(q,line);
  });
  if(params.has('paper')) document.body.classList.add('paper-mode');
  if(params.get('mode')==='assessment'){
    ['guide','lesson','practice'].forEach(id=>{get(id).hidden=true;});
    get('exam').hidden=false; document.querySelector('header nav').hidden=true; get('exam').scrollIntoView();
  } else if(location.hash) document.querySelector(location.hash==='#practice'?'#practice':'#lesson').scrollIntoView();
})();