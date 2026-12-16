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
  text('guide-demo', model.p); text('demo-text', model.p); text('oral',unit.first);
  const reviewReasons = {"6": "외형의 가로 90, 세로 50과 구멍 중심의 왼면 기준 30, 아랫면 기준 20, 지름 Ø10입니다. 복사 비율이 달라져도 가공할 실제 크기는 적힌 치수로 읽습니다.",
    "7": "보이는 윗모서리는 왼쪽 끝에서 오른쪽 끝까지 이어집니다. A 구간에서는 뒤쪽 홈의 숨은선과 겹치므로 보이는 외형선인 굵은 실선을 남깁니다.",
    "8": "두 치수 모두 왼면에서 구멍 중심까지 24 mm를 재고 있습니다. 치수 보조선의 시작과 끝이 같으므로 한 곳만 남깁니다.",
    "9": "바깥쪽 ①은 수나사 산봉우리가 만드는 바깥지름의 굵은 실선입니다. 그 안쪽 ②는 골지름을 나타내는 가는 실선입니다.",
    "10": "㉠ 평행 키입니다. 축의 키홈과 기어 보스의 키홈 사이에 걸쳐 회전력을 전달하므로 축이 돌 때 기어가 따라 돕니다.",
    "11": "○ 표시가 있는 두 외접 기어의 맞물림에서 회전 방향이 바뀝니다. 배치 가에서는 A와 B 사이 한 곳입니다. 같은 축의 두 기어 사이는 방향이 그대로입니다.",
    "12": "출력축 B의 기어와 롤러는 같은 축에 있어 같은 방향으로 돕니다. B가 반시계로 돌면 롤러도 반시계로 돌아 벨트 윗면은 왼쪽으로 갑니다.",
    "13": "예를 들어 ①에서 지수와 하은 모두 70 × 40 mm라고 읽었습니다. 평면도에서 가장 바깥쪽 가로 치수 70과 세로 치수 40을 확인합니다.",
    "14": "도면의 2×Ø7과 비교합니다. 2는 개수이고 Ø7은 지름 7 mm입니다. 두 구멍의 지름을 더해 한 구멍의 지름으로 쓰지 않습니다.",
    "15": "주문서와 표제란 모두 도번 GP-60이고 개정도 B로 같습니다. 도번만 같고 개정이 다를 수 있으므로 두 항목 모두 비교합니다.",
    "16": "같은 자리를 특정하기 어렵습니다. 왼면에서 20 mm, 아랫면에서 12 mm 떨어진 곳에 중심이 있습니다. Ø8은 지름이고 관통 지시도 함께 전합니다.",
    "17": "도번이 GP-60에서 BP-45로 바뀌었습니다. 표제란의 개정은 B에서 C, 척도는 1:2에서 1:1로 달라졌으므로 새 부품의 도면에서 치수를 다시 읽습니다."};
  text('reason',reviewReasons[week]);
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
  const openGuide=()=>{get('guide').open=true;};
  document.querySelector('a[href="#guide"]').addEventListener('click', openGuide);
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
  } else if(location.hash==='#guide'){openGuide();get('guide').scrollIntoView();} else if(location.hash) document.querySelector(location.hash==='#practice'?'#practice':'#lesson').scrollIntoView();
})();