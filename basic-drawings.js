/* 구멍 하나와 둥근 모서리 하나가 있는 60 × 36 × 12 mm 고정판.
   x는 왼쪽에서, y는 앞면에서 잰다. 모든 투상과 단면이 같은 수치를 사용한다. */
window.BasicDrawings = (() => {
  const parts = [
    {name:'가', x:18, y:12, diameter:10, radius:6},
    {name:'나', x:42, y:24, diameter:14, radius:4},
    {name:'다', x:30, y:18, diameter:8, radius:8}
  ];
  let serial=0;
  const ink='#203e40';
  const line=(x,y,x2,y2,style='')=>`<path d="M${x} ${y}L${x2} ${y2}" ${style}/>`;
  const label=(x,y,value,size=12)=>`<text x="${x}" y="${y}" fill="#204d4a" stroke="none" font-family="Malgun Gothic,sans-serif" font-size="${size}">${value}</text>`;
  const thin='stroke-width="1"';
  const center='stroke-width="1" stroke-dasharray="10 3 2 3"';
  const hidden='stroke-width="1.4" stroke-dasharray="5 3"';
  function plan(p,{dims=false,cut=false,centres=true}={}){
    const x=p.x*3,y=(36-p.y)*3,r=p.diameter*1.5,corner=p.radius*3;
    let out=`<path fill="#edf1eb" d="M0 108V0H${180-corner}a${corner} ${corner} 0 0 1 ${corner} ${corner}V108Z"/><circle fill="white" cx="${x}" cy="${y}" r="${r}"/>`;
    if(centres)out+=line(x-r-6,y,x+r+6,y,center)+line(x,y-r-6,x,y+r+6,center);
    if(dims){
      const tip=(a,b,angle)=>`<path transform="translate(${a} ${b}) rotate(${angle})" d="M0 0l6 -1.5v3z" fill="${ink}" stroke="none"/>`;
      const side=x>100?-1:1, tx=x+side*r*.707, ty=y-r*.707, elbow=x+side*(r+14), end=elbow+side*36;
      out+=line(tx,ty,elbow,y-r-13,thin)+tip(tx,ty,Math.atan2(y-r-13-ty,elbow-tx)*180/Math.PI)+line(elbow,y-r-13,end,y-r-13,thin)+label(Math.min(elbow,end),y-r-15,'Ø'+p.diameter,16);
      const ax=180-corner+corner*.707,ay=corner-corner*.707;
      out+=line(ax,ay,ax+12,ay-12,thin)+tip(ax,ay,-45)+label(ax+13,ay-8,'R'+p.radius,16);
      out+=line(0,113,0,132,thin)+line(180,113,180,132,thin)+line(0,126,180,126,thin)+
        '<path fill="'+ink+'" stroke="none" d="M0 126l8 -2v4zM180 126l-8 -2v4z"/>'+label(81,123,'60',15);
    }
    if(cut){
      out+=line(-10,y,190,y,'stroke-width="1.6" stroke-dasharray="13 3 2 3"');
      for(const ax of [-10,190])out+=line(ax,y+15,ax,y,'stroke-width="2"')+`<path d="M${ax} ${y}l-3 7h6z" fill="${ink}" stroke="none"/>`+label(ax-4,y+29,'A');
    }
    return out;
  }
  function elevation(p,side=false,section=false){
    const width=side?108:180, cx=(side?p.y:p.x)*3, r=p.diameter*1.5;
    if(section){
      const id='metal-'+(++serial);
      return `<defs><pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M-1 1l2 -2M0 7l7 -7M6 8l2 -2" stroke="#4f6964" stroke-width="1"/></pattern></defs><rect width="${width}" height="36" fill="white"/><rect width="${cx-r}" height="36" fill="url(#${id})"/><rect x="${cx+r}" width="${width-cx-r}" height="36" fill="url(#${id})"/>`+line(cx,-5,cx,41,center);
    }
    return `<rect width="${width}" height="36" fill="#edf1eb"/>`+line(cx-r,0,cx-r,36,hidden)+line(cx+r,0,cx+r,36,hidden)+line(cx,-5,cx,41,center);
  }
  const group=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
  function figure(type,p=parts[0]){
    let body,desc,box;
    if(type==='solid'){
      box='0 0 260 132';desc='비스듬히 본 고정판 · 앞면은 긴 쪽이고 구멍은 위아래로 관통한다';
      const c=p.radius*3;
      const outline=`M0 108V0H${180-c}a${c} ${c} 0 0 1 ${c} ${c}V108Z`;
      body=Array.from({length:20},(_,i)=>`<path transform="matrix(.96 .16 -.46 .43 57 ${29-i})" fill="#9bb3a8" stroke="#617e73" d="${outline}"/>`).join('')+
        '<g transform="matrix(.96 .16 -.46 .43 57 10)">'+plan(p,{centres:false})+'</g>'+
        '<path fill="#bfd1c8" d="M7.32 56.44l172.8 28.8v19l-172.8 -28.8z"/>'+
        '<path fill="#99b5ac" d="M180.12 85.24l'+(.46*(108-p.radius*3))+' '+(-.43*(108-p.radius*3))+'v19l'+(-.46*(108-p.radius*3))+' '+(.43*(108-p.radius*3))+'z"/>'+
        label(82,105,'앞');
    }else if(type==='views'){
      box='0 0 374 244';desc='제3각법 · 평면도, 정면도, 우측면도';
      body=group(18,11,plan(p))+label(78,138,'평면도')+group(18,165,elevation(p))+label(78,225,'정면도')+
           group(238,165,elevation(p,true))+label(261,225,'우측면도');
    }else if(type==='front'||type==='right'||type==='section'){
      const side=type==='right';box=side?'0 0 134 66':'0 0 206 66';
      desc={front:'앞에서 본 판 · 구멍 벽은 두 파선',right:'오른쪽에서 본 판 · 구멍 벽은 두 파선',section:'구멍 축을 지나는 단면 · 양쪽은 재료, 사이는 빈 공간'}[type];
      body=group(13,15,elevation(p,side,type==='section'));
      if(type==='section'){box='0 0 206 80';body+=label(88,72,'A–A',14);}
    }else{
      box=type==='dimensions'?'0 -8 248 173':'0 0 224 150';
      desc=type==='cut'?'평면도와 A–A 절단 위치·방향':type==='dimensions'?'평면도 · 구멍과 둥근 모서리, 판 너비의 치수':'위에서 본 판의 원형 구멍과 둥근 모서리';
      body=group(17,19,plan(p,{dims:type==='dimensions',cut:type==='cut'}));
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" role="img" aria-label="고정판 ${p.name} · ${desc}"><g stroke="${ink}" stroke-width="2.3" fill="none" stroke-linejoin="round">${body}</g></svg>`;
  }
  return {parts,figure};
})();
