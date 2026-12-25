// PROTOTYPE - NOT FOR PRODUCTION
// #quest 화면 UI (team-ui). index.html 본 스크립트 뒤에 실린다: 전역 함수를 덮어써서 화면 표시만 바꾼다
// 규칙(보상·순서·잠금·초기화)은 그대로: ok()/dOk/sqOk/giveRw/claimMain 과 원래 받기 코드와 같은 문장만 부른다. 사양: design/ux/quest.md
(()=>{
  const GL={gems:'◆',rgems:'♦',gold:'●',meat:'🍖'}; // 화면 전체의 iconize()가 픽셀 아이콘으로 바꾼다
  const CK='<img class="qck" alt="✔" src="data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="crispEdges"><path fill="#2f7a3a" d="M6 1h2v2H7v1H6v1H5v1H4v1H2V6H1V5H0V3h2v1h1v1h1V4h1V3h1z"/></svg>')+'">';
  const LOCKLBL=`1-${LEN[0]} 클리어`,LOCKMSG=`1장 숲 보스(1-${LEN[0]})를 클리어하면 열립니다`,MAINLOCK='이전 퀘스트를 먼저 완료하세요';
  const SCRIC={chap:'map',col:'roster',guild:'guild',sum:'summon',dun:'gate',temple:'temple'};
  const DTG={win:'chap',meat:'chap',kill:'chap',lv:'col',free:'guild',sum:'sum',dg:'dun'};
  const STG={kill:'chap',chap:'chap',star:'chap',alv:'chap',unit:'guild',rank:'temple',pull:'sum',lv:'col',dglv:'dun'};
  const rwChip=r=>Object.entries(r).map(([k,n])=>`<span class="qrw">${GL[k]||RES[k].n+' '}${n.toLocaleString()}</span>`).join(''); // 아이콘이 없는 보상(던전 입장권)은 이름으로
  const rwLine=r=>Object.entries(r).map(([k,n])=>`${GL[k]||''}${RES[k].n} +${n.toLocaleString()}`).join(' · ');
  const mainTarget=q=>{if(QUESTS.indexOf(q)>=GUIDED||NOGUIDE.has(q.t)||!QG[q.t])return 'chap';
    const s=QG[q.t]().find(x=>x[0]==='lobby'),m=s&&s[1].match(/data-go="(\w+)"/);return m?m[1]:'chap'};
  const resetTxt=()=>`${perClock('day').left.replace(/\s*변경$/,'')} 초기화`;
  let acts=[],openDone=false,lockUntil=0,busy=false,lastDay=S.dq&&S.dq.d;

  // 머리줄: 탭 + 오른쪽 안내 + 모두 받기 (DOM만 옮긴다. 탭 onclick은 원래 것 그대로)
  const sec=$('quest'),top=document.createElement('div');top.className='qtop';
  sec.insertBefore(top,sec.firstChild);top.append(sec.querySelector('.tabs'),$('qHead'));
  const all=document.createElement('button');all.id='qAll';all.className='primary';top.appendChild(all);

  const pulse=()=>['gold','gems','rgems'].forEach(id=>{const e=$(id)&&$(id).parentNode;e&&e.animate&&e.animate([{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:350})});
  const snap=()=>({gold:S.gold,gems:S.gems,rgems:S.rgems,meat:S.meat,tix_gold:S.tix.gold,tix_aw:S.tix.aw});
  const diff=(a,b)=>Object.keys(a).filter(k=>b[k]>a[k]).map(k=>`${GL[k]||RES[k].n+' '}${(b[k]-a[k]).toLocaleString()}`).join(' ');
  const btn=(i,st,lbl,extra='')=>`<button class="qb ${st}${extra}" data-i="${i}">${lbl}</button>`;
  const label=(x)=>({ok:'받기',go:x.go?'이동 ▶':'진행 중',done:CK+'완료',lock:'🔒 '+(x.lockLbl||LOCKLBL)})[x.st];
  const add=x=>(acts.push(x),acts.length-1);
  const bar=(cur,n)=>`<div class="qbr"><div class="qbar${cur>=n?' full':''}"><div style="width:${Math.min(1,cur/n)*100}%"></div></div><span class="qn">${Math.min(cur,n).toLocaleString()}/${n.toLocaleString()}</span></div>`;
  const row=x=>{const i=add(x);return `<div class="qrow ${x.st}"><img class="qic" src="${ICURL[SCRIC[x.go]||'quest']}"><div class="qi"><div class="qt"><b>${x.t}</b>${rwChip(x.r)}</div><div class="qd">${x.d}</div>${bar(x.cur,x.n)}</div>${btn(i,x.st+(x.st==='go'&&!x.go?' nogo':''),label(x))}</div>`};
  const ord={ok:0,go:1,lock:2,done:3};

  window.renderQuests=function(){const D=dq(),c=qClaims(),dot=n=>n?'<span class="badge dot"></span>':'';
    $('bdQm').innerHTML=dot(c.main);$('bdQd').innerHTML=dot(c.day);$('bdQs').innerHTML=dot(c.sub);
    document.querySelectorAll('[data-qtab]').forEach(b=>b.classList.toggle('on',b.dataset.qtab===qtab));
    if(scr!=='quest')return;
    if(lastDay&&D.d!==lastDay)toast('일일 퀘스트가 초기화되었습니다');lastDay=D.d;
    acts=[];let h='',n=0;
    if(qtab==='main'){const now=S.q||0,L=QUESTS.length;$('qHead').textContent=`진행 ${Math.min(now,L)}/${L} · 순서대로 진행`;
      const q=QUESTS[now];
      if(!q)h=`<div class="qhero alldone"><div class="qi"><div class="qt"><b>${CK}모든 메인 퀘스트를 완료했습니다</b></div><div class="qd">일일·서브 퀘스트를 확인하세요</div></div></div>`;
      else{const ok=q.ok(),[,x,y]=q.p().match(/(\d+)\/(\d+)/),go=mainTarget(q),
          i=add({st:ok?'ok':'go',t:`${now+1}. ${q.t}`,d:q.d,cur:+x,n:+y,go,act:claimMain,r:q.r});
        h=`<div class="qhero"><img class="qic" src="${ICURL.quest}"><div class="qi"><div class="qcap">현재 퀘스트</div><div class="qt"><b>${now+1}. ${q.t}</b><span class="qrl">보상 ${rwChip(q.r)}</span></div><div class="qd">${q.d}</div>${bar(+x,+y)}</div><button id="qHeroBtn" class="qb ${ok?'ok':'go'}" data-i="${i}">${ok?'받기':'이동 ▶'}</button></div>`;
        const nx=QUESTS.slice(now+1,now+4);
        if(nx.length)h+=`<div class="qlbl">다음 퀘스트</div><div class="qtiles">${nx.map((t,k)=>{const j=add({st:'lock',t:`${now+k+2}. ${t.t}`,lockMsg:MAINLOCK});
          return `<button class="qtile" data-i="${j}"><b>${now+k+2}. ${t.t}</b>${rwChip(t.r)}<span class="qlk">🔒</span></button>`}).join('')}</div>`;
        const rest=L-now-4;if(rest>0)h+=`<div class="qlbl">이후 ${rest}개</div>`}
      const done=Math.min(now,L);
      if(done){h+=`<button class="qtog" data-tog="1">완료한 퀘스트 ${done}개 ${openDone?'▲':'▼'}</button>`;
        if(openDone)h+=`<div class="qgrid">${QUESTS.slice(0,done).map((q,k)=>({q,k})).reverse().map(({q,k})=>{const n=+q.p().match(/(\d+)\/(\d+)/)[2];
          return row({st:'done',t:`${k+1}. ${q.t}`,d:q.d,cur:n,n,r:q.r})}).join('')}</div>`}}
    else if(qtab==='day'){
      const open=dOpen(),got=open.filter(q=>D.got[q.k]).length,st=D.got.all?'done':got===open.length?'ok':'go';
      n=c.day;$('qHead').innerHTML=`⏱ ${resetTxt()}`;
      const bi=add({st,t:'오늘의 보너스',d:'',cur:got,n:open.length,r:DAILY_ALL,act:()=>{giveRw(DAILY_ALL);D.got.all=1},daily:1,whyGo:`오늘 열린 일일 퀘스트 보상을 모두 받으면 · ${got}/${open.length}`});
      h=st==='done'?`<div class="qstrip done">${CK}<b>오늘 보상을 모두 받았습니다 · ${resetTxt()}</b></div>`
        :`<div class="qstrip ${st}"><b>오늘의 보너스</b><div class="qseg">${open.map((q,k)=>`<i class="${k<got?'on':''}"></i>`).join('')}</div><span class="qn">${got}/${open.length} 받음</span><span class="qd">오늘 열린 일일 퀘스트 보상을 모두 받으면</span>${rwChip(DAILY_ALL)}${btn(bi,st==='ok'?'ok':'go nogo',st==='ok'?'받기':'진행 중')}</div>`;
      const rows=DAILY.map(q=>{const st=q.lock&&q.lock()?'lock':D.got[q.k]?'done':dOk(q)?'ok':'go';
        return {st,t:q.t,d:q.d,cur:D.c[q.k]||0,n:q.n,r:q.r,go:DTG[q.k],daily:1,lockMsg:LOCKMSG,act:()=>{giveRw(q.r);D.got[q.k]=1}}});
      h+=`<div class="qgrid">${rows.sort((a,b)=>ord[a.st]-ord[b.st]).map(row).join('')}</div>`}
    else{n=c.sub;$('qHead').textContent='단계별 업적 · 받으면 다음 단계가 열립니다';
      const rows=SUBQ.map(q=>{const i=sqAt(q),end=i>=q.tiers.length,[n,r]=q.tiers[Math.min(i,q.tiers.length-1)],st=q.lock&&q.lock()?'lock':end?'done':sqOk(q)?'ok':'go';
        return {st,t:end?`${q.t}`:`${q.t} ${i+1}/${q.tiers.length}`,d:end?`모든 단계 완료 ${q.tiers.length}/${q.tiers.length}`:q.d(n),cur:q.v(),n,r,go:STG[q.g],lockMsg:LOCKMSG,act:()=>{giveRw(r);S.sq[q.g]=i+1}}});
      h=`<div class="qgrid">${rows.sort((a,b)=>ord[a.st]-ord[b.st]).map(row).join('')}</div>`}
    all.textContent=`모두 받기 (${n})`;all.classList.toggle('hidden',!n);
    $('qList').innerHTML=h};

  // 목록 버튼 하나의 위임 처리: 받기 → 원래 받기 문장, 이동 → 로비 버튼과 같은 이동, 나머지 → 이유 토스트 (죽은 탭 없음)
  $('qList').addEventListener('click',e=>{const tg=e.target.closest('[data-tog]');if(tg){openDone=!openDone;renderQuests();return}
    const b=e.target.closest('[data-i]');if(!b||Date.now()<lockUntil)return;const x=acts[+b.dataset.i];if(!x)return;
    if(x.st==='ok'){lockUntil=Date.now()+300;x.act();save();refresh();toast(rwLine(x.r));pulse();return}
    if(x.st==='lock')return toast(x.lockMsg||MAINLOCK,true);
    if(x.st==='done')return toast('이미 받았습니다'+(x.daily?` · ${resetTxt()}`:''));
    if(x.go){const lb=document.querySelector(`#lobby [data-go="${x.go}"]`);
      if(lb&&lb.disabled)return toast(LOCKMSG,true);
      if(lb)lb.click();else{colBack='lobby';show(x.go)}return}
    toast(x.whyGo||`${x.t} · ${x.d} ${Math.min(x.cur,x.n).toLocaleString()}/${x.n.toLocaleString()}`)});

  // 모두 받기: 받을 수 있는 줄마다 원래 받기 문장을 그대로 부르고(줄마다 ok 다시 확인), 토스트는 한 번
  all.onclick=()=>{if(busy)return;busy=true;try{const a=snap(),D=dq();let k=0;
    if(qtab==='day'){dOpen().forEach(q=>{if(dOk(q)){giveRw(q.r);D.got[q.k]=1;k++}});if(dAllOk()&&!D.got.all){giveRw(DAILY_ALL);D.got.all=1;k++}}
    else if(qtab==='sub'){for(let g=0;g<200;g++){const q=SUBQ.find(sqOk);if(!q)break;const i=sqAt(q);giveRw(q.tiers[i][1]);S.sq[q.g]=i+1;k++}}
    if(!k)return;lockUntil=Date.now()+300;save();refresh();toast(`보상 ${k}개 받음 · ${diff(a,snap())}`);pulse()}finally{busy=false}};

  // 가이드: 퀘스트 화면에서는 [뒤로] 대신 현재 퀘스트 카드의 받기/이동을 반짝인다 (applyGuide의 이 한 갈래만 바뀜)
  const ag=applyGuide;
  window.applyGuide=function(){ag();if(scr!=='quest'||qtab!=='main')return;const q=questNow(),b=$('qHeroBtn');
    if(!q||NOGUIDE.has(q.t)||!b||!vis(b))return;document.querySelectorAll('.guide').forEach(e=>e.classList.remove('guide'));b.classList.add('guide')};
  if(typeof scr!=='undefined'&&scr==='quest')renderQuests();
})();
