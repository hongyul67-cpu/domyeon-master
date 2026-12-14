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
