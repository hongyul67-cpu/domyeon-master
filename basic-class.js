'use strict';
(() => {
  const units=Object.values(BasicLessons);
  const topic=document.body.dataset.topic, unit=BasicLessons[topic];
  const {parts,figure}=BasicDrawings;
  const letters=['가','나','다'];
  const ref=unit.refs;
  const refUrl=ref.length===2?ref[1]:location.protocol==='file:'?'../'+ref[2]+'/index.html':'https://hongyul67-cpu.github.io/'+ref[1]+'/';
  const next=units[units.indexOf(unit)+1];
  const nextLink=next?[next.file,next.name]:['title-block.html','표제란에서 작업 도면 고르기'];
  const get=id=>document.getElementById(id);
  const caption=(type,p,text)=>'<figure>'+figure(type,p)+'<figcaption>'+text+'</figcaption></figure>';
  const card=(round,i)=>figure(round.choice,parts[round.order[i]])+'도면 '+letters[i];
  function glossary(){
    if(topic!=='marks')return '';
    const stroke=(name,shape,use)=>'<tr><th scope="row">'+name+'</th><td><svg viewBox="0 0 88 24" aria-hidden="true"><g stroke="#203e40" fill="none">'+shape+'</g></svg></td><td>'+use+'</td></tr>';
    const straight=(dash,width)=>'<path d="M4 12H84" stroke-width="'+width+'" stroke-dasharray="'+dash+'"/>';
    const rows=[
      stroke('외형선',straight('none',3),'눈에 보이는 윤곽과 모서리'),
      stroke('숨은선',straight('7 4',1.6),'가려진 모서리와 구멍 벽'),
      stroke('중심선',straight('14 3 2 3',1.2),'구멍 한가운데와 대칭축'),
      stroke('치수선·치수 보조선','<path d="M9 3v18m70-18v18M9 14h70"/><path fill="#203e40" d="M9 14l6 -2v4zM79 14l-6 -2v4z"/>','치수선 양 끝의 화살표와 측정 위치에서 뻗은 두 가는 실선'),
      stroke('지시선','<path d="M9 20L32 6H78"/><path fill="#203e40" d="M9 20l5 -6 2 3z"/>','설명이나 치수를 해당 부분에 연결'),
      stroke('절단선',straight('14 3 2 3',1.5)+'<path d="M6 22V12h9m57 0h9v10" stroke-width="2.5"/><path fill="#203e40" d="M6 11l-2 5h4zM81 11l-2 5h4z"/>','자르는 위치와 보는 방향. 단면도에서 다시 사용'),
      stroke('해칭선','<path d="M10 20L26 4m-4 16L38 4m-4 16L50 4m-4 16L62 4m-4 16L74 4"/>','잘린 재료 안의 가는 빗금'),
      stroke('파단선','<path d="M4 13q6 -10 12 0t12 0t12 0t12 0t12 0t12 0"/>','일부를 생략한 경계'),
      stroke('가상선',straight('13 3 2 3 2 3',1.2),'움직인 뒤의 위치나 인접한 부품을 참고로 표시')
    ].join('');
    return '<details><summary>도면에서 자주 만나는 기호와 선 한눈에 보기</summary><p><b>Ø10</b> 원의 지름 10 mm　 <b>R6</b> 호의 반지름 6 mm　 <b>□12</b> 정사각형 한 변 12 mm　 <b>C2</b> 45° 모따기 2 mm　 <b>2-Ø10</b> 지름 10 mm인 구멍 두 개</p><table class="legend"><thead><tr><th>이름</th><th>모양</th><th>도면에서 하는 일</th></tr></thead><tbody>'+rows+'</tbody></table></details>';
  }
  function guide(){
    return '<details id="guide"><summary>교사용 · 두 교시 50분 진행표</summary><h3>1교시 · 설명과 함께 읽기</h3><ol>'+
      '<li><b>0~8분</b>　'+unit.prompt+'</li><li><b>8~23분</b>　‘선생님 설명 슬라이드’를 엽니다. 그림을 먼저 짚고 학생 두 명의 말을 들은 뒤 설명을 펼칩니다.</li>'+
      '<li><b>23~38분</b>　'+unit.model+'</li><li><b>38~50분</b>　'+unit.exit+' 각자 한 곳을 설명하면 마칩니다.</li></ol>'+
      '<h3>2교시 · 시범과 짝 실습</h3><ol><li><b>0~10분</b>　‘먼저 선생님이 한 번 보여 주기’를 엽니다. ① 주문을 읽고 ② 건넨 도면을 공개합니다. 주문과 그림 양쪽에서 근거 한 곳을 번갈아 짚습니다.</li>'+
      '<li><b>10~23분</b>　짝당 컴퓨터 한 대. '+unit.pair+' 두 사람이 조건을 대조한 뒤 근거를 고릅니다.</li>'+
      '<li><b>23~36분</b>　마우스를 넘겨 역할을 바꾸고 새 주문을 처리합니다. 다른 도면이 맞지 않는 까닭도 말해 봅니다.</li>'+
      '<li><b>36~50분</b>　세 후보 중 다른 한 장이 정답이 되도록 주문을 바꿔 말합니다. 짝이 어느 도면인지 찾아 짚으면 마칩니다. 인쇄 수업은 같은 순서로 활동지에 표시합니다.</li></ol></details>';
  }
  function demonstration(){
    const model={
      marks:['지름 10 mm인 구멍과 반지름 6 mm인 모서리가 있는 판을 건네 주세요.','solid','dimensions','Ø10의 지시선은 원에, R6의 지시선은 둥근 모서리에 닿습니다.'],
      views:['이 평면도와 같은 판의 정면도를 건네 주세요.','top','front','평면도의 원은 왼쪽에 있습니다. 원의 양 끝 바로 아래에 파선 두 줄이 오는 정면도를 건넵니다.'],
      section:['구멍 가운데의 A–A를 따라 자른 단면을 건네 주세요.','cut','section','구멍이 왼쪽에 있으므로 왼쪽에 빗금 없는 틈이 생깁니다. 그 양옆의 재료에는 빗금이 있습니다.']
    }[topic];
    return '<details id="model"><summary>먼저 선생님이 한 번 보여 주기 · 고정판 가</summary><p>① 주문을 읽고, 짝이 무엇을 봐야 할지 그림에서 짚으세요.</p><p><b>'+model[0]+'</b></p>'+caption(model[1],parts[0],'주문자가 보낸 고정판 가')+
      '<details><summary>② 선생님이 건넨 도면과 근거 보기</summary>'+caption(model[2],parts[0],'선생님이 건넨 도면')+'<p>'+model[3]+'</p></details></details>';
  }
  const menu='<nav aria-label="입문 수업 순서"><a href="first-class.html">1주 제도의 뜻</a>'+units.map(u=>'<a href="'+u.file+'"'+(u===unit?' aria-current="page"':'')+'>'+u.week+'주 '+u.name+'</a>').join('')+'</nav>';
  get('course').innerHTML=menu+'<header><small>기초 제도　/　17주 편성 예시 · '+unit.week+'주</small><h1>'+unit.name+'</h1><p>'+unit.goal+'</p></header>'+guide()+
    '<article id="lesson"><h2>1교시 · 같은 고정판 함께 읽기</h2><p>'+unit.prompt+'</p><nav><a href="index.html?lesson='+topic+'" target="_blank" rel="noopener">선생님 설명 슬라이드 열기</a><a href="?paper=1">학생 활동지 보기·인쇄</a></nav>'+
    '<div id="steps" class="steps"></div><figure id="example"></figure><p id="explain"></p>'+glossary()+'<p><a href="'+refUrl+'" target="_blank" rel="noopener">기존 설명 자료 · '+ref[0]+'</a></p></article>'+
    '<article id="practice"><h2>2교시 · 도면을 골라 짝에게 건네기</h2>'+demonstration()+'<p>'+unit.pair+'</p><p id="order"></p><div id="source"></div><div id="choices" class="cards"></div><p id="reply" role="status"></p><div id="reason" hidden><h3 id="reason-title"></h3><div id="reasons" class="steps"></div></div><p id="result" role="status"></p><button id="advance" hidden>역할 바꾸고 다음 주문</button><div id="done" hidden><a href="index.html?assessment='+topic+'" target="_blank" rel="noopener">단원 형성평가 · 새 고정판 읽기</a><p>두 사람 모두 주문을 건넸습니다. 다른 후보 도면이 맞도록 주문 한 가지를 바꾸고 서로 확인하세요.</p><a href="'+nextLink[0]+'">다음 수업 · '+nextLink[1]+'</a></div></article>'+
    '<nav><a href="second-class.html">첫 주 짝 실습</a><a href="'+nextLink[0]+'">다음 수업 · '+nextLink[1]+'</a></nav>';
  const gameUnit={marks:['forge/drafting/lines','선 읽기'],views:['forge/projection/views','제3각법'],section:['forge/projection/cut','단면도']}[topic];
  if(gameUnit){
    const game=document.createElement('a');
    game.href='https://hongyul67-cpu.github.io/links-master/arcade/#'+gameUnit[0];
    game.target='_blank';game.rel='noopener noreferrer';game.textContent='공장섬 · '+gameUnit[1]+' 게임 ↗';
    get('lesson').querySelector('nav').append(game);
  }
  function showSlide(index){
    const [title,type,body]=unit.slides[index];
    get('example').innerHTML=figure(type,parts[0])+'<figcaption>'+title+'</figcaption>';get('explain').textContent=body;
    Array.from(get('steps').children).forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
  }
  unit.slides.forEach(([title],i)=>{const b=document.createElement('button');b.textContent=title;b.onclick=()=>showSlide(i);get('steps').append(b);});showSlide(0);
  function start(index){
    const r=unit.rounds[index];
    get('order').textContent=(index+1)+'번째 주문 · '+r.brief;
    get('source').innerHTML=r.source?caption(r.source,parts[r.p],'주문자가 보낸 평면도 · 아래쪽이 앞'):'';
    get('choices').replaceChildren();get('reasons').replaceChildren();get('reply').textContent='';get('result').textContent='';
    for(const id of ['reason','advance','done'])get(id).hidden=true;
    r.order.forEach((p,i)=>{
      const button=document.createElement('button');button.innerHTML=card(r,i);button.setAttribute('aria-label','도면 '+letters[i]+' 건네기');
      button.onclick=()=>{
        if(p!==r.p){get('reply').textContent='받은 그림을 돌려보냅니다. '+({marks:'구멍과 모서리의 기호를 각각 다시 확인하세요.',views:'보는 방향에서 구멍의 위치와 너비를 따라가세요.',section:'절단선이 지나는 구멍의 위치와 폭을 다시 짚으세요.'})[topic];return;}
        get('reply').textContent='도면 '+letters[i]+'를 받았습니다. 확인자는 선택한 근거를 짚어 주세요.';get('reason').hidden=false;
        Array.from(get('choices').children).forEach(b=>{b.disabled=true;b.setAttribute('aria-pressed',String(b===button));});
      };
      get('choices').append(button);
    });
    get('reason-title').textContent=r.why;
    r.answers.forEach((text,i)=>{
      const b=document.createElement('button');b.textContent=text;b.onclick=()=>{
        if(i!==r.key){get('result').textContent='고른 도면의 해당 위치를 짝과 다시 짚어 보세요.';return;}
        get('result').textContent='확인했습니다. '+text+' — 짝에게 그림의 해당 위치를 보여 주세요.';
        Array.from(get('reasons').children).forEach(el=>el.disabled=true);
        get(index===0?'advance':'done').hidden=false;
      };get('reasons').append(b);
    });
  }
  get('advance').onclick=()=>{start(1);get('practice').scrollIntoView();};start(0);
  get('paper').innerHTML='<nav><a href="'+unit.file+'">컴퓨터 수업으로</a><button onclick="print()">활동지 인쇄</button></nav><header><small>기초 제도　/　'+unit.week+'주 학생 활동지</small><h1>'+unit.name+'</h1><p>반 ______　이름 ____________　짝 ____________</p></header><h2>1교시 · 고정판 가에서 찾아 짚기</h2>'+
    '<div class="sheet-row">'+unit.slides.filter((s,i,list)=>!i||s[1]!==list[i-1][1]).map(([title,type])=>caption(type,parts[0],title)).join('')+'</div><p>'+unit.exit+'</p>'+
    (topic==='marks'?'<p><b>읽기 도움</b>　Ø 지름　 R 반지름　 □ 정사각형 한 변　 C 45° 모따기<br>굵은 실선은 보이는 윤곽, 파선은 가려진 구멍 벽, 가는 1점 쇄선은 중심입니다. 60의 치수선과 치수 보조선도 하나씩 짚어 보세요.</p>':'')+'<h2>2교시 · 주문을 듣고 도면 고르기</h2>'+
    unit.rounds.map((r,i)=>'<section><p><b>'+(i+1)+'번째 주문</b>　'+r.brief+'</p><div class="sheet-row">'+(r.source?caption(r.source,parts[r.p],'주문 그림 · 아래쪽이 앞'):'')+r.order.map((p,j)=>caption(r.choice,parts[p],'도면 '+letters[j])).join('')+'</div><p>선택한 도면 ______　'+r.why+'</p><p class="writing"></p></section>').join('')+'<p>다른 한 장이 맞도록 주문을 바꾸어 말하고 짝과 확인하세요.</p>';
  const paper=new URLSearchParams(location.search).has('paper');document.body.classList.toggle('paper-mode',paper);
  if(!paper&&location.hash==='#practice')get('practice').scrollIntoView();
})();
