// PROTOTYPE - NOT FOR PRODUCTION
// #guild 화면 UI (team-ui). index.html 본 스크립트 뒤에 실린다: 전역 함수를 덮어써서 화면 표시만 바꾼다
// 스펙: design/ux/guild.md. 가격·조건·횟수 제한·지급(give)은 원래 renderGuild()와 같다. 바뀌는 것은 표시·확인창·이동뿐
(()=>{
let gsel='rookie'; // 용병 고용 탭에서 고른 카드 (옆 패널에 자세히)
const CK=(rows,col)=>{const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');x.fillStyle=col;
  rows.forEach((r,y)=>[...r].forEach((p,i)=>p==='#'&&x.fillRect(i,y,1,1)));return c.toDataURL()};
const OK_URL=CK(['........','.......#','......##','#....##.','##..##..','.####...','..##....','........'],'#276b31'),
  NO_URL=CK(['##....##','###..###','.######.','..####..','..####..','.######.','###..###','##....##'],'#b03030');
const ck=y=>`<img class="ic" src="${y?OK_URL:NO_URL}" alt="${y?'충족':'미충족'}">`;
const CURN={gold:'골드',gems:'블루 잼',rgems:'레드 잼',paper:'찢어진 종이'};
// 확인 규칙 (스펙 §4a): 블루 잼 100 미만만 바로 산다. 레드 잼·골드·종이·₩는 항상 확인
const needAsk=(cur,price)=>!(cur==='gems'&&price<100);
// 가격 버튼 하나와 그 동작. 부족하면 빨간 숫자 + '부족', 누르면 토스트 (확인창 아님)
function buyBtn(box,{name,price,cur,verb='구매'},give,big){const C=CUR[cur],ico=C.ico(),have=C.have(),short=have<price;
  const b=document.createElement('button');
  b.innerHTML=!price?'무료':short?`${ico} <b>${price.toLocaleString()}</b> <span>부족</span>`:`${ico} ${price.toLocaleString()}${big?' '+verb:''}`;
  if(short)b.className='short';else if(!price||big)b.className='primary';
  const done=()=>{give();refresh();toast(`${name} ${verb}`)};
  b.act=()=>short?toast(`${CURN[cur]} ${(price-have).toLocaleString()} 부족`,true)
    :needAsk(cur,price)?ask(`<b>${eul(name)}</b> ${verb}할까요?<br>${price?`${ico} ${price.toLocaleString()} 사용 (보유 ${have.toLocaleString()})`:'퀘스트 진행 중이라 무료입니다'}`,done,verb):done();
  box.appendChild(b);return b}
const head=(html,cls='')=>`<div class="gSec ${cls}">${html}</div>`;

window.renderGuild=function(){const on=(sel,v)=>document.querySelectorAll(`[data-${sel}]`).forEach(b=>b.classList.toggle('on',b.dataset[sel]===v));
  on('gtab',gtab);on('gsub',gsub);
  const mode=gtab==='trade'?gsub:gtab,g=$('guildGrid'),m=$('gPer'),side=gSide(),top=g.scrollTop;g.innerHTML='';
  $('gSub').classList.toggle('hidden',gtab!=='trade');m.classList.toggle('hidden',mode!=='period');side.classList.toggle('hidden',mode!=='hire');
  $('gWrap').className=mode==='period'?'sumwrap':mode==='hire'?'gHire':'';
  if(mode==='gem'){g.innerHTML=head(`레드 잼 충전 · ${tune.gem_shop_test?'테스트 구매 · 실제 결제 없음':'결제 준비 중'}`);
    GEM_PACKS.forEach(([n,won])=>{const d=document.createElement('div'),name=`레드 잼 ${n.toLocaleString()}개`,pr=`₩${won.toLocaleString()}`;d.className='card gPack';
      d.innerHTML=`<img src="${ICURL.rgem}"><div class="gNm">${name}</div><button>${pr}</button>`;
      d.onclick=()=>tune.gem_shop_test?ask(`<b>${name}</b>를 ${pr}에 구매할까요?<br>테스트 구매 · 실제 결제 없음`,()=>{S.rgems+=n;save();refresh();toast(`레드 잼 ${n.toLocaleString()} 받음`)},'구매'):toast('결제 준비 중',true);g.appendChild(d)})}
  if(mode==='period'||mode==='gems'||mode==='gem'){const gx=mode==='gems',rx=mode==='gem';
    if(!gx)m.innerHTML=Object.entries(PER).map(([k,v])=>`<button data-gper="${k}" class="${k===gper?'on':''}">${v.n}${perFree(k)?'<span class="badge dot"></span>':''}</button>`).join('');
    if(!gx)m.querySelectorAll('[data-gper]').forEach(x=>x.onclick=()=>{gper=x.dataset.gper;renderGuild()});
    const lim=S.shop=S.shop||{},per=gx?'day':rx?'week':gper,{id,left}=perClock(per),P=PER[per],list=gx?gemGoods():rx?redGoods():perGoods(gper);
    let open=0;const cards=list.map((o,j)=>{const R=RES[o.k],v=R?{img:cu(ICCV[R.ic]),name:R.n,st:R.st}:itemView(o.k),key=(gx?'gems':rx?'red':gper)+':'+(o.key||j),name=v.name+(o.n>1?' ×'+o.n.toLocaleString():''),
        max=o.max||1,cnt=lim[key]&&lim[key].p===id?lim[key].c||1:0,
        owned=o.once&&S.items[o.k]>0,used=!o.once&&!o.nolim&&cnt>=max,d=document.createElement('div'),limT=o.once?'종류마다 1장':o.nolim?'제한 없음':`${P.lim} ${max-cnt}/${max}`;
      d.className=`card s${v.st}`;d.innerHTML=`<img src="${v.img}"><div class="gNm">${name}</div>`;
      if(owned||used){const t=owned?'보유 중':o.cur==='free'?'받기 완료':'구매 완료';d.classList.add('owned');
        d.insertAdjacentHTML('beforeend',`<span class="ownTag">${t}</span><div class="gLim">${limT}</div>`);
        d.onclick=()=>toast(owned?'이미 보유 · 종류마다 1장':`${P.lim} 이미 ${o.cur==='free'?'받음':'구매'} · ${left}`,true)}
      else{open++;d.insertAdjacentHTML('beforeend',`<div class="small">${limT}</div>`);
        if(o.cur==='free'){const b=document.createElement('button');b.className='primary';b.textContent='무료 받기';d.appendChild(b); // 무료는 확인 없이 바로 받는다
          d.onclick=()=>{R.add(o.n);lim[key]={p:id,c:cnt+1};qTick('free');save();refresh();toast(`${R.n} ${o.n.toLocaleString()} 받음`)}}
        else{const b=buyBtn(d,{name,price:o.price,cur:o.cur,verb:o.cur==='paper'?'교환':'구매'},()=>{if(o.cur==='paper')addItem('paper',-o.price);else S[o.cur]-=o.price;
          if(o.once)gainItem(o.k);else{R?R.add(o.n):addItem(o.k,o.n);if(!o.nolim)lim[key]={p:id,c:cnt+1}}});d.onclick=b.act}}
      return d});
    const what=gx?'블루 잼 교환':rx?'레드 잼 상품':P.n+' 상품';
    g.insertAdjacentHTML('beforeend',head(`${open?what:'모두 구매 완료'} · ⏱ ${left}${!gx&&!rx?` · ${paperIco()} ${(S.items.paper||0).toLocaleString()}`:''}`));
    cards.forEach(d=>g.appendChild(d));g.scrollTop=top;return}
  if(mode==='equip'){g.innerHTML=head('산 장비는 용병단 [장비]에서 낍니다 · 무기는 맞는 직업만 <button class="gGo" data-gto="col">용병단 ▶</button>','gHint');
    Object.entries(EQUIP).filter(([k,e])=>e.price).forEach(([k,e])=>{const d=document.createElement('div');d.className='card s1';const name=e.name;
      d.innerHTML=`<img src="${EQURL[k]}"><div class="gNm">${name}</div><div class="small">${eqDesc(e)} · ${S.items['e:'+k]||0}개</div>`;
      d.onclick=buyBtn(d,{name,price:e.price,cur:'gold',verb:'구매'},()=>{S.gold-=e.price;addItem('e:'+k)}).act;g.appendChild(d)});
    bindGo(g);g.scrollTop=top;return}
  // 용병 고용: 별 등급별 묶음 + 왼쪽 패널. 조건·가격은 원래 renderGuild()와 같다
  const c3=tune.hire3_ch-1,c3ok=S.cleared>=START[c3]-1,a2=S.alv>=tune.hire2_alv,a3=S.alv>=tune.hire3_alv;
  const conds={2:[[a2,`단장 Lv.${tune.hire2_alv}`,`용병단장 Lv.${tune.hire2_alv} 이상 (지금 Lv.${S.alv})`,`Lv.${tune.hire2_alv}`]],
    3:[[c3ok,`${c3+1}챕터 입장`,`${c3+1}챕터 · ${CHAPTERS[c3].name} 입장 (${c3}챕터 보스 클리어)`,`${c3+1}챕터`],[a3,`단장 Lv.${tune.hire3_alv}`,`용병단장 Lv.${tune.hire3_alv} 이상 (지금 Lv.${S.alv})`,`Lv.${tune.hire3_alv}`]]};
  const cnt=id=>Object.values(S.units).filter(u=>u.id===id).length;
  const goods=[{key:'rookie',name:'신입',img:URL_.rookie,st:1,desc:`${cnt('rookie')}명 보유`,price:qFree('hire')?0:1000,give:()=>newUnit('rookie')},
    ...NEXT(BYID.rookie).map(c=>({key:c.id,name:c.name,img:URL_[c.id],st:2,desc:`${CLS[c.cls].n} · ${cnt(c.id)}명 보유`,price:tune.hire2_price,lock:!a2,give:()=>newUnit(c.id)})),
    ...CHARS.filter(c=>c.star===3&&!c.base).map(c=>({key:c.id,name:c.name,img:URL_[c.id],st:3,desc:`${CLS[c.cls].n} · ${cnt(c.id)}명 보유`,price:tune.hire3_price,lock:!(c3ok&&a3),give:()=>newUnit(c.id)}))];
  if(!goods.some(o=>o.key===gsel))gsel='rookie';
  const unmet=o=>conds[o.st].find(x=>!x[0]),hireIt=(box,o,big)=>buyBtn(box,{name:o.name,price:o.price,cur:'gold',verb:'고용'},()=>{S.gold-=o.price;o.give()},big);
  const lockBtn=(box,o,txt)=>{const b=document.createElement('button');b.className='gLockBtn';b.textContent='🔒 '+txt;b.act=()=>{const u=unmet(o);toast(`${u[1]} 필요`,true)};box.appendChild(b);return b};
  [1,2,3].forEach(st=>{const cs=conds[st],locked=cs&&!cs.every(x=>x[0]);
    g.insertAdjacentHTML('beforeend',head(st===1?'★1 신입':locked?`★${st} 용병 · `+(st===2?`🔒 ${cs[0][1]} (지금 Lv.${S.alv})`:cs.map(x=>`${ck(x[0])} ${x[1]}${x[0]||x[1][0]!=='단'?'':` (지금 Lv.${S.alv})`}`).join(' · '))
      :`★${st} 용병 · 전직${st===3?'·마스터':''} 보너스 없음`));
    goods.filter(o=>o.st===st).forEach(o=>{const d=document.createElement('div');d.className=`card s${o.st}${o.lock?' gLock':''}${o.key===gsel?' sel':''}`;
      d.innerHTML=`<img src="${o.img}"><div class="gNm">${o.name}</div><div class="small">${o.desc}</div>`;
      const b=o.lock?lockBtn(d,o,unmet(o)[3]):hireIt(d,o);
      d.onclick=()=>{gsel=o.key;renderGuild()};b.onclick=e=>{e.stopPropagation();if(o.lock)gsel=o.key,renderGuild();b.act()};g.appendChild(d)})});
  g.scrollTop=top;
  // 옆 패널: 고른 카드
  const o=goods.find(x=>x.key===gsel),cs=conds[o.st];
  side.innerHTML=`<img class="big" src="${o.img}"><b class="gNm">${o.name}</b><div class="stars">${starStr(o.st)}</div><div class="small">${o.desc}</div>
    <div class="gDiv">고용 vs 키우기</div>
    <div class="gCmp"><span>바로 고용</span><span class="chip bad">− 전직${o.st===3?'·마스터':''} 보너스 없음</span></div>
    <div class="gCmp"><span>신입 키워 전직</span><span class="chip good">+ 공격력 +${PB_MIN(BYID.rookie)}~+${PB_MAX(BYID.rookie)}</span></div>
    ${cs?`<div class="gDiv">고용 조건</div><div class="gConds">${cs.map(x=>`<div>${ck(x[0])} ${x[2]}</div>`).join('')}</div>`:''}<div class="gAct"></div>`;
  const ab=o.lock?lockBtn(side.querySelector('.gAct'),o,'조건 미달'):hireIt(side.querySelector('.gAct'),o,1);ab.onclick=ab.act;bindGo(side)};

function gSide(){let s=$('gSide');if(!s){s=document.createElement('aside');s.id='gSide';$('gWrap').prepend(s)}return s}
// 이동 버튼: 용병단 [장비] (뒤로 가면 길드로), 신전 [전직]
function bindGo(root){root.querySelectorAll('[data-gto]').forEach(b=>b.onclick=e=>{e.stopPropagation();
  if(b.dataset.gto==='col'){ctab='equip';colBack='guild';show('col')}else{ttab='job';tmSel=null;show('temple')}})}
// 교환 탭: 받을 무료 상품이 있으면 기간 → 무료가 있는 첫 기간으로 (빨간 점이 가리킨 곳에 내린다)
document.querySelectorAll('[data-gtab]').forEach(b=>b.onclick=()=>{gtab=b.dataset.gtab;
  if(gtab==='trade'&&dailyFree()>0){gsub='period';gper=Object.keys(PER).find(k=>perFree(k)>0)||gper}renderGuild()});
renderGuild();
})();
