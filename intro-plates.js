/* 첫 주 칠판, 짝 실습과 활동지가 함께 쓰는 고정판 그림 */
window.IntroPlates = (() => {
  const sides = ['왼쪽', '가운데', '오른쪽'];
  const cells = ['왼쪽 위','가운데 위','오른쪽 위','왼쪽 아래','가운데 아래','오른쪽 아래'];
  const cards = [
    {name:'가', holes:[0,5]},
    {name:'나', holes:[1,4]},
    {name:'다', holes:[2,3]}
  ];
  const pins = [2,3];
  function svg(holes, grid = false, pinsShown = false) {
    const labels = grid ? cells : sides;
    const description = holes.length ? holes.map(i => labels[i]).join(', ') : '구멍 표시 전';
    const circles = holes.map(i => {
      const x = [62,140,218][i % 3];
      const y = grid ? (i < 3 ? 37 : 89) : 63;
      return '<circle cx="'+x+'" cy="'+y+'" r="14" fill="white" stroke="#234b42" stroke-width="3"/>';
    }).join('');
    const guides = grid ? '<path d="M101 12v102m78-102v102M15 63h250" stroke="#8d9f95" stroke-dasharray="4 4" fill="none"/>' : '';
    const pegs = pinsShown ? pins.map(i=>'<circle cx="'+[62,140,218][i%3]+'" cy="'+(i<3?37:89)+'" r="7" fill="#643d16" stroke="#3d2913" stroke-width="2"/>').join('') : '';
    const caption = pinsShown ? '받침판 · 핀은 오른쪽 위, 왼쪽 아래'+(holes.length?' · 고른 판의 구멍은 '+description:'') : '고정판 · '+description;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 126" role="img" aria-label="'+caption+'"><rect x="15" y="12" width="250" height="102" rx="4" fill="#e7eee6" stroke="#234b42" stroke-width="3"/>'+guides+circles+pegs+'</svg>';
  }
  return {sides, cells, cards, pins, svg};
})();
