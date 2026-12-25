// PROTOTYPE - NOT FOR PRODUCTION
// #temple 화면 UI (team-ui). index.html 본 스크립트 뒤에 실린다: 전역 함수를 덮어써서 화면 표시만 바꾼다
// 스펙: design/ux/temple.md. 규칙(자격·비용·결과)은 원래 함수(promoLv, awOk, canPromo, canCraft, craftFill, craft, promoBonus)를 그대로 부른다
(()=>{
// 픽셀 아이콘: 12칸 그림 → SVG data URL (✔/✘ 글자, ▶▶ 대신)
const PIX=(rows,col)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges">`+rows.map((r,y)=>[...r].map((ch,x)=>ch==='.'?'':`<rect x="${x}" y="${y}" width="1" height="1" fill="${ch==='k'?'#1a1020':col[ch]}"/>`).join('')).join('')+'</svg>');
const IC={
  ok:PIX(['........kkk','.......kggk','......kggk.','k....kggk..','kk..kggk...','kgkkggk....','kkggggk....','.kgggk.....','..kgk......','...k.......'],{g:'#3fa34a'}),
  no:PIX(['kk......kk','krk....krk','.krk..krk.','..krkkrk..','...krrk...','...krrk...','..krkkrk..','.krk..krk.','krk....krk','kk......kk'],{r:'#d13b3b'}),
  hand:PIX(['......kk.....','.....kwwk....','.....kwwk....','.....kwwkkk..','.kk..kwwkwwkk','kwwk.kwwkwwkwk','kwwwkkwwwwwwwk','.kwwwwwwwwwwwk','..kwwwwwwwwwk.','...kwwwwwwwk..','....kkkkkkk...'].map(r=>r.padEnd(14,'.')),{w:'#f4ead2'})};
const ico=k=>`<img class="tmI" src="${IC[k]}" alt="">`;
const row=(y,t)=>`<div class="tmCond ${y?'ok':'no'}">${ico(y?'ok':'no')}<span>${t}${y?'':' · <b>부족</b>'}</span></div>`;
const VERB={job:'전직',master:'마스터',awaken:'각성',craft:'조합'},ST={job:1,master:2,awaken:4};
let tmTo=null,toFor=null;
// 탭별 준비된 수 = 로비 신전 뱃지(renderBadges)와 같은 조건
const tmReady=tab=>tab==='craft'?Object.keys(RECIPE).filter(t=>S.items['r:'+t]&&canCraft(t)).length:Object.keys(S.units).filter(k=>BYID[S.units[k].id].star===ST[tab]&&canPromo(k)).length;
const lvOk=k=>S.units[k].lv>=promoLv(BYID[S.units[k].id]);
const why=(k)=>{const o=S.units[k],c=BYID[o.id];if(!lvOk(k))return `Lv.${promoLv(c)}↑`;if(c.star===4){if(!(S.items[awRec(c)]>0))return '각성서 없음';if(!(S.items.awk>0))return '각성석 없음'}return ''};
const sN=n=>`<span style="color:var(--s${n})">★${n}</span>`,ch=t=>`<span class="chip">${t}</span>`,ar='<span class="arr">▶</span>';
// 범위 막대: 최소~Lv.200, lv를 주면 지금 위치 표시
const bar=(c,lv)=>{const a=promoLv(c),b=maxLv(c),mx=promoBonus(c,b);let m='';
  if(lv!=null){const p=Math.max(0,Math.min(1,(lv-a)/(b-a||1)));m=`<em style="left:${(p*100).toFixed(1)}%"></em><span class="now" style="left:${(p*100).toFixed(1)}%">${lv>=b?'최대':'지금'} +${promoBonus(c,lv)}</span>`}
  return `<div class="tmBar"><div class="tmBarT">영구 공격력 보너스</div><div class="tmTrack"><i></i>${m}</div><div class="tmBarL"><span>Lv.${a} <b>+${promoBonus(c,a)}</b></span><span>Lv.${b} <b>+${mx}</b></span></div></div>`};
const confirmTable=(pb,rb)=>`<table class="tmTbl" style="margin:8px auto 0;font-size:14px"><tr><td style="text-align:left;padding:1px 10px 1px 0">영구 공격력 보너스</td><td style="text-align:right"><b>공격력 +${pb}</b></td></tr><tr><td style="text-align:left;padding:1px 10px 1px 0">환생 스탯</td><td style="text-align:right"><b>공격력 +${rb}</b></td></tr></table>`;
const condList=rows=>rows.map(([y,t])=>`<div class="small" style="color:${y?'#7dff8a':'#ff8a8a'};font-size:14px"><img src="${IC[y?'ok':'no']}" style="width:14px;height:14px;vertical-align:-2px;image-rendering:pixelated"> ${t}${y?'':' · 부족'}</div>`).join('');

function guide(list,g){const T={job:['전직',[ch(`${sN(1)} 신입`),ch(`Lv.${promoLv(BYID.rookie)} 이상`),ar,ch(`${sN(2)} 용병`)],bar(BYID.rookie)],
    master:['마스터',[ch(`${sN(2)} 용병`),ch(`Lv.${promoLv(BYID.merc)} 이상`),ar,ch(`${sN(3)} 두 갈래 중 하나`)],bar(BYID.merc)],
    craft:['조합',[ch('조합서'),ch(`재료 Lv.${tune.mat_lv} 이상`),ar,ch(`${sN(4)} 용병`)],`<div class="tmRule">재료 용병은 사라집니다 · 조합서는 남습니다</div>`],
    awaken:['각성',[ch(`${sN(4)} 용병`),ch(`Lv.${tune.awaken_lv} 이상`),ch('각성서'),ch('각성석 1개'),ar,ch(`${sN(5)} 용병`)],bar(CHARS.find(c=>c.star===4))]}[ttab];
  const none=list.length&&!tmReady(ttab);
  return `<div class="tmGuide2"><div class="tmTitle">${T[0]}</div><div class="flow">${T[1].join('')}</div>${T[2]}
    <div class="tmRules">${ttab==='craft'?'<div>칸을 눌러 재료를 고르거나 자동 채우기 (파티 밖, 낮은 레벨부터)</div><div>영구 공격력 보너스 = 재료 평균</div>':'<div>늦게 전직할수록 보너스가 커집니다</div><div>레벨은 Lv.1이 됩니다</div>'}</div>
    ${none?`<div class="tmNone">준비된 ${ttab==='craft'?'조합서가':'용병이'} 없습니다 · ${ttab==='craft'?'재료 레벨을':'레벨을'} 올리세요</div>`:''}
    <div class="tmPick">${ttab==='craft'?'오른쪽에서 조합서를 고르세요':'오른쪽에서 용병을 고르세요'}<img class="tmHand" src="${IC.hand}" alt=""></div></div>`}

function notReady(k){const o=S.units[k],c=BYID[o.id],w=UPW[c.star],rows=[[lvOk(k),`Lv.${promoLv(c)} 이상 (지금 Lv.${o.lv})`]];
  if(c.star===4)rows.push([S.items[awRec(c)]>0,`${c.name} 각성서`],[S.items.awk>0,`각성석 1개 (보유 ${S.items.awk||0})`]);
  ask(`<b>${josa(c.name,'은','는')}</b> 아직 ${w}할 수 없습니다.<br>${condList(rows)}`+(c.star===1?`<span class="small">신입은 Lv.${promoLv(c)}까지 레벨업이 무료입니다.</span><br>`:'')+'<span class="small">용병단에서 레벨을 올리세요.</span>',()=>{selId=k;ctab='unit';show('col')},'용병단으로 가기')}

function unitPanel(sel){const o=S.units[tmSel],c=BYID[o.id],w=UPW[c.star],nx=NEXT(c),inP=S.party.includes(tmSel),aw=c.star===4;
  if(nx.length===1)tmTo=nx[0].id;
  const had=o.pb||0,after=promoAfter(o,c); // 실제 전직 처리(o.pb + 이번 보너스)와 같은 값
  const conds=aw?`<div class="tmSec">필요</div>${row(S.items[awRec(c)]>0,`${c.name} 각성서 (남습니다)`)}${row(S.items.awk>0,`각성석 1개 · 보유 ${S.items.awk||0}`)}`:'';
  const tgt=nx.map(x=>{const sk=skillOf(x),on=tmTo===x.id;
    return `<button class="toCard tmTo s${x.star}${on?' on':''}" ${tmTo?'data-pick':'data-to'}="${x.id}">${faceHtml(x.id)}<div class="toInfo"><b>${x.name}</b> <span class="stars">${starStr(x.star)}</span><div class="small">${CLS[x.cls].n}${sk?` · ${sk.n}`:''}</div></div>${on?ico('ok'):''}</button>`}).join('');
  sel.innerHTML=`<div class="tmBody"><div class="tmUnit"><img src="${URL_[c.id]}"><div><b class="tmNm">${c.name}</b> <span class="stars">${starStr(c.star)}</span><div>Lv.${o.lv}</div></div>${inP?'<span class="tmParty">파티</span>':''}</div>
    ${bar(c,o.lv)}<div class="tmSum">보유 +${had} → ${w} 후 <b>+${after}</b></div>${conds}
    <div class="tmSec">${{1:'전직할 직업',2:'마스터 직업',4:'각성 모습'}[c.star]}</div><div class="tmToGrid${nx.length===1?' one':''}">${tgt}</div></div>
    <button class="primary" id="tmGo" ${tmTo?`data-to="${tmTo}"`:''}>${w}하기</button>`;
  sel.querySelectorAll('.tmTo').forEach(b=>b.onclick=()=>{tmTo=b.dataset.to||b.dataset.pick;renderTemple()});
  $('tmGo').onclick=()=>{
    if(aw){const miss=[[S.items[awRec(c)]>0,`${c.name} 각성서`],[S.items.awk>0,`각성석 1개 (보유 ${S.items.awk||0})`]];const n=miss.filter(m=>!m[0]).length;
      if(n>1)return ask(`<b>${josa(c.name,'은','는')}</b> 아직 각성할 수 없습니다.<br>${condList(miss)}`);
      if(n===1)return toast(miss[0][0]?'각성석 1개 부족 · 대장간에서 제작':'각성서 부족',true)}
    if(!tmTo)return toast(nx.length>1?`${w}할 직업을 고르세요`:'모습을 고르세요',true);
    const to=BYID[tmTo],v=c.star<=2?'전직':w;
    ask(`<b>${josa(c.name,'을','를')} ${starStr(to.star)} ${josa(to.name,'으로','로')} ${v}</b><br><span class="small">레벨은 Lv.1이 됩니다.${inP?'<br>파티에 남습니다 · Lv.1로 싸웁니다':''}${aw?`<br>각성석 1 (보유 ${S.items.awk||0})`:''}</span>${confirmTable(after,o.rb||0)}`,()=>{
      if(aw){if(!awOk(c))return;addItem('awk',-1)} // 이하 원래 renderTemple의 확정 처리 그대로
      o.pbs=o.pbs||{};o.pbs[c.star]=promoBonus(c,o.lv);o.pb=(o.pb||0)+o.pbs[c.star];o.id=to.id;o.lv=1;o.exp=0;tmSel=null;tmTo=null;save();refresh();
      toast(`${starStr(to.star)} ${josa(to.name,'으로','로')} ${v}했습니다`)},v)}}

// 조합 재료 고르기: 칸을 누르면 그 칸에 넣을 수 있는 용병 목록(matCands), 고르면 칸이 찬다. [자동 채우기] = 원래 craftFill. 다른 조합서를 고르면 비운다
let pick={t:null,m:[]},pickK=null;
const pickList=(t,k,m)=>{const cs=matCands(t,k,m);
  return `<div class="tmPickList">${cs.length?cs.map(u=>{const o=S.units[u];return `<button class="tmPickU${m[k]===u?' on':''}" data-pu="${u}"><img src="${URL_[o.id]}"><span><b>${BYID[o.id].name}</b> Lv.${o.lv}${S.party.includes(u)?' · 파티':''}</span></button>`}).join('')
    :`<div class="small">${RECIPE[t][k].map(id=>BYID[id].name).join('/')} Lv.${tune.mat_lv} 이상 용병이 없습니다</div>`}${m[k]?'<button class="tmPickU out" data-pu="">칸 비우기</button>':''}</div>`};
function craftPanel(sel){const t=tmSel,c=BYID[t];
  if(pick.t!==t){pick={t,m:RECIPE[t].map(()=>null)};pickK=null}
  pick.m=pick.m.map((u,k)=>u&&matOk(t,k,u)&&pick.m.indexOf(u)===k?u:null); // 사라졌거나 조건이 안 되는 용병은 칸에서 뺀다
  const m=pick.m,ok=matValid(t,m);
  const slots=RECIPE[t].map((ids,k)=>{const u=m[k],o=u&&S.units[u];
    return `<button class="tmSlot${u?'':' empty'}${pickK===k?' on':''}" data-slot="${k}">${u?`<img src="${URL_[o.id]}">`:ico('no')}<div><div class="small">${ids.map(id=>BYID[id].name).join(' 또는 ')} · Lv.${tune.mat_lv} 이상</div>${u?`<b>${BYID[o.id].name}</b> Lv.${o.lv}`:`<b class="tmNo">${matCands(t,k,m).length?'눌러서 고르기':'없음'}</b>`}</div>${u&&S.party.includes(u)?'<span class="tmParty">파티</span>':''}</button>`+(pickK===k?pickList(t,k,m):'')}).join('');
  sel.innerHTML=`<div class="tmBody"><div class="tmUnit"><img src="${RIMG(t)}"><div><b class="tmNm">${c.name} 조합서</b> ×${S.items['r:'+t]}<div class="stars">${starStr(c.star)}</div></div></div>
    <div class="tmSec tmSecRow">재료 (사라집니다) · 칸을 눌러 고르기<button id="tmAuto">자동 채우기</button></div>${slots}
    <div class="tmSum">${ok?`영구 공격력 보너스 <b>+${craftPb(m.map(k=>S.units[k]))}</b> (재료 평균)`:'영구 공격력 보너스: 재료 평균'}</div></div>
    <button class="primary" id="tmGo" ${ok?'':'disabled'}>조합하기</button>`;
  sel.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>{const k=+b.dataset.slot;pickK=pickK===k?null:k;renderTemple()});
  sel.querySelectorAll('[data-pu]').forEach(b=>b.onclick=()=>{pick.m[pickK]=b.dataset.pu||null;pickK=null;renderTemple()});
  $('tmAuto').onclick=()=>{pick.m=craftFill(t);pickK=null;renderTemple();if(!pick.m.every(Boolean))toast(`재료 부족 · Lv.${tune.mat_lv} 이상`,true)};
  $('tmGo').onclick=()=>{const mm=pick.m.slice();if(!matValid(t,mm))return toast('재료 칸 3개를 모두 채우세요',true);
    const inP=mm.filter(k=>S.party.includes(k));
    ask(`<b>${josa(c.name,'으로','로')} ${starStr(c.star)} 조합</b><br><span class="small">사라집니다: ${mm.map(k=>`${CH(k).name} Lv.${S.units[k].lv}`).join(', ')}<br>장비는 보관함으로, 조합서는 남습니다.</span>${inP.length?`<br><b style="color:#b03030">파티에 있는 용병이 재료로 쓰여 파티에서 빠집니다: ${inP.map(k=>CH(k).name).join(', ')}</b>`:''}`,()=>{
      if(!matValid(t,mm)||!(S.items['r:'+t]>0))return;craft(t,mm);tmSel=null;pick.t=null;renderTemple();toast(`${starStr(c.star)} ${c.name} 조합 완료`)},'조합')}}

window.renderTemple=function(){
  document.querySelectorAll('[data-ttab]').forEach(b=>{b.classList.toggle('on',b.dataset.ttab===ttab);
    let s=b.querySelector('.tmBd');if(!s){s=document.createElement('span');s.className='tmBd';b.appendChild(s)}const n=tmReady(b.dataset.ttab);s.textContent=n?(n>9?'9+':n):'';s.hidden=!n});
  const g=$('tmGrid'),sel=$('tmSel');g.innerHTML='';let list,rdy=0;
  if(ttab==='craft'){list=Object.keys(RECIPE).filter(t=>S.items['r:'+t]).sort((a,b)=>canCraft(b)-canCraft(a));
    list.forEach(t=>{const c=BYID[t],r=canCraft(t),d=document.createElement('div');rdy+=r;d.className=`card s${c.star}${r?'':' tmDim'}${tmSel===t?' sel':''}`;d.dataset.uid=t;
      d.innerHTML=`<img src="${RIMG(t)}"><div class="nm">${c.name}</div><div class="stars">${starStr(c.star)}</div><div class="small">조합서 ×${S.items['r:'+t]}</div>`+(r?'<span class="promoTag"></span>':'<span class="whyTag">재료 부족</span>');
      d.onclick=()=>{tmSel=tmSel===t?null:t;renderTemple()};g.appendChild(d)})}
  else{const st=ST[ttab];
    list=Object.keys(S.units).filter(k=>BYID[S.units[k].id].star===st).sort((a,b)=>lvOk(b)-lvOk(a)||S.units[b].lv-S.units[a].lv);
    list.forEach(k=>{const o=S.units[k],c=BYID[o.id],r=canPromo(k),y=why(k),d=document.createElement('div');rdy+=r;d.className=`card s${c.star}${y?' tmDim':''}${tmSel===k?' sel':''}`;d.dataset.uid=k;
      d.innerHTML=`<img src="${URL_[c.id]}"><div class="nm">${c.name}</div><div class="stars">${starStr(c.star)}</div><div class="small">Lv.${o.lv}</div>`+(S.party.includes(k)?'<span class="tmPBand">파티</span>':'')+(r?'<span class="promoTag"></span>':y?`<span class="whyTag">${y}</span>`:'');
      d.onclick=()=>{if(!lvOk(k))return notReady(k);tmSel=tmSel===k?null:k;renderTemple()};g.appendChild(d)})} // 레벨이 모자라면 이유 + 용병단으로. 각성서·각성석만 모자라면 골라서 왼쪽에서 확인
  g.onclick=e=>{if(e.target===g&&tmSel){tmSel=null;renderTemple()}};
  let hd=$('tmHd');if(!hd){hd=document.createElement('div');hd.id='tmHd';g.before(hd)}
  hd.innerHTML=list.length?`준비됨 <b>${rdy}</b> · 전체 ${list.length} · 준비된 순`:'';
  if(!list.length){const E={job:['신입이 없습니다','길드로 가기',()=>show('guild')],master:['★★ 용병이 없습니다. 신입을 전직하세요','전직 탭',()=>{ttab='job';tmSel=null;renderTemple()}],
      craft:['조합서가 없습니다','소환으로 가기',()=>ch1Done()?show('sum'):toast('1-18(숲의 보스)을 깨면 열립니다',true)],awaken:['★4 용병이 없습니다','조합 탭',()=>{ttab='craft';tmSel=null;renderTemple()}]}[ttab];
    g.innerHTML=`<div class="tmEmpty"><div>${E[0]}</div><button id="tmEmptyGo">${E[1]}</button></div>`;$('tmEmptyGo').onclick=E[2]}
  if(!list.includes(tmSel))tmSel=null;
  if(tmSel!==toFor){tmTo=null;toFor=tmSel}
  sel.classList.toggle('tmPicked',!!tmSel);
  if(!tmSel){sel.innerHTML=guide(list,g);return}
  if(ttab==='craft')craftPanel(sel);else unitPanel(sel);
  const pc=g.querySelector('.card.sel');if(pc&&(pc.offsetTop<g.scrollTop||pc.offsetTop+pc.offsetHeight>g.scrollTop+g.clientHeight))g.scrollTop=pc.offsetTop-8; // goPromo·goTemple로 왔을 때 고른 카드가 보이게
};
// 탭: 원래 핸들러는 고른 것만 지운다. 목표(tmTo)도 지우고 목록을 맨 위로
document.querySelectorAll('[data-ttab]').forEach(b=>b.onclick=()=>{ttab=b.dataset.ttab;tmSel=null;tmTo=null;$('tmGrid').scrollTop=0;renderTemple()});
if(typeof S!=='undefined'&&S.units)try{renderTemple()}catch(e){}
})();
