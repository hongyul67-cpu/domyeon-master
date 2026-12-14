'use strict';
// 학기 작업표의 2주 링크는 로컬 파일로 열어도 둘째 교시부터 시작한다.
const lessonQuery = new URLSearchParams(location.search);
if (lessonQuery.get('lessonStep') === 'compare') showSlide(2);
else if (lessonQuery.get('w') === '2' && lessonQuery.get('lessonStep') !== 'start') showSlide(3);

function openLinkedActivity() {
  const target = document.getElementById(location.hash.slice(1));
  const extra = document.getElementById('extra');
  if (target && extra.contains(target)) {
    extra.open = true;
    target.scrollIntoView();
  }
}
openLinkedActivity();
window.addEventListener('hashchange', openLinkedActivity);
