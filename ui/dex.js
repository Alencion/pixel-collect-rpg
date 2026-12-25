// PROTOTYPE - NOT FOR PRODUCTION
// #dex 화면 UI (team-ui). index.html 본 스크립트 뒤에 실린다: 전역 함수를 덮어써서 화면 표시만 바꾼다
// 스펙: design/ux/dex.md. 상태는 읽기만 한다(S를 바꾸지 않음). 이동은 show()만.
(()=>{
  // 픽셀 아이콘: ✔/✘ 은 ICPAL 색으로 12칸, 별은 ICONS.star 를 등급 색으로 다시 칠한다
  const pix=(g,pal)=>{const c=document.createElement('canvas');c.width=c.height=12;const x=c.getContext('2d');
    g.forEach((r,y)=>[...r].forEach((ch,i)=>{if(pal[ch]){x.fillStyle=pal[ch];x.fillRect(i,y,1,1)}}));return c.toDataURL()};
  const OK=pix(['............','..........kk','.........kgk','........kggk','.kk.....kgk.','kggk...kggk.','kgggk.kggk..','.kgggkggk...','..kgggggk...','...kgggk....','....kkk.....','............'],{k:'#1a1020',g:'#3fae4a'});
  const NO=pix(['............','.kk......kk.','kRRk....kRRk','.kRRk..kRRk.','..kRRkkRRk..','...kRRRRk...','...kRRRRk...','..kRRkkRRk..','.kRRk..kRRk.','kRRk....kRRk','.kk......kk.','............'],{k:'#1a1020',R:'#c8322e'});
  const TIER=['','#9aa3ad','#56b870','#c77dff','#ff9f43','#ff5e7e'],STAR=TIER.map(c=>c&&pix(ICONS.star,{k:'#1a1020',y:c,Y:c,o:c}));
  const im=(src,cls='')=>`<img class="dxi ${cls}" src="${src}" alt="">`,stars=n=>im(STAR[n]).repeat(n);
  const chk=(ok,t)=>`<div class="chk">${im(ok?OK:NO)}<span>${t}</span></div>`;
  const best=id=>Math.max(0,...Object.values(S.units).filter(u=>u.id===id).map(u=>u.lv));
  const lvRow=(c,need)=>{const b=best(c.id),has=Object.values(S.units).some(u=>u.id===c.id);
    return chk(b>=need,!has?`${c.name} 미보유 (Lv.${need} 필요)`:b>=need?`${c.name} Lv.${need}`:`${c.name} Lv.${b}/${need}`)};
  // 얻는 법: 조건마다 한 줄 (원래 howGet 문장을 ✔/✘ 목록으로 나눔)
  const howRows=c=>{
    if(c.star===1)return '<div class="chk to">→ 길드에서 고용</div>';
    const rk=S.items['r:'+c.id]||0;
    if(c.star<=3){const f=CHARS.find(x=>NEXT(x).includes(c));return lvRow(f,promoLv(f))+`<div class="chk to">→ 신전에서 ${c.star===2?'전직':'마스터'}</div>`}
    if(c.star===4)return c.mix.map(id=>lvRow(BYID[id],tune.mat_lv)).join('')+chk(rk>0,`${c.star}성 조합서 (${rk})`)+'<div class="chk to">→ 신전에서 조합</div>';
    const b=BYID[c.base],awk=S.items.awk||0;
    return lvRow(b,tune.awaken_lv)+chk(rk>0,`${b.name} 각성서`)+chk(awk>=1,`각성석 ${awk}/1`)+'<div class="chk to">→ 신전에서 각성</div>'};
  const pick=list=>{const own=new Set(Object.values(S.units).map(u=>u.id));
    if(list.every(c=>own.has(c.id))){const top=Math.max(...list.map(c=>c.star));return list.find(c=>c.star===top)}
    return list.filter(c=>!own.has(c.id)).sort((a,b)=>a.star-b.star)[0]};
  let on=false,inited=false;
  window.renderDex=function(){if(scr!=='dex'){on=false;return}
    const own=new Set(Object.values(S.units).map(u=>u.id)),inCls=k=>CHARS.filter(c=>k==='all'||c.cls===k),list=inCls(dexCls);
    if(!inited||!list.some(c=>c.id===dexSel)){dexSel=(pick(list)||list[0]).id;inited=true}
    const g=$('dexGrid'),keep=on?g.scrollTop:0;on=true;
    $('dexCnt').textContent=`${CHARS.filter(c=>own.has(c.id)).length}/${CHARS.length}`;
    $('dexTabs').innerHTML=[['all','전체'],...ORDER.map(k=>[k,CLS[k].n])].map(([k,n])=>{const cs=inCls(k),h=cs.filter(c=>own.has(c.id)).length;
      return `<button data-dc="${k}" class="${dexCls===k?'on':''}">${n} ${h}/${cs.length}${h===cs.length?im(OK):''}</button>`}).join('');
    $('dexTabs').querySelectorAll('[data-dc]').forEach(b=>b.onclick=()=>{if(dexCls===b.dataset.dc)return;dexCls=b.dataset.dc;on=false;renderDex()});
    g.innerHTML=[1,2,3,4,5].map(st=>{const cs=list.filter(c=>c.star===st);if(!cs.length)return '';
      return `<div class="dexrow"><div class="dexTier">${stars(st)}<span>${st}성 · ${cs.filter(c=>own.has(c.id)).length}/${cs.length}</span></div><div class="grid">${cs.map(c=>{const o=own.has(c.id);
        return `<div class="card s${c.star}${o?'':' off'}${dexSel===c.id?' sel':''}" data-dx="${c.id}"><span class="cst">${stars(c.star)}</span>${o?im(OK,'cok'):''}<img class="sp" src="${URL_[c.id]}" alt=""><div class="dn${c.name.length>7?' long':''}">${c.name}</div>${!o&&c.star>=4&&S.items['r:'+c.id]?`<span class="crec">${im(ICURL.scroll,'')}${im(OK)}</span>`:''}</div>`}).join('')}</div></div>`}).join('');
    g.scrollTop=keep;
    g.querySelectorAll('[data-dx]').forEach(d=>d.onclick=()=>{if(dexSel===d.dataset.dx)return;dexSel=d.dataset.dx;renderDex()});
    const c=BYID[dexSel],a=statsOf(c,1),z=statsOf(c,maxLv(c)),sk=skillOf(c),n=Object.values(S.units).filter(u=>u.id===c.id).length,
      row=(t,k)=>`<span>${t} <b>${a[k].toLocaleString()}</b>→<b>${z[k].toLocaleString()}</b></span>`,go=c.star===1?'guild':'temple';
    $('dexDet').innerHTML=`<div class="dxId"><img class="sp${n?'':' off'}" src="${URL_[c.id]}" alt=""><div><b class="nm">${c.name}</b><div class="cl">${stars(c.star)}<span>${CLS[c.cls].n}</span></div>
        <span class="band${n?'':' no'}">${n?(n>1?`보유 ×${n}`:'보유'):'미보유'}</span></div></div>
      <div class="dxH">얻는 법</div>${howRows(c)}
      <button class="dxGo" data-dgo="${go}">${go==='guild'?'길드로 ▶':'신전으로 ▶'}</button>
      <div class="dxH">능력치 Lv.1 → Lv.${maxLv(c)}</div>
      <div class="dxSt">${row('HP','hp')}${row('공격','atk')}${row('방어','def')}<span>공속 <b>${a.spd}</b></span><span>치명 <b>${a.cr}% / ${a.cm}%</b></span><span>사거리 <b>${isMelee(c)?'근거리':(c.rng||RNG[c.cls])}</b></span>
        <span class="w">전투력 <b>${power(a).toLocaleString()}</b> → <b>${power(z).toLocaleString()}</b></span>
        <span class="w">${sk?`스킬 <b>${sk.n}</b> <span class="small">쿨타임 ${sk.cd()}초 · ${sk.d(skillK(c.star))}</span>`:'<span class="small">스킬 없음 (2성부터)</span>'}</span>
        <span class="w">${passiveOf(c)?'패시브 '+passiveTxt(passiveOf(c)):'<span class="small">패시브 없음 (3성부터)</span>'}</span>
        <span class="w small">전직 보너스 제외</span></div>`;
    $('dexDet').scrollTop=0;
    // 이동만 한다. 나중에 길드/신전이 잠기면 여기서 toast(이유, true) — 버튼은 disabled 로 두지 않는다(P§0)
    $('dexDet').querySelector('[data-dgo]').onclick=e=>show(e.currentTarget.dataset.dgo);
  };
  if(typeof scr!=='undefined'&&scr==='dex')renderDex();
})();
