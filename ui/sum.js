// PROTOTYPE - NOT FOR PRODUCTION
// #sum 화면 UI (team-ui). index.html 본 스크립트 뒤에 실린다: 전역 함수를 덮어써서 화면 표시만 바꾼다
// 규칙(확률·천장·비용·무료·중복 종이)은 index.html summon()과 같다. 여기서는 그리기·잠금·확인창만 바꾼다
(()=>{
const sec=$('sum');
sec.innerHTML=`<div class="sumwrap">
  <div class="sumMenu" id="sumMenu"></div>
  <div class="sumInfo"><div class="sumHead"><b id="sumName"></b><button id="sumI" title="확률 안내">i</button></div>
    <div id="sumDesc"></div>
    <div class="sumNote"><span>새 용병은 길드 [용병 고용]에서 데려옵니다.</span><button id="sumGuild">길드로 ▶</button></div></div>
  <div class="sumStage">
    <div class="sumBox" id="sumBox"><div id="pull"></div><div class="sumEmpty" id="sumEmpty"><img src="${ICURL.summon}" alt=""><span>소환하면 여기에 결과가 나옵니다</span></div><div class="sumSummary" id="sumSum"></div></div>
    <div class="sumPity" id="sumPity"><div class="pl"><span id="pityTxt"></span><b id="pityNum"></b></div><div class="pbar"><div id="pityBar"></div></div></div>
    <div class="sumAct"><button id="p1"></button><button id="p10"></button></div>
  </div></div>`;

const gm='<span class="gm">◆</span>',fmt=n=>n.toLocaleString('ko-KR');
const st4=CHARS.find(c=>c.star===4),st5=CHARS.find(c=>c.star===5);
// 표시용 표: 확률은 config sum_rate_5·sum_rate_4 (BANNERS.recipe.roll과 같은 값), 매번 새로 읽는다
const ROWS=()=>[{img:PAPER_URL,nm:'찢어진 종이',t:1,p:pctS(1-tune.sum_rate_5-tune.sum_rate_4),use:'길드 교환',sub:'교환 ▶ <span class="chip">★4 조합서</span>'},
  {img:RIMG(st4.id),nm:'★4 조합서',t:4,p:pctS(tune.sum_rate_4),use:'신전 조합'},
  {img:RIMG(st5.id,true),nm:'★5 각성서',t:5,p:pctS(tune.sum_rate_5),use:'신전 각성',sub:`+ 각성석 1개, ★4 Lv.${tune.awaken_lv} ▶ ★5`}];
const USE=k=>k==='paper'?'길드 [교환]':k.startsWith('r:')?(BYID[k.slice(2)].star===5?'신전 [각성]':'신전 [조합]'):'';
let lock=0,lockT=0,lastScr='',lastPity=null;

const unlock=()=>{clearTimeout(lockT);lock=0;$('sumBox').classList.remove('rev');renderSum()};
const short=c=>toast(`보석 ${gm}${fmt(c-S.gems)} 부족`,true);
let askSum=0; // 이 화면 확인창이 떠 있을 때만 배경 탭·Esc = 취소
const confirmPull=(n,cost,go)=>{if(S.gems<cost)return short(cost);askSum=1;
  ask(`<b>${n}회 소환할까요?</b><br>${gm} ${fmt(cost)} <span class="small">(보유 ${fmt(S.gems)})</span>`,()=>{askSum=0;if(S.gems<cost)return short(cost);go()},'소환')};
const closeAsk=()=>{askSum=0;$('askDlg').classList.add('hidden')};
$('askDlg').addEventListener('click',e=>{if(askSum&&e.target===$('askDlg'))closeAsk()});
document.addEventListener('keydown',e=>{if(askSum&&e.key==='Escape'&&!$('askDlg').classList.contains('hidden'))closeAsk()});
$('askNo').addEventListener('click',()=>askSum=0);

$('p1').onclick=()=>{if(lock)return;const c=tune.sum_cost_1;if(qFree('sum'))return summon(1,c);confirmPull(1,c,()=>summon(1,c))};
$('p10').onclick=()=>{if(lock)return;const c=sban==='recipe'?p10Cost():tune.sum_cost_10;confirmPull(10,c,()=>{summon(10,c);if(sban==='recipe')S.f10=1;refresh()})};
$('sumGuild').onclick=()=>{gtab='hire';show('guild')};
$('sumPity').onclick=()=>toast(`각성서 없이 ${tune.pity}회 소환하면 ${tune.pity}번째는 각성서입니다`);
$('sumBox').onclick=()=>{if(!lock)return;$('sumBox').classList.add('skip');unlock()};
$('sumI').onclick=()=>ask(`<b>일반 조합서 확률</b><br>찢어진 종이 ${pctS(1-tune.sum_rate_5-tune.sum_rate_4)} · ★4 조합서 ${pctS(tune.sum_rate_4)} · ★5 각성서 ${pctS(tune.sum_rate_5)}<br><br><b>천장</b><br><span class="small">각성서 없이 ${tune.pity-1}번 소환하면 ${tune.pity}번째는 각성서가 확정입니다. 각성서가 나오면 0부터 다시 셉니다.</span><br><br><b>중복</b><br><span class="small">이미 가진 조합서는 찢어진 종이 ×${tune.dup_paper_4}, 각성서는 ×${tune.dup_paper_5}로 바뀝니다.</span>`);
$('pull').addEventListener('click',e=>{const d=e.target.closest('.card');if(d&&!lock)toast(`${d.dataset.nm}: ${d.dataset.use}`)});

window.renderSum=function(){
  if(scr==='sum'&&lastScr!=='sum'){$('pull').innerHTML='';$('sumSum').innerHTML='';lastPity=null} // 들어올 때마다 결과 비우기
  if(scr!=='sum'&&lock){clearTimeout(lockT);lock=0;$('sumBox').classList.remove('rev')}
  lastScr=scr;
  const m=$('sumMenu');m.innerHTML=Object.entries(BANNERS).map(([k,b])=>`<button data-ban="${k}" class="${k===sban?'on':''}">${b.name}</button>`).join('');
  m.classList.toggle('one',Object.keys(BANNERS).length<2);
  m.querySelectorAll('[data-ban]').forEach(x=>x.onclick=()=>{sban=x.dataset.ban;renderSum()}); // 결과는 남긴다
  $('sumName').textContent=BANNERS[sban].name;
  $('sumDesc').innerHTML=`<table class="sumTbl"><tr><th colspan="2">나오는 것</th><th>확률</th><th>쓰는 곳</th></tr>${ROWS().map(r=>`<tr><td><img src="${r.img}" alt=""></td><td><i class="sw t${r.t}"></i>${r.nm}</td><td class="pc">${r.p}</td><td><span class="chip">${r.use}</span></td></tr>${r.sub?`<tr class="sub"><td></td><td colspan="3">└ ${r.sub}</td></tr>`:''}`).join('')}</table>`;
  $('sumEmpty').classList.toggle('hidden',!!$('pull').children.length);
  // 천장: 소환 연출 중에는 안 바꾸고 끝나면 새 값으로 움직인다
  if(!lock){const P=PITYOF[sban],v=S[P.key]||0,near=v===tune.pity-1;
    $('pityTxt').innerHTML=near?'<i class="pstar"></i>다음 소환에서 각성서 확정':`각성서 확정까지 ${tune.pity-v}회`;$('pityNum').textContent=`${v}/${tune.pity}`;
    $('pityBar').style.width=(v/tune.pity*100)+'%';$('sumPity').classList.toggle('near',near);
    if(lastPity!==null&&v<lastPity){const s=$('sumPity');s.classList.remove('pulse');void s.offsetWidth;s.classList.add('pulse')}lastPity=v}
  const qf=qFree('sum'),c1=tune.sum_cost_1,c10=sban==='recipe'?p10Cost():tune.sum_cost_10,b1=$('p1'),b10=$('p10');
  b1.disabled=b10.disabled=!!lock;
  b1.className=qf?'primary':'';b10.className=qf?'':'primary';
  if(lock){b1.innerHTML=b10.innerHTML='소환 중…';return}
  const cost=(c,base)=>`<span class="cost">${gm} ${fmt(c)}${base?` <s>${gm}${fmt(base)}</s>`:''}${S.gems<c?' <em>부족</em>':''}</span>`;
  b1.innerHTML=qf?'무료 소환<span class="cost">★4 조합서 확정</span>':'1회 소환'+cost(c1);
  b1.classList.toggle('short',!qf&&S.gems<c1);
  b10.innerHTML='10회 소환'+cost(c10,c10<tune.sum_cost_10?tune.sum_cost_10:0)+(c10<tune.sum_cost_10?'<span class="rib">첫 10회 할인</span>':'');
  b10.classList.toggle('short',S.gems<c10);
};

window.summon=function(n,cost){ const qf=n===1&&qFree('sum');if(qf){cost=0;sban='recipe'} if(S.gems<cost)return short(cost); S.gems-=cost;S.pulls=(S.pulls||0)+n;qTick('sum',n);if(questNow()?.t==='첫 소환')S.qSum=1;sumAt=Date.now(); const out=$('pull');out.innerHTML='';
  const box=$('sumBox');box.classList.remove('skip');box.classList.add('rev');
  const P=PITYOF[sban],cnt={5:0,4:0,p:0},o={dup:0,pity:0};
  Array.from({length:n},()=>{let r=qf?{k:'r:'+(p=>p[Math.floor(Math.random()*p.length)].id)(CHARS.filter(c=>c.star===4))}:BANNERS[sban].roll();S[P.key]=(S[P.key]||0)+1;
    if(!P.hit(r.k)&&S[P.key]>=tune.pity)r={k:P.get(),pity:1};
    if(P.hit(r.k))S[P.key]=0;return r}).forEach((r,i)=>{const isNew=r.k.startsWith('r:')&&!(S.items[r.k]>0),dup=r.n?(addItem(r.k,r.n),false):gainItem(r.k),v0=itemView(r.k),v=r.n>1?{...v0,name:`${v0.name} ×${r.n}`}:v0;
    if(r.k==='paper')cnt.p++;else if(r.k.startsWith('r:'))cnt[BYID[r.k.slice(2)].star]++;
    if(dup)o.dup+=recPaper(r.k);if(r.pity)o.pity=1;
    const d=document.createElement('div');d.className=`card s${v.st}`;d.style.animationDelay=(i*.08)+'s';d.dataset.nm=v0.name;d.dataset.use=USE(r.k);
    d.innerHTML=`<img src="${v.img}" alt=""><div class="nm">${v.name}</div>${r.pity?'<div class="band pity"><i class="pstar"></i>천장</div>':dup?`<div class="band dup">중복 → 종이 ×${recPaper(r.k)}</div>`:''}${isNew&&!dup?'<i class="new"></i>':''}`;out.appendChild(d)});
  const parts=[];if(cnt[5])parts.push(`★5 각성서 ${cnt[5]}`);if(cnt[4])parts.push(`★4 조합서 ${cnt[4]}`);if(cnt.p)parts.push(`찢어진 종이 ${cnt.p}`);
  $('sumSum').innerHTML=n>1&&cnt.p===n?`찢어진 종이 ×${n} — 길드 교환에서 쓰세요`:parts.join(' · ')+(o.dup?` · 중복 → 종이 +${o.dup}`:'')+(o.pity?' · <b>천장 발동</b>':'');
  lock=1;refresh();clearTimeout(lockT);lockT=setTimeout(unlock,(0.35+0.08*(n-1))*1000);
};
})();
