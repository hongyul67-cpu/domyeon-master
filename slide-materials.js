/* 장 제목으로 연결하므로 주차 편성 또는 단원 순서가 바뀌어도 같은 사례를 연다. */
(() => {
  const resources = {
    intro: ['구멍 자리를 그림으로 전하기', 'first-class.html'],
    introPair: ['짝이 고른 판 대조하기', 'second-class.html'],
    introPaper: ['구멍 자리를 표시하는 활동지', 'first-week-paper.html'],
    marks: ['고정판의 기호와 선 판독 실습', 'marks-lines.html#practice'],
    views: ['세 방향에서 같은 구멍 찾기', 'orthographic.html#practice'],
    section: ['잘린 재료와 빈 공간 대조하기', 'through-section.html#practice'],
    standard: ['제도 규격·용지·양식 설명과 실습', 'https://hongyul67-cpu.github.io/paper-scale-master/'],
    a4: ['제도 용지에 윤곽선·표제란 표시하기', 'handout/sheet-a4.html'],
    title: ['센서 고정판의 두 표제란 대조하기', 'title-block/workbench.html'],
    titlePaper: ['품명·도번·개정을 적는 판독표', 'handout/w01.html'],
    dispatch: ['작업 지시·도면 대조표', 'handout/w02.html'],
    scale: ['척도와 가공 치수 실측하기', 'scale-sheet.html'],
    scalePaper: ['척도별 그림·치수 표', 'handout/w03.html'],
    scaledOrder: ['척도를 적용해 가공 지시 적기', 'handout/w04.html'],
    lines: ['겹친 선을 골라 근거 말하기', 'line-priority.html'],
    linesPaper: ['선의 종류 판독표', 'handout/w05.html'],
    fixLines: ['겹친 선 수정 지시서', 'handout/w06.html'],
    ends: ['치수가 가리키는 양 끝 짚기', 'dimension-ends.html'],
    endsPaper: ['치수 양끝 판독표', 'handout/w07.html'],
    dimCheck: ['기입 치수 검토·수정 지시서', 'handout/w08.html'],
    fastener: ['나사·키·핀의 결합 역할 판독', 'fastener-sketch.html'],
    threadPaper: ['나사 약도 판독표', 'handout/w09.html'],
    joint: ['결합 요소 판독표', 'handout/w10.html'],
    gear: ['맞물림과 회전 방향 추적', 'gear-route.html'],
    gearPaper: ['기어 회전 방향 추적표', 'handout/w11.html'],
    compare: ['짝의 해석과 근거 대조하기', 'pair-review.html'],
    order: ['부품 도면에서 작업 지시 작성하기', 'part-directive.html'],
    handoff: ['새 부품 가공 지시서', 'handout/w17.html']
  };
  const rows = [
    ['intro','그림이 있으면 무엇이 달라질까?','intro introPair introPaper'],
    ['symbols','구멍과 둥근 모서리는 어떻게 구별할까요?','marks endsPaper'],
    ['visible','판의 실제 모서리는 어느 선일까요?','marks linesPaper'],
    ['invisible','보이지 않는 구멍은 무엇으로 표시할까요?','marks views'],
    ['thickness','한 장의 그림에 판 두께가 보이나요?','views'],
    ['three-views','같은 구멍을 세 방향에서 찾으세요','views marks'],
    ['right-view','오른쪽에서 보면 어느 쪽이 앞일까요?','views'],
    ['hidden-wall','앞에서 보니 구멍 벽이 가려집니다','section views'],
    ['cut-aa','A–A를 따라 자르면 무엇이 남을까요?','section'],
    ['hatching','구멍 안에도 빗금을 그을까요?','section linesPaper'],
    ['drawing-as-order','도면은 말없이 전달하는 지시서','intro order'],
    ['standard-levels','표준에도 층이 있다','standard'],
    ['national-standards','나라마다 부르는 이름이 다르다','standard'],
    ['ks-sectors','KS 는 부문으로 나뉜다','standard'],
    ['ks-rules','제도 통칙 — KS A 0005','standard a4'],
    ['paper-series','반으로 접으면 다음 크기','standard a4'],
    ['a0','A0 은 841 × 1189 · 넓이 약 1m²','standard a4'],
    ['drawing-area','용지 크기와 제도 영역','a4 standard'],
    ['zones','용지가 크면 구역도 많아진다','a4 standard'],
    ['folding','큰 도면은 A4 크기로 접어 보관한다','standard a4'],
    ['format-elements','정해진 자리에 정해진 것을 그린다','a4 titlePaper'],
    ['frame','윤곽선 — 왼쪽만 20mm','a4 standard'],
    ['title-block','표제란 — 오른쪽 아래 구석','title titlePaper dispatch'],
    ['center-marks','중심 마크 — 네 곳에 짧게','a4 standard'],
    ['grid-labels','구역 표시 — I 와 O 는 쓰지 않는다','a4 standard'],
    ['trim-marks','재단 마크 — 자를 자리 표시','a4 standard'],
    ['scale-ratio','척도 A : B — 앞이 도면, 뒤가 실물','scale scalePaper'],
    ['scales','축척 · 현척 · 배척','scale scalePaper'],
    ['true-dimensions','★ 척도를 바꿔도 치수는 실제 치수','scale scaledOrder'],
    ['not-to-scale','비례가 아니면 NS 또는 밑줄','standard scalePaper'],
    ['multiple-scales','한 장에 척도가 여럿일 때','scale scaledOrder'],
    ['choose-paper','용지는 이렇게 고른다','scale a4'],
    ['drawing-promise','도면은 약속이다','intro compare'],
    ['line-width','선의 굵기 — 1 : 2 : 4','linesPaper lines'],
    ['lettering','문자도 규격이 있다','titlePaper dispatch'],
    ['line-types','① 외형선과 숨은선','marks linesPaper'],
    ['hole-lines','구멍은 이렇게 보인다','views marks'],
    ['center-dimension','② 중심선과 치수선','linesPaper endsPaper'],
    ['cut-lines','③ 절단선과 가상선','section linesPaper'],
    ['other-lines','④ 파단선 · 해칭선 · 지시선','section linesPaper'],
    ['line-priority','선이 겹치면 무엇을 그리나','lines fixLines'],
    ['millimetres','mm 는 적지 않는다','ends scaledOrder'],
    ['dimension-elements','치수 기입의 네 가지 요소','ends endsPaper'],
    ['arrowheads','화살표에도 규격이 있다','ends dimCheck'],
    ['dimension-symbols','치수 보조기호 여섯 가지','marks endsPaper'],
    ['hole-callout','「4-Ø10」을 읽는 법','marks ends'],
    ['missing-dimension','빠진 치수를 계산한다','ends dimCheck'],
    ['machine-elements','기계요소를 셋으로 나눈다','fastener gear'],
    ['pitch-lead','나사 — 피치와 리드','fastener threadPaper'],
    ['key','키 — 회전체를 축에 붙인다','fastener joint'],
    ['gears','기어 — 두 축의 관계로 나눈다','gear gearPaper'],
    ['section-pins','핀과 키는 자르지 않는다','section fastener joint'],
    ['recap','오늘 배운 것','compare handoff'],
    ['reading-order','도면을 읽을 때의 순서','order handoff']
  ];
  window.DraftingSlideTitles = Object.fromEntries(rows.map(([id,title]) => [id,title]));
  const byTitle = new Map(rows.map(([id, title, keys]) => [title, {id, keys}]));
  for (const slide of window.LESSON || []) {
    const row = byTitle.get(slide.t);
    if (!row) continue;
    slide.materialId = row.id;
    slide.materials = row.keys.split(' ').map(key => {
      const [label, url] = resources[key];
      return {label, url};
    });
  }
})();

/* 기초제도 학생 활동지와 교사 설명에서 동일한 기호, 수치, 축척을 쓴다. */
(() => {
  const blue='#0b6092', dark='#153752', warm='#ae4313', light='#e5f3fc';
  const txt=(x,y,v,c=dark,z=17)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" font-weight="700" text-anchor="middle">${v}</text>`;
  const stroke=(p,c=dark,w=2,d='')=>`<path d="${p}" stroke="${c}" fill="none" stroke-width="${w}" stroke-dasharray="${d||'none'}"/>`;
  const box=(x,y,w,h,c=light,b=dark)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${b}" stroke-width="2"/>`;
  const dot=(x,y,r,c='#fff')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${dark}" stroke-width="2"/>`;
  const svg=(label,g)=>`<svg role="img" aria-label="${label}" viewBox="0 0 500 204" style="width:100%;max-height:40vh;background:white">${g}</svg>`;
  const dim=(x,x1,y,n)=>stroke(`M${x} ${y-17}v23 M${x1} ${y-17}v23 M${x} ${y}H${x1}`,blue,1.4)+`<path d="M${x} ${y}l10 -2v4z M${x1} ${y}l-10 -2v4z" fill="${blue}"/>`+txt((x+x1)/2,y-6,n,blue);
  const info=(x,y,w,v)=>box(x,y,w,38,'#fff2dc','#b35d15')+txt(x+w/2,y+25,v,warm,16);
  const plate=(x,c)=>box(x,46,174,88)+dot(c,90,18)+stroke(`M${c-28} 90h56 M${c} 59v62`,blue,1,'12 3 2 3');
  const map={
    'hole-lines':()=>svg('구멍 벽 두 줄과 그 사이의 중심선',
      box(45,51,245,112)+stroke('M117 51V163 M197 51V163',dark,2.3,'10 6')+stroke('M157 28V184',blue,1.8,'18 4 3 4')+
      stroke('M200 73L305 39H332 M158 118L305 139H332',blue,1.4)+txt(407,44,'숨은선 두 줄')+txt(406,144,'구멍 중심선',blue)),
    'cut-lines':()=>svg('절단선과 문이 열린 위치의 가상선',
      box(44,50,155,101)+stroke('M19 100H224',dark,1.6,'15 4 3 4')+stroke('M19 100H50 M193 100H224',dark,4)+
      stroke('M22 136V103M222 136V103',blue,2)+'<path fill="#0b6092" d="M22 100l-4 13h8z M222 100l-4 13h8z"/>'+
      txt(22,158,'A')+txt(222,158,'A')+stroke('M317 138H449',dark,5)+stroke('M317 138V16 M317 16A122 122 0 0 1 439 138',blue,2,'14 4 3 4 3 4')+dot(317,138,5)+
      txt(126,191,'절단선 A-A')+txt(384,191,'문이 열린 위치')),
    'other-lines':()=>svg('파단선과 해칭선, 도형 안에서 꺼낸 지시선의 예',
      stroke('M22 64H80L90 48L106 80L119 64H171',dark,2)+txt(96,108,'파단선')+
      box(23,137,142,41,'#fff')+Array.from({length:8},(_,i)=>stroke('M'+(23+i*14)+' 178l41 -41',blue,1.5)).join('')+txt(246,164,'해칭선')+
      box(271,65,187,60)+dot(323,99,4,dark)+stroke('M323 99L363 29.72H460',dark,2)+stroke('M323 99H381',blue,1.2,'4 3')+txt(415,23,'t3')+txt(374,88,'60°',warm)+txt(402,156,'지시선과 흑점')),
    'hole-callout':()=>svg('한 장의 판에 있는 지름이 같은 구멍 네 개',
      box(38,22,270,158)+[88,258].map(x=>[61,140].map(y=>dot(x,y,21)+stroke(`M${x-30} ${y}h60M${x} ${y-30}v60`,blue,1.4,'11 3 3 3')).join('')).join('')+
      stroke('M279 61L359 37H467',blue,1.6)+'<path d="M279 61l12 -7 2 6z" fill="#0b6092"/>'+txt(413,30,'4-Ø10',blue,20)+txt(399,105,'개수와 지름')+txt(399,132,'나누어 읽기')),
    'machine-elements':()=>svg('결합용 볼트와 너트, 축용 베어링, 체인',
      box(24,70,106,32)+box(24,55,23,62)+box(91,56,25,60,'#ffddab')+
      dot(248,83,55,light)+dot(248,83,26)+Array.from({length:8},(_,k)=>dot(248+40*Math.cos(k*Math.PI/4),83+40*Math.sin(k*Math.PI/4),10,'#fbca75')).join('')+
      [0,1,2].map(k=>box(343+43*k,71,43,27,k===1?'#fcd492':light)).join('')+[0,1,2,3].map(k=>dot(343+43*k,84,9)).join('')+
      txt(81,169,'볼트와 너트')+txt(248,169,'베어링')+txt(409,169,'체인')),
    'pitch-lead':()=>svg('나사산의 피치와 한 바퀴 회전한 뒤 이동 거리 비교',
      stroke('M24 92L49 56L74 92L99 56L124 92L149 56L174 92L199 56L224 92',dark,3)+
      dim(49,99,42,'P')+stroke('M49 42V57M99 42V57',blue,1)+txt(116,121,'이웃한 산의 간격 P')+
      txt(360,26,'한 바퀴 뒤 이동 거리')+box(282,45,80,25)+box(282,94,160,25,'#ffe1b3')+stroke('M362 94V119')+
      txt(397,63,'P',blue)+txt(321,113,'P')+txt(400,113,'P')+txt(364,146,'위  한 줄   아래  두 줄')+txt(247,190,'같은 피치라면 두 줄 나사의 리드는 얼마인가요?',warm,15)),

    'drawing-as-order':()=>svg('개정이 다른 두 고정판과 제작 지시서',
      txt(250,26,'작업 지시서   SC-03   개정 C',blue,20)+plate(40,92)+plate(286,406)+
      txt(127,166,'SC-03  개정 B')+txt(373,166,'SC-03  개정 C')+txt(250,193,'구멍의 중심 위치를 비교하세요.',warm,15)),
    lettering:()=>svg('부품의 이름과 재질 칸, 길이 숫자',
      box(25,42,185,78)+dim(25,210,151,'45')+
      box(250,42,230,110,'#fff')+stroke('M250 97H480M329 42V152')+
      txt(290,77,'품명')+txt(401,77,'축받이',blue)+txt(290,132,'재질')+txt(401,132,'SM45C',warm,21)+txt(250,187,'45라는 숫자가 각각 어디에 있나요?')),
    scales:()=>svg('같은 지름 20인 부품에 적용한 세 가지 척도',
      [0,1,2].map((k)=>{const x=80+k*166,r=[14,28,56][k];return dot(x,91,r,light)+dot(x,91,r/3)+txt(x,23,['1 : 2','1 : 1','2 : 1'][k])+txt(x,177,'Ø20',blue,19);}).join('')),
    'not-to-scale':()=>svg('종이에 그려진 길이와 기입된 치수 비교',
      box(36,59,250,62)+box(343,59,122,62)+dim(36,286,159,'50')+dim(343,465,159,'80')+stroke('M390 156H418',blue,2)+
      txt(161,36,'기본 척도')+txt(405,36,'밑줄 표시',warm)+txt(250,193,'자로 잰 길이와 숫자가 다르면 무엇을 읽을까요?',warm,15)),
    'multiple-scales':()=>svg('전체 도면의 척도와 별도 상세도의 척도',
      box(16,9,468,180,'#fff')+box(45,49,173,80)+dot(168,89,17)+dot(360,79,34,light)+
      stroke('M194 66L230 40H261',blue,1.5)+txt(247,34,'A')+txt(360,38,'상세 A   2 : 1',blue)+
      txt(131,156,'전체도')+info(263,149,218,'표제란   척도  1 : 1')),
    'missing-dimension':()=>svg('전체 100을 세 구간으로 나눈 길이',
      box(50,70,400,58)+stroke('M170 70V128M350 70V128')+dim(50,170,53,'30')+dim(170,350,53,'?')+dim(350,450,53,'25')+
      stroke('M50 55V70M350 55V70M170 55V70M450 55V70M50 128V168M450 128V168',blue,1.4)+dim(50,450,170,'100')),
    key:()=>svg('기어 중심부와 축 사이에 걸친 묻힘 키의 단면 개념도',
      dot(126,103,86,'#e9f1f8')+dot(126,103,55,'#bcdcf3')+box(106,34,40,30,'#fac575','#923c0b')+
      stroke('M146 49H273 M189 94H273 M148 139H273',blue,1.5)+txt(363,54,'묻힘 키',warm)+txt(363,99,'기어의 보스')+txt(363,144,'축')+txt(359,183,'위아래가 홈에 걸립니다.',blue,14)),
    gears:()=>svg('평행축과 서로 만나는 두 축의 배치',
      stroke('M38 52H213M38 120H213M283 72H395V155',blue,2,'14 4 3 4')+
      box(93,23,48,58)+box(93,91,48,58)+stroke('M73 52H164M73 120H164',blue,1.6,'13 3 3 3')+
      '<path d="M321 29L367 55V89L321 115Z M346 146L379 101H411L444 146Z" stroke="#193f5b" stroke-width="2" fill="#e5f3fc"/>'+
      dot(395,72,4,'#faad69')+txt(119,184,'평행한 축 · 스퍼 기어')+txt(372,184,'교차하는 축 · 베벨 기어')),
    'section-pins':()=>svg('종단면의 키와 핀은 빗금을 생략한 예',
      '<defs><pattern id="draftKeyHatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V9" stroke="#5f88a0" stroke-width="2"/></pattern></defs>'+
      box(43,42,183,42,'url(#draftKeyHatch)')+box(20,84,228,53,'#fff')+box(78,69,110,29,'#ffe6ba')+
      box(301,40,152,113,'url(#draftKeyHatch)')+box(351,20,45,151,'#fff')+
      stroke('M15 113H253M373 9V179',blue,1.4,'14 4 3 4')+txt(135,164,'묻힘 키와 축')+txt(376,194,'평행 핀')+txt(132,192,'KS B 1311  묻힘 키 및 키홈',warm,14)),

    recap:()=>svg('실선, 중심선, 지름 기호와 치수 숫자',
      plate(38,129)+stroke('M142 77L202 31H268',blue,1.6)+txt(239,23,'Ø10',blue)+
      stroke('M265 69H320',dark,3)+txt(396,74,'실선')+stroke('M265 111H320',blue,1.7,'13 3 3 3')+txt(396,117,'중심선')+
      dim(38,212,169,'60')+txt(370,168,'Ø와 10을 나누어 읽기',warm,15)),
    'reading-order':()=>svg('센서 고정판 도면의 표제란과 평면도',
      box(9,9,482,184,'#fff')+plate(38,102)+dim(38,212,169,'60')+
      stroke('M115 77L177 28H241',blue,1.6)+txt(216,24,'Ø10',blue,15)+
      txt(363,51,'평면도')+box(261,77,230,116)+stroke('M261 115H491 M261 153H491')+
      txt(376,101,'센서 고정판')+txt(376,140,'SC-03  ·  개정 C',warm)+txt(376,179,'척도  1 : 2')),
    'ks-rules':()=>svg('기계와 전기 분야의 공통 제도 규칙',
      box(94,17,312,48)+txt(250,47,'KS A 0005  제도 통칙',blue,21)+
      stroke('M250 65V99M76 131V99H424V131M250 99V131',blue)+
      info(10,131,132,'기계')+info(184,131,132,'전기·전자')+info(358,131,132,'건설')),
    a0:()=>svg('긴 변을 절반으로 나눌 때 원래 모양과 비교',
      box(28,32,201,142)+box(269,53,200,100)+stroke('M128.5 32V174M369 53V153',warm,2,'7 4')+
      txt(128,23,'1189')+txt(57,106,'841')+txt(369,43,'2')+txt(296,110,'1')+txt(126,196,'A0 한 장')+txt(370,190,'변의 비 1 대 2인 종이')),
    zones:()=>svg('A0의 긴 쪽을 나눈 24칸과 양끝 구역',
      box(21,60,458,75)+Array.from({length:23},(_,i)=>stroke('M'+(32.66+19.759*i)+' 60v75',blue,1.2)).join('')+
      txt(250,36,'긴 쪽 제도 영역  1159 mm')+txt(30,53,'1',blue,13)+txt(471,53,'24',blue,13)+
      txt(250,164,'기본 간격 50 mm · 양쪽 끝에서 조정',warm,17)+txt(250,190,'첫 칸과 마지막 칸의 폭을 비교하세요.',blue,14)),
    folding:()=>svg('큰 종이를 접어도 표제란이 겉에 보이는 예',
      box(20,34,236,136)+stroke('M98 34V170M177 34V170M20 102H256',blue,1.4,'6 4')+box(182,137,74,33,'#ffe6b6')+txt(219,159,'표제란',warm,14)+
      stroke('M279 102H336 M324 92L336 102L324 112',blue,3)+box(359,20,116,164)+box(364,147,111,37,'#ffe6b6')+txt(419,171,'표제란',warm)+txt(417,97,'A4',blue,22)),
    'choose-paper':()=>svg('세로 A4의 여백과 그림을 놓는 영역',
      box(47,10,130,184,'#fff')+box(59,16,112,172)+box(105,154,66,34,'#ffe7bd')+txt(138,176,'표제란',warm,14)+
      txt(115,83,'180',blue)+txt(115,107,'× 277',blue)+txt(333,44,'세로 A4  210 × 297',dark,20)+
      txt(333,85,'왼쪽 20 · 오른쪽 10')+txt(333,119,'위 10 · 아래 10')+txt(333,151,'그림 250 × 200 mm',blue,18)+txt(333,181,'긴 변과 짧은 변을 각각 비교',dark,15))
  };
  const reasons={
  "intro": "판의 세로 중앙에서 왼쪽에 있습니다. 판의 위아래를 같은 방향으로 놓고 모서리에서 구멍까지 손가락으로 따라갑니다.",
  "drawing-as-order": "같은 품명이라도 구멍 위치가 다릅니다. 지시서와 도번·개정이 일치하는 승인 도면을 먼저 찾습니다.",
  "drawing-promise": "외곽 모양만 같아도 구멍 위치와 지름이 다르면 조립할 수 없습니다. 보이는 선과 숨은선, 치수와 단위를 함께 확인합니다.",
  "symbols": "Ø10을 더 큰 값으로 바꾸면 구멍이 넓어집니다. R은 바깥 모서리의 둥근 정도를 바꿉니다.",
  "visible": "판의 보이는 가장자리는 굵은 실선입니다. 구멍의 중심을 알리는 가는 1점 쇄선과 구별합니다.",
  "invisible": "정면에서 구멍 벽은 판 뒤에 가려 파선 두 줄로 나타납니다. 그 사이 가는 1점 쇄선은 중심입니다.",
  "line-types": "굵은 실선은 보이는 가장자리이고 파선은 가려진 구멍 벽입니다. 실선을 따라가다가 끊기는 곳을 비교합니다.",
  "hole-lines": "중심선이 없으면 기준면에서 구멍 한가운데까지의 거리를 잡기 어렵습니다. 파선은 벽의 위치입니다.",
  "line-width": "실선이라도 보이는 윤곽은 굵게, 치수를 나타내는 선은 가늘게 그립니다. 모양·굵기·쓰임을 같이 봅니다.",
  "center-dimension": "구멍 중심에서 다른 구멍이나 기준면까지의 거리를 표시하기 어렵습니다. 두 중심선이 만나는 점을 기준으로 삼습니다.",
  "cut-lines": "현재 위치와 혼동하지 않도록 열린 위치는 가는 2점 쇄선인 가상선으로 나타냅니다.",
  "other-lines": "부분 단면의 경계는 파단선입니다. 잘린 재료 안에 그리는 빗금과 절단 위치를 가리키는 절단선을 구별합니다.",
  "line-priority": "외형선을 먼저 그립니다. 중심선을 겹쳐 그리지 않고 겹치지 않는 쪽에서 중심 위치를 확인합니다.",
  "thickness": "평면도에서는 좌우와 앞뒤 길이를, 정면도에서는 좌우 길이와 두께를 봅니다. 옆에서 보면 앞뒤 길이와 두께가 보입니다.",
  "three-views": "평면도와 정면도에 보이는 좌우 길이가 같습니다. 정면도와 오른쪽 옆모습은 두께가 같습니다.",
  "right-view": "오른쪽에서 보이는 앞뒤 길이는 위에서 본 그림과 같고 두께는 정면도와 같습니다.",
  "hidden-wall": "구멍 중심을 지나면 재료, 빈 구멍, 재료 순서입니다. 빈 곳에는 해칭을 넣지 않습니다.",
  "cut-aa": "정면도에서는 구멍의 벽이 가려져 파선입니다. 중심을 잘라 앞부분을 치우면 같은 벽이 보여 실선이 됩니다.",
  "hatching": "빗금은 절단된 재료입니다. 두 빗금 영역 사이의 빈 띠가 관통 구멍이고 그 양쪽 경계가 구멍 벽입니다.",
  "format-elements": "표제란이 없으면 대상과 버전을, 구역 표시가 없으면 수정 위치를 찾기 어렵습니다. 윤곽선은 사용할 영역을 알려 줍니다.",
  "frame": "왼쪽은 철할 때 종이를 묶는 자리입니다. 여백을 줄이면 구멍을 뚫거나 철할 때 도면 일부가 가려질 수 있습니다.",
  "title-block": "표제란의 글자를 똑바로 읽도록 놓습니다. 이 양식에서는 오른쪽 아래에 표제란이 옵니다.",
  "lettering": "SM45C는 영문자와 숫자가 합쳐진 재료 기호입니다. 45는 판의 길이 치수가 아닙니다. 재질 칸과 치수선을 비교하세요.",
  "center-marks": "중심 위치를 맞추지 못하면 도면이 기울거나 가장자리가 잘릴 수 있습니다. 서로 마주 보는 중심 마크를 맞춥니다.",
  "grid-labels": "I는 숫자 1, O는 숫자 0과 혼동하기 쉽습니다. 이 양식에서는 두 글자를 건너뜁니다.",
  "trim-marks": "각 도면을 정해진 크기로 자를 경계를 알 수 있습니다. 재단 마크를 그림의 외형선으로 읽지 않습니다.",
  "scale-ratio": "앞의 2가 그린 길이이고 뒤의 1이 실제 길이입니다. 실물보다 두 배 길게 그린 배척입니다.",
  "scales": "작은 이와 구멍을 구별하려면 배척을 씁니다. 그림은 커져도 적는 치수는 실제 크기입니다.",
  "true-dimensions": "원래 척도를 유지한 그림이면 30 × 2 = 60 mm입니다. 복사 배율이 바뀔 수 있어 제작할 때에는 기입된 치수를 확인합니다.",
  "not-to-scale": "NS는 도면 전체에 정해진 척도를 적용하지 않았다는 뜻입니다. 밑줄이 있는 개별 치수 역시 자로 재지 말고 적힌 값을 읽습니다.",
  "multiple-scales": "상세도에는 따로 표시한 2 대 1이 적용됩니다. 표제란의 주 척도는 별도 표시가 없는 그림에 적용합니다.",
  "millimetres": "이 도면은 길이 단위를 mm로 통일해 숫자 120만 적습니다. 별도 단위로 지정한 값은 해당 지시를 따릅니다.",
  "dimension-elements": "도형 안쪽이 복잡하면 숫자와 윤곽을 구별하기 어렵습니다. 읽기 쉽도록 주로 밖에 놓되 혼동이 없는 빈 곳도 쓸 수 있습니다.",
  "arrowheads": "화살표를 바깥쪽으로 옮길 수 있습니다. 이 수업의 좁은 자리 예에서는 짧은 사선이나 점도 사용합니다.",
  "dimension-symbols": "R20은 반지름이 20 mm라서 같은 원의 지름은 40 mm입니다. Ø20은 지름이 20 mm입니다.",
  "hole-callout": "같은 구멍 네 개라면 4-Ø10처럼 개수와 지름을 함께 적습니다. 반복 기입한 값이 서로 달라질 위험을 줄입니다.",
  "missing-dimension": "전체 100에서 왼쪽 30과 오른쪽 25를 빼면 45 mm입니다. 30 + 45 + 25가 100인지 확인합니다.",
  "machine-elements": "자전거 체인은 전동용 기계요소입니다. 앞쪽 스프로킷의 회전을 체인을 통해 뒤쪽으로 전달합니다.",
  "pitch-lead": "한 바퀴에 나아가는 리드는 나사산 줄 수와 피치의 곱입니다. 두 줄이면 두 피치만큼 나아갑니다.",
  "key": "다른 고정 수단이 없는 이 결합에서 키가 빠지면 기어가 축에 대해 미끄러질 수 있습니다. 두 키홈에 걸친 옆면이 회전력을 전달합니다.",
  "gears": "스퍼 기어는 평행한 축 사이, 그림의 베벨 기어는 서로 만나는 축 사이에서 회전을 전달합니다. 축의 중심선을 연장해 확인합니다.",
  "section-pins": "생략된 형상만으로는 정확한 부품을 주문하기 어렵습니다. 이름과 규격을 대조해 목적에 맞는 크기와 종류를 고릅니다.",
  "recap": "굵은 실선으로 바깥 모양을 찾고 구멍 옆 Ø를 확인합니다. 10은 구멍의 지름입니다. 선·기호·숫자를 함께 읽습니다.",
  "reading-order": "표제란에서 도번·개정·척도를 확인한 뒤 투상 방향, 선, 치수와 기호 순으로 확인합니다. 먼저 도면이 맞는지 확인해야 재작업을 줄일 수 있습니다.",
  "standard-levels": "국제전기기술위원회(IEC)입니다. 여러 나라가 전기 기호와 시험 방법을 맞춰 쓰도록 표준을 정합니다. ISO와 함께 정하는 표준도 있습니다.",
  "national-standards": "DIN은 독일의 표준을 가리킵니다. 표준 번호와 개정판도 함께 대조합니다.",
  "ks-sectors": "전선과 배전반은 전기·전자 부문 KS C에서 찾습니다. 기계 부문 KS B와 구분합니다.",
  "ks-rules": "KS A의 A는 기본 부문입니다. KS A 0005의 제도 통칙은 여러 분야에서 함께 쓰는 도면 작성 원칙을 다룹니다.",
  "paper-series": "A2를 반으로 나누면 A3 두 장, 한 번 더 나누면 A4 네 장입니다. 절반으로 나눌 때마다 번호가 1씩 늘어납니다.",
  "a0": "짧은 변 1, 긴 변 2인 종이를 긴 방향으로 반씩 나누면 1 대 1의 정사각형이 됩니다. A 계열은 반으로 나누어도 변의 비가 거의 같습니다.",
  "drawing-area": "짧은 쪽은 297 − 277 = 20 mm, 긴 쪽은 420 − 390 = 30 mm가 여백입니다. 왼쪽 철하는 여백을 포함한 값입니다.",
  "zones": "1159 ÷ 50은 약 23.2입니다. 이 표의 긴 쪽 칸 수는 24칸으로 양끝 구역에서 남는 길이를 조정하므로 나눈 값을 그대로 쓰지 않습니다.",
  "folding": "표제란이 접은 도면의 바깥쪽에 보여야 합니다. 펼치지 않고도 도번과 개정 표시를 확인할 수 있습니다.",
  "choose-paper": "들어가지 않습니다. 여백을 빼면 A4의 제도 영역은 180 × 277 mm입니다. 그림을 돌려 긴 변 250 mm를 277 mm 쪽에 놓아도 짧은 변 200 mm가 폭 180 mm보다 20 mm 깁니다."
};
  for(const s of window.LESSON || []){
    const id=s.materialId;
    if(map[id]){ s.fig='ref-'+id; window.LESSFIG[s.fig]=map[id]; }
    if(reasons[id]) s.reviewReason=reasons[id];
  }
})();
