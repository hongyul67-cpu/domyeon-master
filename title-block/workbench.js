'use strict';
(() => {
  const el = id => document.getElementById(id);
  const cards = [
    {name:'가', number:'SC-03', revision:'B', length:72, scale:'1:1'},
    {name:'나', number:'SC-08', revision:'C', length:76, scale:'1:2'},
    {name:'다', number:'SC-03', revision:'C', length:76, scale:'1:2'}
  ];
  const fields = ['part','number','revision','question','seen-number','seen-revision','handover-a','handover-b'];
  const columns = ['품명','도번','척도','날짜','재질','개정','투상법','단위'];
  const orders = ['M-42　·　축 커버　·　도번 SC-03　·　개정 C',
    '재출고　·　축 커버　·　AL6061　·　SC-03　·　개정 B'];
  const store = 'drawing-title-block.pair.v1';
  const fresh = () => ({round:0, phase:'choose', card:null, text:{}, changed:[], history:[], note:'',
    readingStep:'basics', firstChoice:'', pairStarted:false});
  let state = fresh();
  try {
    const saved = JSON.parse(sessionStorage.getItem(store));
    if (saved && [0,1].includes(saved.round) && ['choose','inspect','approved','finish'].includes(saved.phase)
        && (saved.phase === 'choose' || cards[saved.card]) && Array.isArray(saved.changed)
        && Array.isArray(saved.history) && saved.text) state = {...fresh(), readingStep:Object.keys(saved.text).length ? 'compare' : 'basics',
          pairStarted:!!(saved.history.length || saved.phase !== 'choose'), ...saved};
  } catch { /* 새 활동으로 연다. */ }
  function save() {
    try { sessionStorage.setItem(store, JSON.stringify(state)); }
    catch { el('save-note').textContent = '이 브라우저에서는 탭을 이동하거나 새로 고치기 전에 활동을 마치세요.'; }
  }
  for (const id of fields) {
    el(id).value = state.text[id] || '';
    el(id).addEventListener('input', () => {
      state.text[id] = el(id).value;
      if (el('reading').contains(el(id))) el('reading-note').textContent = '';
      save();
    });
  }
  for (const name of columns) {
    const label = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox'; box.value = name; box.checked = state.changed.includes(name);
    box.onchange = () => {
      state.changed = Array.from(el('changes').querySelectorAll(':checked'), input => input.value);
      el('reading-note').textContent = ''; save();
    };
    label.append(box, name); el('changes').append(label);
  }
  const norm = value => value.trim().toUpperCase().replace(/\s+/g,'');
  el('check-reading').onclick = () => {
    const match = norm(el('part').value) === '센서고정판' && norm(el('number').value) === 'SB-07'
      && norm(el('revision').value) === 'A';
    const changed = state.changed.length === 2 && ['날짜','개정'].every(name => state.changed.includes(name));
    el('reading-note').textContent = !match ? '도면 가의 품명·도번·개정 칸을 다시 읽어 입력값과 비교하세요.'
      : !changed ? '읽은 값이 맞습니다. 도면 가와 나의 같은 칸을 한 쌍씩 비교해 표시를 확인하세요.'
      : '읽은 값과 바뀐 칸을 확인했습니다. 적은 질문을 소리 내어 묻고 짝에게 마우스를 넘겨주세요.';
  };
  function render() {
    const {round, phase} = state;
    const finished = phase === 'finish';
    el('round-title').textContent = finished ? '두 번의 출고를 마쳤습니다' : round ? '두 번째 출고 · 역할 바꾸기' : '첫 출고 · 축 커버 도면 보관함';
    el('order').textContent = finished ? orders[0] : orders[round];
    el('role').textContent = {choose:round ? '첫 검사자가 출고자가 됩니다. 새 지시로 도면 한 장을 고르세요.' : '출고자가 먼저 한 장을 골라 검사자에게 건네세요.',
      inspect:'검사자에게 마우스를 넘기세요. 건네받은 카드의 두 칸을 읽고, 위 지시와 대조하세요.',
      approved:'검사를 마친 도면입니다.', finish:'첫 지시의 세 후보입니다. 인계문을 읽으며 짝과 대조하세요.'}[phase];
    el('stock').replaceChildren();
    const onlySelected = phase === 'inspect' || phase === 'approved';
    el('stock').classList.toggle('inspect', onlySelected);
    cards.forEach((card, i) => {
      if (onlySelected && state.card !== i) return;
      const item = document.createElement('div'); item.className = 'card';
      const img = el('card-art').content.children[i].cloneNode(true);
      img.alt = '도면 '+card.name+' · 축 커버 · AL6061 · '+card.number+' · 개정 '+card.revision+' · '+card.length+' mm · 척도 '+card.scale;
      item.append(img);
      if (phase === 'choose') {
        const button = document.createElement('button');
        button.textContent = '도면 '+card.name+' 건네기';
        button.onclick = () => {
          state.card = i; state.phase = 'inspect'; state.note = '';
          for (const id of ['seen-number','seen-revision']) state.text[id] = el(id).value = '';
          save(); render(); el('seen-number').focus();
        };
        item.append(button);
      }
      el('stock').append(item);
    });
    el('inspection').hidden = phase !== 'inspect';
    el('decision').textContent = state.note;
    el('advance').hidden = phase !== 'approved';
    el('advance').textContent = round ? '처음 작업 인계하기' : '역할 바꾸고 재출고하기';
    el('handover').hidden = !finished;
  }
  function inspect(approve) {
    if (state.phase !== 'inspect') return;
    const card = cards[state.card];
    const readCorrectly = norm(el('seen-number').value) === card.number && norm(el('seen-revision').value) === card.revision;
    const fits = card.number === 'SC-03' && card.revision === ['C','B'][state.round];
    if (!readCorrectly) state.note = '검사 기록은 카드에서 옮깁니다. 건네받은 카드의 도번과 개정을 다시 확인하세요.';
    else if (fits !== approve) state.note = approve
      ? '지시와 다른 칸이 있습니다. 두 값을 짝에게 읽어 주고 반려 여부를 다시 판단하세요.'
      : '두 칸을 다시 대조하세요. 지시와 카드가 모두 일치하면 승인할 수 있습니다.';
    else {
      const label = approve ? '승인' : '반려';
      state.history.push((state.round + 1)+'차 출고 · 도면 '+card.name+' · '+card.number+' · 개정 '+card.revision+' · '+label);
      state.phase = approve ? 'approved' : 'choose';
      state.note = approve ? '승인했습니다. 짝에게 이 도면의 전체 길이를 읽어 주세요.' : '반려 기록을 남겼습니다. 출고자에게 마우스를 돌려주고 다시 고르세요.';
    }
    save(); render();
    if (state.phase === 'choose') el('stock').querySelector('button').focus();
    if (state.phase === 'approved') el('advance').focus();
  }
  el('approve').onclick = () => inspect(true);
  el('send-back').onclick = () => inspect(false);
  el('advance').onclick = () => {
    if (state.phase !== 'approved') return;
    if (state.round === 0) { state.round = 1; state.phase = 'choose'; state.card = null; }
    else state.phase = 'finish';
    state.note = ''; save(); render(); el('round-title').focus();
  };
  el('download').onclick = () => {
    if (state.phase !== 'finish') return;
    for (const id of ['handover-a','handover-b']) {
      if (!el(id).value.trim()) {
        el('download-note').textContent = '두 사람이 각자 쓴 인계문을 한 줄씩 남겨 주세요.'; el(id).focus(); return;
      }
    }
    const report = ['표제란 실습 기록','', '센서 고정판 판독', ['part','number','revision'].map(id=>el(id).value).join(' · '),
      '달라진 칸　'+state.changed.join(', '), '작업자에게 되물을 말　'+el('question').value,'','축 커버 출고 기록',...state.history,
      '', 'M-42 인계 · 첫 출고자　'+el('handover-a').value,'M-42 인계 · 첫 검사자　'+el('handover-b').value].join('\r\n');
    const url = URL.createObjectURL(new Blob(['\ufeff',report], {type:'text/plain;charset=utf-8'}));
    const link = document.createElement('a'); link.href = url; link.download = '표제란-짝실습.txt'; link.click();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
    el('download-note').textContent = '실습 기록 파일을 만들었습니다.';
  };
  function selectPeriod() {
    const dispatch = location.hash === '#dispatch';
    el('reading').hidden = dispatch; el('dispatch').hidden = !dispatch;
    for (const name of ['basics','names','compare']) el(name).hidden = name !== state.readingStep;
    el('demonstration').hidden = state.pairStarted;
    el('pair-work').hidden = !state.pairStarted;
    document.querySelectorAll('.periods a').forEach(a=>{
      if (a.hash === (dispatch ? '#dispatch' : '#reading')) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
  }
  function beginStep(step) {
    state.readingStep = step; save(); selectPeriod(); el(step).scrollIntoView({block:'start'});
  }
  el('try-names').onclick = () => beginStep('names');
  el('names').addEventListener('firstchoice', event => { state.firstChoice = event.detail; save(); });
  el('start-reading').onclick = () => beginStep('compare');
  el('start-pair').onclick = () => {
    state.pairStarted = true; save(); selectPeriod(); el('round-title').focus();
  };
  el('reset').onclick = () => {
    if (!confirm('이 탭에 있는 판독·출고 기록과 인계문을 비울까요?')) return;
    state = fresh();
    for (const id of fields) el(id).value = '';
    el('changes').querySelectorAll('input').forEach(box => { box.checked = false; });
    el('reading-note').textContent = el('download-note').textContent = '';
    markFirstChoice(el('names').querySelector('.name-prompt'), '');
    el('demonstration').querySelectorAll('details').forEach((item, i) => item.open = i === 0);
    save(); location.hash = 'reading'; render(); selectPeriod();
  };
  window.addEventListener('hashchange', selectPeriod);
  markFirstChoice(el('names').querySelector('.name-prompt'), state.firstChoice);
  render(); selectPeriod();
})();
