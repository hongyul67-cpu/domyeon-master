/* 한 화면 목차와 전자칠판의 전체 재생은 같은 장 ID 순서를 사용한다. */
(() => {
  const carry = url => window.WorksheetSubmit?.carry(url) || String(url);
  for (const anchor of document.querySelectorAll('header a[href]')) anchor.href=carry(anchor.href);
  const sections = [
    {title:"제도란 무엇인가", column:0, lessons:[
      ["intro", "그림이 필요한 이유"],
      ["drawing-as-order", "도면으로 작업 지시하기"],
      ["drawing-promise", "도면의 약속"]
    ]},
    {title:"기호와 선", column:0, lessons:[
      ["symbols", "지름과 반지름 기호"],
      ["visible", "보이는 모서리"],
      ["invisible", "보이지 않는 구멍"],
      ["line-types", "외형선과 숨은선"],
      ["hole-lines", "구멍을 나타내는 선"],
      ["line-width", "선의 굵기"],
      ["center-dimension", "중심선과 치수선"],
      ["cut-lines", "절단선과 가상선"],
      ["other-lines", "파단선·해칭선·지시선"],
      ["line-priority", "선이 겹칠 때"]
    ]},
    {title:"투상도", column:1, lessons:[
      ["thickness", "한 장에 보이는 정보"],
      ["three-views", "세 방향에서 본 구멍"],
      ["right-view", "우측면도의 앞뒤"]
    ]},
    {title:"단면도", column:1, lessons:[
      ["hidden-wall", "가려진 구멍 벽"],
      ["cut-aa", "절단 위치 A–A"],
      ["hatching", "재료와 빈 공간의 해칭"]
    ]},
    {title:"도면 양식과 표제란", column:1, lessons:[
      ["format-elements", "도면의 구성과 배치"],
      ["frame", "윤곽선과 여백"],
      ["title-block", "표제란에서 찾을 정보"],
      ["lettering", "문자 쓰기"],
      ["center-marks", "중심 마크"],
      ["grid-labels", "도면 구역 표시"],
      ["trim-marks", "재단 마크"]
    ]},
    {title:"척도", column:2, lessons:[
      ["scale-ratio", "도면 길이와 실제 길이"],
      ["scales", "축척·현척·배척"],
      ["true-dimensions", "치수는 실제 크기"],
      ["not-to-scale", "비례하지 않는 도면"],
      ["multiple-scales", "한 도면의 여러 척도"]
    ]},
    {title:"치수 읽기", column:2, lessons:[
      ["millimetres", "치수의 단위"],
      ["dimension-elements", "치수 기입의 네 요소"],
      ["arrowheads", "화살표 읽기"],
      ["dimension-symbols", "치수 보조기호"],
      ["hole-callout", "구멍 표기 4-Ø10"],
      ["missing-dimension", "빠진 치수 구하기"]
    ]},
    {title:"기계요소 약도", column:2, lessons:[
      ["machine-elements", "기계요소의 분류"],
      ["pitch-lead", "나사의 피치와 리드"],
      ["key", "축과 키"],
      ["gears", "기어와 두 축"],
      ["section-pins", "핀·키의 단면 표시"]
    ]},
    {title:"도면 판독 종합", column:3, lessons:[
      ["recap", "도면에서 배운 내용 대조"],
      ["reading-order", "한 장의 도면 읽는 순서"]
    ]},
    {title:"규격과 용지", column:3, reference:true, lessons:[
      ["standard-levels", "표준의 종류"],
      ["national-standards", "국가별 표준"],
      ["ks-sectors", "KS의 부문"],
      ["ks-rules", "제도 통칙"],
      ["paper-series", "A계열 용지"],
      ["a0", "A0의 크기"],
      ["drawing-area", "용지와 제도 영역"],
      ["zones", "용지별 구역 수"],
      ["folding", "큰 도면 접기"],
      ["choose-paper", "도면 용지 고르기"]
    ]}
  ];
  function arrange(deck) {
    const byId = new Map(deck.map(slide => [slide.materialId, slide]));
    const sequence = sections.flatMap(section => section.lessons.map(([id]) => byId.get(id))).filter(Boolean);
    const listed = new Set(sequence);
    return sequence.concat(deck.filter(slide => !listed.has(slide)));
  }
  window.DraftingOrder = {sections, arrange};
  const grid = document.getElementById('order-list');
  if (!grid) return;
  const columns = Array.from({length:4}, () => grid.appendChild(document.createElement('div')));
  const links = [];
  let next = 1;
  sections.forEach((section, index) => {
    const box = document.createElement('section');
    if (section.reference) box.className = 'reference';
    const h = document.createElement('h2');
    const badge = document.createElement('span');
    badge.className = 'sequence';
    badge.textContent = section.reference ? '참고' : String(index + 1).padStart(2,'0');
    h.append(badge,document.createTextNode(section.title));
    const list = document.createElement('ol');
    list.id = 'unit-lessons-' + index;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'unit-toggle';
    toggle.textContent = section.lessons.length + '장';
    toggle.setAttribute('aria-label', section.title + ' 장 목록');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', list.id);
    toggle.addEventListener('click', () => {
      const opened = box.classList.toggle('expanded');
      toggle.setAttribute('aria-expanded', String(opened));
    });
    h.append(toggle);
    section.lessons.forEach(([id, label], position) => {
      const item = document.createElement('li');
      const a = document.createElement('a');
      const number = document.createElement('span');
      number.className = 'number';
      number.textContent = section.reference ? '참' + (position + 1) : String(next++).padStart(2,'0');
      a.append(number,document.createTextNode(label));
      a.dataset.id = id;
      a.title = window.DraftingSlideTitles?.[id] || label;
      links.push(a);
      const game=document.createElement('a');
      let numberId=17;
      for(const c of '/domyeon-master/index.html?bp-slide='+id)numberId=(Math.imul(numberId,31)+c.charCodeAt(0))>>>0;
      const url=new URL('/links-master/arcade/#solo/drafting/field/s'+numberId.toString(36),location.origin);
      game.href=carry(url);game.className='game';game.textContent='🎮 게임';game.target='_blank';game.rel='noopener noreferrer';
      game.setAttribute('aria-label',label+' 게임');
      item.append(a,game);
      list.append(item);
    });
    box.append(h,list);
    columns[section.column].append(box);
  });
  function choose(mode) {
    const buttons = document.querySelectorAll('[data-mode]');
    buttons.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.mode === mode)));
    for (const a of links) {
      const url = new URL('index.html',location.href);
      url.searchParams.set(mode === 'sheet' ? 'bp-sheet' : 'bp-slide',a.dataset.id);
      url.searchParams.set('from','order');
      a.href = carry(url);
    }
  }
  const mode = new URLSearchParams(location.search).get('mode') === 'sheet' ? 'sheet' : 'slides';
  choose(mode);
  document.querySelectorAll('[data-mode]').forEach(button => button.addEventListener('click',() => {
    choose(button.dataset.mode);
    const url = new URL(location.href);
    if (button.dataset.mode === 'sheet') url.searchParams.set('mode','sheet');
    else url.searchParams.delete('mode');
    history.replaceState(null,'',url.href);
  }));
})();
