/* 도면읽기 허브의 전자칠판도 학생 활동지와 같은 그림을 사용한다. */
(() => {
  const deck=[];
  const plate={name:"라",x:36,y:10,diameter:12,radius:5};
  const exams={
    marks:['dimensions','새 고정판에서 둥근 모서리를 가공할 때 사용할 값은?', ['지름 12 mm','반지름 5 mm','판 전체 길이 60 mm'],1,'R5의 지시선은 둥근 모서리에 닿습니다. Ø12는 원형 구멍의 지름입니다.'],
    views:['plan','앞면이 아래쪽인 평면도입니다. 앞에서 보았을 때 숨은 구멍의 중심은 판의 좌우 어디에 놓일까요?', ['왼쪽 절반','정중앙','오른쪽 절반'],2,'평면도에서 구멍의 중심은 판 너비의 절반보다 오른쪽입니다. 정면도로 옮겨도 좌우 위치는 같습니다.'],
    section:['section','이 단면도에서 빗금이 끊긴 가운데 띠는 무엇입니까?', ['구멍 속의 빈 공간','빗금을 빠뜨린 재료','판 바깥의 모서리'],0,'절단면이 관통 구멍을 지나므로 가운데에는 재료가 없습니다. 잘린 재료에만 빗금을 넣습니다.']
  };
  for(const [topic,unit] of Object.entries(BasicLessons)){
    unit.slides.forEach(([title,type,body],i)=>{
      const key='basic-'+topic+'-'+i;
      window.LESSFIG[key]=()=>'<div style="max-width:480px;margin:auto">'+BasicDrawings.figure(type)+'</div>';
      const slide={u:'기초 판독 · '+unit.name,t:title,fig:key,activity:topic,cap:'고정판 가',pts:[body],ask:i===0?unit.prompt:unit.exit,reviewReason:body};
      if(i===0){
        const [drawing,q,o,a,e]=exams[topic];
        slide.assessment={q,o,a,e,svg:BasicDrawings.figure(drawing,plate).replace(/aria-label="[^"]*"/, 'aria-label="새 고정판 라의 '+unit.name+' 문제 도면"')};
      }
      deck.push(slide);
    });
  }
  const first=window.LESSON.findIndex(s=>s.activity==='intro');
  window.LESSON.splice(first+1,0,...deck);
})();
