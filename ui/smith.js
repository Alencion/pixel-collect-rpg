// PROTOTYPE - NOT FOR PRODUCTION
// #smith 화면 UI (team-ui). index.html 본 스크립트 뒤에 실린다: 전역 함수를 덮어써서 화면 표시만 바꾼다
// 규칙(RECIPES·tune·addItem·조합 판정·칸 보정)은 그대로. 표시·배치·이동(show)·토스트만 바꾼다. design/ux/smith.md
(()=>{
// 작은 픽셀 아이콘: 문자열 격자를 SVG 사각형으로 (이모지 대신)
const PX={ok:['......#','.....##','#...##.','##.##..','.###...','..#....'],no:['#....#','##..##','.####.','..##..','.####.','##..##','#....#'],
  q:['.####.','##..##','....##','...##.','..##..','......','..##..'],lock:['..##..','.#..#.','.#..#.','######','##..##','######'],x:['#...#','##.##','.###.','##.##','#...#']};
const px=(k,c,s=14)=>{const g=PX[k],w=g[0].length,h=g.length;let r='';g.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch==='#')r+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}));
  return `<svg class="px" viewBox="0 0 ${w} ${h}" width="${s}" height="${s*h/w}" fill="${c}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`};
const OK='#2f7a3a',NO='#b03030';
const own=k=>S.items[k]||0,known=r=>!r.hidden||S.rcp.includes(r.out),nm=k=>slotView(k).name;
const ico=(k,sz)=>`<img src="${slotView(k).img}" style="width:${sz}px;height:${sz}px;image-rendering:pixelated" alt="">`;
const chip=(k,have,need)=>{const ok=have===need;return `<span class="mchip ${ok?'ok':'no'}">${px(ok?'ok':'no',ok?OK:NO,12)}${nm(k)} ${have}/${need}</span>`};
let book=false,tipShown=false,hold=null,shake=false;

// 칸에 든 것에 가장 가까운 "알려진" 조합법: 정확히 맞는 재료 수가 가장 많은 것, 같으면 RECIPES 순서
function bestRecipe(cnt){const keys=Object.keys(cnt);if(!keys.length)return null;let b=null;
  RECIPES.filter(known).forEach(r=>{const a=Object.entries(r.in);if(!a.some(([k])=>cnt[k]))return;const ex=a.filter(([k,n])=>cnt[k]===n).length;if(!b||ex>b.exact)b={r,exact:ex}});
  if(b){const a=Object.entries(b.r.in);b.match=a.length===keys.length&&a.every(([k,n])=>cnt[k]===n)}return b}
const counts=()=>{const c={};mslots.forEach(s=>{if(s)c[s.k]=(c[s.k]||0)+s.n});return c};
// 카드 1개 넣기. 못 넣으면 이유를 토스트로 하고 false
function addOne(k,quiet){const cnt=counts();if(own(k)<=(cnt[k]||0)){if(!quiet)toast(k.startsWith('e:')&&!own(k)&&wornBy(k.slice(2)).length?'착용 중인 장비입니다 · 용병단에서 해제하세요':`남은 ${nm(k)}이(가) 없습니다`,true);return false}
  const c=mslots.find(c=>c&&c.k===k);if(c)c.n++;else{const j=mslots.indexOf(null);if(j<0){if(!quiet)toast('조합 칸이 가득 찼습니다',true);return false}mslots[j]={k,n:1}}return true}
const stopHold=()=>{if(hold){clearTimeout(hold.t);hold=null}};
['pointerup','pointercancel'].forEach(ev=>window.addEventListener(ev,stopHold));
window.addEventListener('pointermove',e=>{if(hold&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>8)stopHold()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&book&&scr==='smith'){book=false;renderSmith()}});

function genView(){const have=own('awf'),need=tune.awf_per_stone,can=Math.floor(have/need),short=need-have%need,open=awOpen();
  const shortTxt=`<span class="short">조각 ${short} 부족</span>`;
  const src=(icon,t,sub,go,lbl,lock)=>`<div class="msrc${lock?' locked':''}"><img src="${icon}" alt=""><div><b>${t}</b><br><span class="small">${lock?px('lock','#3b2a18',12)+' '+AWF_FROM()+'챕터 진입 시 열림':sub}</span></div><button data-src="${go}">${lock?px('lock','#3b2a18',12):''}${lbl} ▶</button></div>`;
  return `<div class="mcols"><div class="mbox mleft mgen"><div class="mhead"><img src="${AWK_URL}" alt=""><div><b class="mh">각성석 만들기</b><br><span class="small">조각 ${need}개를 녹여 각성석 1개를 만듭니다.</span></div></div>
    <div class="flow"><span class="chip"><img src="${AWF_URL}" class="ci" alt=""> 조각 ×${need}</span><span class="arr">▶</span><span class="chip"><img src="${AWK_URL}" class="ci" alt=""> 각성석 ×1</span></div>
    <div class="mbar"><span>보유 조각</span><div class="bar${have>=need?' full':''}"><div style="width:${Math.min(100,have/need*100)}%"></div></div><b>${have}/${need}</b></div>
    <div>보유 각성석 <b>${own('awk')}</b>개</div>
    <div class="mact"><button id="smith1" class="${can?'primary':'short'}">1개 만들기${can?'':shortTxt}</button><button id="smithAll" class="${can?'':'short'}">모두 만들기 (${can}개)${can?'':shortTxt}</button></div></div>
  <div class="mbox mright"><b class="mh">조각·각성석 얻는 곳</b>
    ${src(ICURL.map,`보스 스테이지 (${AWF_FROM()}챕터부터)`,'보스를 이기면 조각이 나옵니다','chap','모험',!open)}
    ${src(ICURL.gate,'던전 · 각성의 시련','조각을 얻는 던전','dun','던전',!open)}
    ${src(ICURL.guild,'각성석 구매','길드 교환 / 잼 상점','guild','길드',false)}</div></div>`}

function mixView(cnt,inv){const b=bestRecipe(cnt),used=mslots.filter(Boolean).length,any=used>0,m=b&&b.match;
  const res=m?`<div class="mres match" id="mixRes" title="${EQUIP[b.r.out].name}">${px('ok',OK,14)}${ico('e:'+b.r.out,56)}<span>${EQUIP[b.r.out].name}</span></div>`
    :any?`<div class="mres unk" id="mixRes">${px('q','#6e5234',28)}<span>알 수 없는 조합</span></div>`:`<div class="mres" id="mixRes"><span>결과</span></div>`;
  const prog=b&&any?`<div class="mprog"><b>${EQUIP[b.r.out].name}:</b> ${Object.entries(b.r.in).map(([k,n])=>chip(k,cnt[k]||0,n)).join('')}</div>`:'<div class="mprog"></div>';
  const card=k=>{const v=k.startsWith('e:')?{...slotView(k),st:EQUIP[k.slice(2)].tier||1}:itemView(k),left=own(k)-(cnt[k]||0),worn=k.startsWith('e:')&&!own(k);
    return `<div class="card s${v.st}${left>0?'':' used'}" data-mi="${k}"><img src="${v.img}" alt=""><div class="cn">${v.name}</div><div class="small">×${Math.max(0,left)}</div>${left>0?'':`<span class="band">${worn?'착용 중':'모두 넣음'}</span>`}</div>`};
  const empty=mtab==='equip'?`장비가 없습니다 · 길드에서 살 수 있습니다<br><button data-src="guild">길드 ▶</button>`:`재료가 없습니다 · 1챕터(숲) 스테이지에서 모으세요<br><button data-src="chap">모험 ▶</button>`;
  return `<div class="mcols"><div class="mbox mleft"><b class="mtitle">조합 칸 <span class="small">${used}/9 칸</span></b>
    <div class="mgridrow"><div class="mslots${shake?' shake':''}">${mslots.map((c,j)=>c?`<div class="ms on" data-ms="${j}" title="${nm(c.k)}">${ico(c.k,56)}<span class="mcnt">×${c.n}</span><span class="mnm">${nm(c.k)}</span><button class="mx" data-mx="${j}" aria-label="칸 비우기">${px('x','#f4ead2',12)}</button></div>`:`<div class="ms" data-ms="${j}"></div>`).join('')}</div>
      <span class="marr">▶</span>${res}</div>
    ${prog}
    <div class="mact"><button id="mixClr" ${any?'':'disabled'}>비우기</button><button id="bookBtn"><img src="${ICURL.book}" alt="">조합법</button><button id="mixBtn" class="${m?'primary':''}">조합</button></div></div>
  <div class="mbox mright"><div class="tabs sub"><button data-mt="equip" class="${mtab==='equip'?'on':''}">장비</button><button data-mt="mat" class="${mtab==='mat'?'on':''}">재료</button></div>
    <div class="small mnote">${mtab==='equip'?'착용 중인 장비는 넣을 수 없습니다 (해제 후 사용)':'1챕터(숲) 몬스터와 보스가 떨어뜨립니다.'}</div>
    <div class="grid" id="mixGrid">${inv.map(card).join('')}</div>${inv.length?'':`<div class="mempty">${empty}</div>`}</div></div>`+(book?bookView():'')}

function bookView(){return `<div class="mpop" id="rcpPop"><div class="mpopIn"><div class="mpopHd"><b>조합법</b><button class="mclose" id="bookX" aria-label="닫기">${px('x','#f4ead2',16)}</button></div><div class="mpopList">${RECIPES.map((r,i)=>{const e=EQUIP[r.out];
  if(!known(r))return `<div class="rcpRow unk">${px('q','#efe3c6',24)}<div><b>???</b> <span class="small">숨겨진 조합법 · 재료를 맞춰 보면 찾을 수 있습니다</span></div></div>`;
  return `<div class="rcpRow">${ico('e:'+r.out,32)}<div class="rcpTx"><b>${e.name}</b> <span class="small">${eqDesc(e)}</span><div class="rcpChips">${Object.entries(r.in).map(([k,n])=>chip(k,Math.min(own(k),n)===n?n:own(k),n)).join('')}</div></div><button data-fill="${i}">재료 넣기</button></div>`}).join('')}</div></div></div>`}

window.renderSmith=function(){if(scr!=='smith')return;const body=$('smithBody'),g0=$('mixGrid'),st=g0?g0.scrollTop:0,mtab0=mtab;
  const dot=own('awf')>=tune.awf_per_stone?'<span class="badge dot"></span>':'';
  const tabs=`<div class="tabs top"><button data-smt="mix" class="${smtab==='mix'?'on':''}">조합</button><button data-smt="gen" class="${smtab==='gen'?'on':''}">재료${dot}</button></div>`;
  if(smtab==='gen'){body.innerHTML=tabs+genView();const need=tune.awf_per_stone,can=Math.floor(own('awf')/need);
    const make=n=>{if(n<1||own('awf')<n*need){toast(`각성석의 조각이 ${need-own('awf')%need}개 더 필요합니다`,true);return}addItem('awf',-n*need);addItem('awk',n);save();refresh();toast(`각성석 ${n}개 제작`)};
    $('smith1').onclick=()=>make(1);$('smithAll').onclick=()=>make(can)}
  else{const cnt={};let cut=false;mslots.forEach((c,j)=>{if(!c)return;const n=Math.min(c.n,own(c.k)-(cnt[c.k]||0));if(n<c.n)cut=true;c.n=n;if(c.n<=0)mslots[j]=null;else cnt[c.k]=(cnt[c.k]||0)+c.n}); // 가진 것보다 많이 들어간 칸은 줄인다(원래 규칙)
    if(cut)toast('보유량이 줄어 칸을 조정했습니다');
    const inv=(mtab==='equip'?Object.keys(EQUIP).filter(k=>own('e:'+k)>0||wornBy(k).length).map(k=>'e:'+k):Object.keys(MATS).map(m=>'m:'+m).filter(k=>own(k)>0));
    body.innerHTML=tabs+mixView(cnt,inv);shake=false;
    const g=$('mixGrid');if(g&&mtab===mtab0)g.scrollTop=st;
    if(!tipShown){tipShown=true;toast('카드를 누르면 1개, 누르고 있으면 계속 들어갑니다')}
    body.querySelectorAll('[data-mt]').forEach(b=>b.onclick=()=>{mtab=b.dataset.mt;renderSmith()});
    body.querySelectorAll('[data-mi]').forEach(b=>{b.onpointerdown=e=>{if(e.button>0)return;const k=b.dataset.mi,c0=counts()[k]||0;stopHold();if(!addOne(k))return;
      const br=bestRecipe(counts()),need=br&&br.r.in[k],stopAt=need&&c0<need?need:Infinity;
      hold={x:e.clientX,y:e.clientY,t:0};const h=hold,tick=d=>{h.t=setTimeout(()=>{if(hold!==h)return;if((counts()[k]||0)>=stopAt||!addOne(k,true)){stopHold();renderSmith();return}renderSmith();tick(Date.now()-h.s>1000?40:80)},d)};h.s=Date.now();tick(300);renderSmith()}});
    body.querySelectorAll('[data-ms]').forEach(b=>{const j=+b.dataset.ms;b.onclick=e=>{const c=mslots[j];if(!c){toast('오른쪽 카드를 눌러 넣으세요');return}if(e.target.closest('[data-mx]')){mslots[j]=null}else if(--c.n<=0)mslots[j]=null;renderSmith()};b.oncontextmenu=e=>{e.preventDefault();mslots[j]=null;renderSmith()}});
    $('mixRes').onclick=()=>{const b=bestRecipe(cnt);if(b&&b.match){const e=EQUIP[b.r.out];toast(`${e.name} · ${eqDesc(e)}`)}};
    $('mixClr').onclick=()=>{mslots.fill(null);renderSmith()};
    $('bookBtn').onclick=()=>{book=true;renderSmith()};
    if(book){$('bookX').onclick=()=>{book=false;renderSmith()};const p=$('rcpPop');p.onclick=e=>{if(e.target===p){book=false;renderSmith()}};p.oncontextmenu=e=>{e.preventDefault();book=false;renderSmith()};
      p.querySelectorAll('[data-fill]').forEach(b=>b.onclick=()=>{const r=RECIPES[+b.dataset.fill];mslots.fill(null);let j=0;Object.entries(r.in).forEach(([k,n])=>{const m=Math.min(own(k),n);if(m>0)mslots[j++]={k,n:m}});book=false;renderSmith()})}
    $('mixBtn').onclick=()=>{const keys=Object.keys(cnt);if(!keys.length){toast('칸에 재료를 넣으세요',true);return}
      const r=RECIPES.find(r=>{const a=Object.entries(r.in);return a.length===keys.length&&a.every(([k,n])=>cnt[k]===n)});
      if(!r||Object.entries(r.in).some(([k,n])=>own(k)<n)){shake=true;renderSmith();toast('맞는 조합법이 없습니다 · 재료는 그대로입니다',true);return}
      Object.entries(r.in).forEach(([k,n])=>addItem(k,-n));addItem('e:'+r.out);mslots.fill(null);const found=r.hidden&&!S.rcp.includes(r.out);if(found)S.rcp.push(r.out);
      save();refresh();ask(`${found?'<b>숨겨진 조합법을 찾았습니다!</b><br>':''}<img src="${EQURL[r.out]}" style="width:64px;height:64px;image-rendering:pixelated"><br><b>${EQUIP[r.out].name}</b>을(를) 만들었습니다.<br><span class="small">${eqDesc(EQUIP[r.out])}</span>`)}}
  body.querySelectorAll('[data-src]').forEach(b=>b.onclick=()=>{const go=b.dataset.src;if(go!=='guild'&&!awOpen()){toast(`${AWF_FROM()}챕터 진입 시 열립니다`,true);return}
    if(go==='dun')dgtab='aw';if(go==='guild')gtab='trade';show(go)});
  body.querySelectorAll('[data-smt]').forEach(b=>b.onclick=()=>{smtab=b.dataset.smt;book=false;renderSmith()})};
})();
