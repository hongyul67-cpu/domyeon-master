'use strict';
function markFirstChoice(prompt, value) {
  const note = prompt.querySelector('[data-choice-note]');
  for (const button of prompt.querySelectorAll('[data-choice]')) {
    button.setAttribute('aria-pressed', String(button.dataset.choice === value));
  }
  note.textContent = !value ? '' : value === '확인'
    ? '어떤 정보를 물으면 두 장을 구별할 수 있을까요? 짝에게 먼저 말해 보세요.'
    : '도면 '+value+'를 골랐군요. 다른 장에도 같은 이름이 있습니다. 작업자가 원하는 장인지 어떻게 확인할까요?';
  prompt.parentElement.querySelector('[data-after-choice]').hidden = !value;
}
for (const prompt of document.querySelectorAll('.name-prompt')) {
  prompt.addEventListener('click', event => {
    const button = event.target.closest('[data-choice]');
    if (!button) return;
    markFirstChoice(prompt, button.dataset.choice);
    prompt.dispatchEvent(new CustomEvent('firstchoice', {bubbles:true, detail:button.dataset.choice}));
  });
}
