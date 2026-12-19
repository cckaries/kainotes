
{
const LOGO = "data:image/webp;base64,UklGRvQKAABXRUJQVlA4IOgKAAAwOACdASqgAKAAPj0aikMiIaEW7BVkIAPEsYBoKSeu72Vvv0Xx2J+T0w/4Ddk89B6cN579C/pk/8LkiPo3vue69409mvbh7Nf3bMwOYeX5NEV5Ty/f8V9qPQPAehv6LPp6c53hZYXiOt/rt+Nw5dEgEbipKpIvi+dDbs5SzqE3A4q69fjbm/qtIPv2LvXtXewcfkreSEK87+YVc1BGgH9EqYmJ08fReCl6J/snRk6yo/dpaCMW09CvvRnbIG4ru6gWQxfhs9WyKm2mwEODX9o/rlgcoBlW7XhuO0qW5V5j+YHiFicwbs0Wr/Cq/uBkDHkadM2czNlUEULFfvbx6QSYlEittVOHNNDKKP4airJLg+zDOHKxVLBE7Y3T5YOGwTf34/OmCggplwNTHCIFSKNoU2o+MUFCCs4831cdl6DrVbCmfOQNxnxfbJuhkoZ+Qe3/aHf5ReRzqL28tdJlYU+MPedvESfFFtetOLMF8jPPCrtt8HPObCLqz23kMgNBNnjBt2hEk8n/ZJXzCgYAuixYz04GFyfzhcnPY46ZF2rZwoe5+0kc9ILlKUuezbGA366Qpf8Orsv8UgX4tuVLbvVxK7v7qr0K8/Y2AAD++XWB1FTniBa3bhwZZ50ZMXyh/+Hg/VN/HBx5cSFleauWnQygb2C6BV6+u1WSJkvad0XFQuiXk3ro5AkzlW4cM/c3qM/68z7NC70CP5V9WGXldSbgobiWufy7zITwNmBOJEeOV0qldF6Od9HX2bGBmLrN0A9ubC4TDfB9q6HDLCdb92CzUv86xJTG05Si3tgD7BQEEDx4mCEVEt1O/gtttyQcIIYlCyzVoN/neRLDLqsyDxa4MXUCeNYqPswvTHwnDEGidfaxGHHqfKWnfoZv6TjeQPvk7B9RlLCItCl8QdG1FTQD3krufqcsg+qvAf8T3TcDL/LMslda39Wx8ptfk/udYYHj33mVdczptGKtLo4+wxHg9pydZrDq5y+ijhJHlou6gQpBXqY6QdmifPyyWKZ2so4fnbDnk0VphJ9+GaOM9ynAjFjGMFsASnvoreloAyDF5MnDGApjsK5bv8hO+FhnoPN7sj2NuufNhuelrZYQpvEro9Ln7e+irirhQUnPuMnWvCnF1S6+QEkZAKydJqECuFoeGAkhCoCIE/aaCmlQnII3g1n3S72eEc2mD6QkIAgG+t+VsWrAT1YdR3/d5faeaxAcz1Iff/TVIeYpccKKZ9OEJ84rWu6O8ocu+XsPq4XAyYFk+ry5EU8zBPuJnDXUyn1vyO1lHmpKuVQtRiVy+qNy0boBkHpfez92ohNzuMJtFPtnQi3qI3B8M+6eMECkSbvckWAS3aHlKBr71fzRfvZDGKYI2hH68DI30vGFVnkcS0sFgoXXwd0s80aXt9cvJwP2LCVptvBTd9ahe1gb9PpSOqa7vsSq77HtpoIin5zyA86K98sn/XszfSflHnfXi3zTZhCijfNJAev7NvQKX9WQki5d/Qx0FvqLAjGZ7yeGwrufCumVQJXO0SoGS5pyE5tnrr4W/Gs6YoexiUsk0qBFy/IXXJ59dxzfMdixQFKZP7aXVMV0W75YOgGgZ8vF4MMekr9JLA3LU8JSQjPTf927OqZk6cnsSxeumniZVs1p4wZ0M8aUfooAev81g5BAgNT8omf8wX4Y+eIHlp4hIvtY3juegZkGxsLW66GZ1XGpAE8DvZyEQxOF18/X3zi/X778VKpsm1KaXsZMoQqh1OkjN6GuhOzDrqSRAeiL+7LaDo+eI7Mf5EIKrE5uv+2WMXq9vaOlnHOYzYZYH8A97EAM4jo5JJSHiVYmNjCTwvxeWlPSxEPGea+4H7aOBiZmKZWv8vxbvTUesVihW0Bl768VOc1ocObQfqx65ZRSNxA5yTGeaVIEh/ETbyiK39oqozaRJUDBajO1O/VpWo3g8xNw8/IJB+q+HfMRnXzYvljZk5iPyxighV9upbhB+k7lV9g6OH8RhMEIcWCjHgxqXuNr7F4BaxkkhnrHMmtF7AdXGKrIxy8XBTEZ8C4fq4RrgZ3Kz3KCI/6Kk/PMqrHCYTNR6L3gvLS0DfMOrJXd1JuahueH/OovOjh/IL3ial+1WrvOqXoC9j1ShPnz00k+hJtykXoyXs2zk7/HbubRaFTV8diRqzMvpC2HnzsCjDn9eej6POaO+yqcfJvtXwiwNYqDH6ZCBm1JWunUa7ZEIXRs5XBQRymdxpAzuzh3NABo5JvmTJatGlYkQ5Ei7JQV8Kqt5vlmBK5YZFK+aot5HnM3pfwCrZ3pDFQ8/22h1x6kDpAzWjNfz5ztdrNGNsEcfxvksvHMr16inwc+yKNIRlzC1slYujANicxJ3GQ18AeTgCtOH+0RqapIU4X0AJQ9o+4mYel+EfAfZmF4dNROREQTzoD+2Fda1dCp1UtzCNFL3dKeMBycbucTrQWOuzTDlRg24DZ/e53EGobxm7gc4eNBEkZoTa5kemfiVYksay7CWCiqzCglWXSY7nVbGX/hN8yxNq85TP6T4pRwKl2sh6dOQVf0UE6cN/G5QG1xJ7/9x78j0th2kKjRja0rFkGrHGlqGVG8g/7YhRIHOBEAwKICO6VxfsunPZ5iNEHAVrM9y9MChmyUXgbMZ9EJsCaZFa3bIuLATMANyW6GEaKfLuD2se+SbzjYrC3tQBvntSOu+HenHk2gLh0WWI3upVjtU9kYJEen3+EOfWrCTVGcrAk8beIEUuO5KPOj/GYGZn/RdSAQTUoBwgQqjav6HN2WH7Id8ogzRGopWAdx6udOlCt5Y+FspdhGnT6gmD8M3dQfks48KcutH+UGmCFbtCRgjcewUcQXAJbU7WYJt+jvAW0WMwSWCYw9aoOxsU3C2OlkoKdwEB9Ey96FldYWfMC9pCqM/r4CuSj0b9FbzutvL+5ZLI0x20OfZ89VAqUGj6mqKVbE+fzsIxpqE3fqJhpQCLjKyhF8uQlTVfnAQvCzwJySJh+2bgzDNRkWHHwF3RcWRQEilloTkNgno+wn3zdOfYjVz1aUPr40E+gQAWDW7pmRkrYnVrdVtp6KJWBBU/84DO7XCgMLyri5E4QeJ2NGjrjcf9iHF72FrtRt/ymUC35liCLmbzaOGI+EPB+lNOtAIwSDTK53ol4T4l30DCUvgnewbk8Zh9LFt/u5QrDXUmGHPb2D8/iNmpV2jhk34TRvIHzLK6+vyfk3189csdm67UQ8PhPisvvxEX2y3On6oIfRFHaregcOCgrcWay29ZhWyFOl5E4+DR1Tx1tJj/R0H9C1djOC59enIn+llRueIWIJkJUvUMjUw04Ltf165qfXEUhaG8AwR4uHKk8B7N0LLacn5oJTiHlv5p/S7Ki7YSbc8Yang9GR2xfl1vop3Z4jRzRMcaNRETSgDCdRUmU+8ZLiq3NTavNDzUto34Psw74R4c3bHKlQWM7tl+aEEk7NSVy6aEaoOrQt4vBhj0lfoF90DBbn4kFIXPJI0gLa2WczbiodEFTb3ygATDeETCSuVhY76bi++ZRN9UAUpB8b0Ljg6bmrRs2A7K5tA6mWrtyun84DX8h8y1t6wUukb+lKvrMI//2Uymd2fY9lr13y8oCt+u8JxujflAfEyR3TGzsUpJ+m0CHQLj544DouXlmsZhqhvMATFUMx7PEaLJXCEoM1FVFBWhkxEL8/e5guFAVAMc9WvKBIf1CHdSrI5dteBOkD5iPVjn8AAA==";
document.getElementById('logo').src = LOGO;
document.getElementById('logo').src = LOGO;
{const r='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><clipPath id="c"><circle cx="32" cy="32" r="32"/></clipPath></defs><image href="${LOGO}" width="64" height="64" clip-path="url(#c)"/></svg>`);const f=document.querySelector('link[rel="icon"]')||document.head.appendChild(Object.assign(document.createElement('link'),{rel:'icon'}));f.href=r;}
document.querySelectorAll('.sheet').forEach(sh=>{const head=sh.querySelector('.sheet-head');if(!head)return;const body=document.createElement('div');body.className='sheet-body';while(head.nextSibling)body.appendChild(head.nextSibling);sh.appendChild(body)});

const I18N = {
 zh:{
  kinds:{'podcast-notes':'Podcast','social-digest':'社群焦點','weekly':'週報','weekly-report':'週報','transcript':'逐字稿','broker-report':'券商報告'},
  types:{'podcast-notes':'Podcast 筆記','social-digest':'社群財經焦點','weekly':'財經週報','weekly-report':'財經週報','transcript':'逐字稿','broker-report':'券商報告'},
  view:{bull:'利多',bear:'利空',neutral:'中立',split:'分歧',advice:'建議',wrap:'小結'},
  subscribe:'訂閱', home:'KaiNotes 首頁', settings:'顯示設定', done:'完成', toc:'段落', sections:'段落',
  appearance:'外觀', auto:'自動', light:'淺色', dark:'深色', size:'字級', s:'小', m:'標準', l:'大', language:'語言',
  cutLbl:'付費切點（預設值來自這篇的 frontmatter）', cutSummary:'摘要後', cutKey:'關鍵數據後', cutNone:'全文免費',
  memberLbl:'以讀者身分檢視', guest:'未訂閱', member:'訂閱者', note:'正式網站只有管理者登入時才會出現這個面板；付費段落由伺服器端移除。', adminTitle:'管理者預覽', adminBtn:'管理', close:'關閉',
  loading:'載入中…', today:'今日焦點', readMore:'閱讀全文', hot:'本週熱門個股', nNotes:n=>`${n} 篇`, filters:[['all','全部'],['podcast-notes','Podcast'],['social-digest','社群焦點'],['weekly','週報']],
  filterAria:'篩選類型', free:'免費', listen:'收聽原集', listenShort:'收聽', transcript:'逐字稿', minutes:n=>`閱讀約 ${n} 分鐘`,
  related:'相關標的', answerIn:'答案在', relatedSection:'相關段落', source:'資料：', approx:'約 ', orMore:' 以上',
  pwTitle:'登入後閱讀完整筆記', pwBody:p=>`本篇還有 ${p.join('、')}。`, pwSub:'登入 / 註冊', pwLogin:'登入 / 註冊 KaiNotes',
  pTopics:(n,d)=>d?`${n} 個主題段（${d}）`:`${n} 個主題段`, pPoint:(l,n)=>`${l} ${n} 點`, pJoin:'、', pCharts:n=>`${n} 張圖表`, pStrategy:n=>`投資策略 ${n} 點`, pQuestions:n=>`複習問題 ${n} 題`,
  disclaimer:'內容僅供參考，非投資建議。', sameShow:'推薦閱讀', prevEp:'上一集', nextEp:'下一集', quotes:'相關標的', nTk:n=>`${n} 檔`, quotesAria:'查看相關標的', quoteAsOf:d=>`${d}收盤`, nSec:n=>`${n} 段`,
  tw:'台股', us:'美股', mentioned:n=>`${n} 篇筆記提及`, noMention:'這週沒有筆記提到這檔個股。',
  podcasts:'Podcast 節目', nShows:n=>`${n} 個節目`, nNotesLong:n=>`${n} 篇筆記`, latest:'最新：',
  stubTitle:'這篇的完整內文不在原型裡', stubBody:'原型只收錄 12 月 2 日《游庭皓的財經皓角》一篇完整筆記，其他文章用來示範列表與個股頁。', stubCta:'看完整範例', summary:'摘要',
  tSub:'訂閱與付款流程不在這版原型範圍內', tTranscript:'逐字稿頁會在下一版加入', tMember:'已切換為訂閱者預覽', loadFail:'頁面載入失敗：', chartFail:'圖表載入失敗',
  up:'漲', down:'跌', rise:'漲', fall:'跌', flat:'平', lang:'zh-Hant-TW'
 },
 en:{
  kinds:{'podcast-notes':'Podcast','social-digest':'Social','weekly':'Weekly','weekly-report':'Weekly','transcript':'Transcript','broker-report':'Broker'},
  types:{'podcast-notes':'Podcast notes','social-digest':'Social digest','weekly':'Weekly review','weekly-report':'Weekly review','transcript':'Transcript','broker-report':'Broker report'},
  view:{bull:'Bullish',bear:'Bearish',neutral:'Neutral',split:'Divergence',advice:'Advice',wrap:'Takeaway'},
  subscribe:'Subscribe', home:'KaiNotes home', settings:'Display', done:'Done', toc:'Contents', sections:'Sections',
  appearance:'Appearance', auto:'Auto', light:'Light', dark:'Dark', size:'Text size', s:'Small', m:'Default', l:'Large', language:'Language',
  cutLbl:'Paywall cut (default comes from the note\'s frontmatter)', cutSummary:'After summary', cutKey:'After key data', cutNone:'All free',
  memberLbl:'View as', guest:'Not subscribed', member:'Subscriber', note:'On the live site this panel only appears when an admin is signed in, and paid sections are removed on the server.', adminTitle:'Admin preview', adminBtn:'Admin', close:'Close',
  loading:'Loading…', today:'Today', readMore:'Read the digest', hot:'Trending tickers this week', nNotes:n=>`${n} ${n>1?'notes':'note'}`, filters:[['all','All'],['podcast-notes','Podcasts'],['social-digest','Social'],['weekly','Weekly']],
  filterAria:'Filter by type', free:'Free', listen:'Listen', listenShort:'Listen', transcript:'Transcript', minutes:n=>`${n} min read`,
  related:'Related tickers', answerIn:'Answer in', relatedSection:'related section', source:'Source: ', approx:'About ', orMore:' or more',
  pwTitle:'Sign in to read the full note', pwBody:p=>`This note also has ${p.join(', ')}.`, pwSub:'Sign in / Register', pwLogin:'Sign in / Register',
  pTopics:(n,d)=>d?`${n} topic sections (${d})`:`${n} topic sections`, pPoint:(l,n)=>`${n} ${l.toLowerCase()}`, pJoin:', ', pCharts:n=>`${n} ${n>1?'charts':'chart'}`, pStrategy:n=>`${n} strategy points`, pQuestions:n=>`${n} review questions`,
  disclaimer:'Notes compiled by KaiNotes from the episode, for reference only and not investment advice.', sameShow:'Recommended', prevEp:'Previous episode', nextEp:'Next episode', quotes:'Tickers in this note', nTk:n=>`${n}`, quotesAria:'Show related tickers', quoteAsOf:d=>`Close, ${d}`, nSec:n=>`${n} sections`,
  tw:'Taiwan', us:'US', mentioned:n=>`mentioned in ${n} ${n>1?'notes':'note'}`, noMention:'No notes mentioned this ticker this week.',
  podcasts:'Podcasts', nShows:n=>`${n} shows`, nNotesLong:n=>`${n} ${n>1?'notes':'note'}`, latest:'Latest: ',
  stubTitle:'This note is not in the prototype', stubBody:'The prototype includes one full note (游庭皓的財經皓角, Dec 2). The others show how lists and ticker pages work.', stubCta:'See the full example', summary:'Summary',
  tSub:'Subscription and payment are not part of this prototype', tTranscript:'The transcript page comes in the next version', tMember:'Now previewing as a subscriber', loadFail:'Page failed to load: ', chartFail:'Chart failed to load',
  up:'Up', down:'Down', rise:'Up', fall:'Down', flat:'Flat', lang:'en'
 }
};
const NAMES = {zh:{'2330':'台積電','NVDA':'輝達','AAPL':'蘋果','BRK.B':'波克夏','AXP':'美國運通','KO':'可口可樂','2454':'聯發科','AVGO':'博通','MRVL':'邁威爾','2383':'台光電','3017':'奇鋐','2324':'仁寶','5904':'寶雅','3443':'創意'},
 en:{'2330':'TSMC','NVDA':'NVIDIA','AAPL':'Apple','GOOGL':'Alphabet','BRK.B':'Berkshire','AXP':'American Express','KO':'Coca-Cola','META':'Meta','2454':'MediaTek','AVGO':'Broadcom','MRVL':'Marvell','2383':'Elite Material','3017':'Asia Vital Components','2324':'Compal','5904':'Poya','3443':'GUC'},
 native:{'2330':'台積電','NVDA':'NVIDIA','AAPL':'Apple','GOOGL':'Alphabet','BRK.B':'Berkshire Hathaway','AXP':'American Express','KO':'Coca-Cola','META':'Meta','2454':'聯發科','AVGO':'Broadcom','MRVL':'Marvell','2383':'台光電','3017':'奇鋐','2324':'仁寶','5904':'寶雅','3443':'創意'}};
let GLOSSARY={};
const isNonStock=t=>{const u=String(t||'').toUpperCase();return !!(GLOSSARY[t]||GLOSSARY[u]);};
Promise.all([
  fetch('/wp-content/plugins/kainotes-core/frontend/tw-stocks.json?v=20261218').then(r=>r.ok?r.json():fetch('/tw-stocks.json').then(x=>x.ok?x.json():null)).catch(()=>null),
  fetch('/wp-content/plugins/kainotes-core/frontend/us-stocks.json?v=20261218').then(r=>r.ok?r.json():fetch('/us-stocks.json').then(x=>x.ok?x.json():null)).catch(()=>null),
  fetch('/wp-content/plugins/kainotes-core/frontend/glossary.json?v=20261218').then(r=>r.ok?r.json():fetch('/glossary.json').then(x=>x.ok?x.json():null)).catch(()=>null)
]).then(([tw,us,gl])=>{
  if(gl) GLOSSARY=(gl.terms&&typeof gl.terms==='object')?gl.terms:gl;
  if(us){
    if(us.en||us.zh){
      for(const[k,v]of Object.entries(us.en||{})){US_SET.add(k);if(!NAMES.en[k])NAMES.en[k]=v;if(!NAMES.native[k])NAMES.native[k]=v;}
      for(const[k,v]of Object.entries(us.zh||{})){US_SET.add(k);if(v&&v.trim().toLowerCase()!==(NAMES.native[k]||'').trim().toLowerCase())NAMES.zh[k]=v;}
    }else{
      for(const[k,v]of Object.entries(us)){
        US_SET.add(k);
        if(v&&typeof v==='object'){if(v.nat&&!NAMES.native[k])NAMES.native[k]=v.nat;if(v.en&&!NAMES.en[k])NAMES.en[k]=v.en;if(v.zh&&!NAMES.zh[k])NAMES.zh[k]=v.zh;}
        else{const s=String(v||'');if(/[\u4e00-\u9fff]/.test(s)){if(!NAMES.zh[k])NAMES.zh[k]=s;}else{if(!NAMES.en[k])NAMES.en[k]=s;if(!NAMES.native[k])NAMES.native[k]=s;}}
      }
    }
  }
  if(tw){
    for(const[k,v]of Object.entries(tw)){
      if(v&&typeof v==='object'){if(v.zh&&(!NAMES.zh[k]||/^\d{4,6}[A-Z]?$/.test(k)))NAMES.zh[k]=v.zh;if(v.nat&&(!NAMES.native[k]||/^\d{4,6}[A-Z]?$/.test(k)))NAMES.native[k]=v.nat;if(v.en&&!NAMES.en[k])NAMES.en[k]=v.en;}
      else{if(!NAMES.zh[k]||/^\d{4,5}[A-Z]?$/.test(k))NAMES.zh[k]=v;if(!NAMES.native[k]||/^\d{4,5}[A-Z]?$/.test(k))NAMES.native[k]=v;}
    }
  }
  for(const[k,v]of Object.entries(KN_API.stocks||{})){if(v==='')delete NAMES.zh[k];else NAMES.zh[k]=v;}
  Object.assign(NAMES.en,KN_API.stocks_en||{});Object.assign(NAMES.native,KN_API.stocks_native||{});
  if((tw||us||gl)&&typeof route==='function'&&(!api.on()||(LIST.length&&(!curRoute().startsWith('note-')||MD_CACHE[curRoute().slice(5)]))))route();
}).catch(()=>{});
const VIEW = {'利多':'bull','利利多':'bull','利空':'bear','利利空':'bear','中立':'neutral','分歧':'split','建議':'advice','小結':'wrap','Bullish':'bull','Bearish':'bear','Neutral':'neutral','Divergence':'split','Advice':'advice','Takeaway':'wrap'};
const VIEW_LBL = {zh:{bull:'利多',bear:'利空',neutral:'中立',split:'分歧',advice:'建議',wrap:'小結'},en:{bull:'Bullish',bear:'Bearish',neutral:'Neutral',split:'Divergence',advice:'Advice',wrap:'Takeaway'}};
const KIND_BY_ID = {'summary':'summary','key-data':'keydata','strategy':'strategy','review':'questions','life':'appendix','joke':'appendix','books':'appendix','food':'appendix','sources':'sources'};
const SHOWS = {'游庭皓的財經皓角':'yu','博音':'boyin','科技浪 Tech.wav':'techwav','財報狗':'cbdog','韭菜畢業班':'leek','社群財經焦點':'social-financial-notes'};
const TOPICS = {FINANCE:{zh:'財經',en:'Finance'},TECHNOLOGY:{zh:'科技',en:'Technology'},CRYPTO:{zh:'加密貨幣',en:'Crypto'},REAL_ESTATE:{zh:'房產',en:'Real Estate'},HEALTH:{zh:'健康',en:'Health'},EDUCATION:{zh:'教育',en:'Education'},LIVING:{zh:'生活',en:'Living'},SELF_GROWTH:{zh:'自我成長',en:'Self Growth'},OTHERS:{zh:'其他',en:'Others'}};
const showSlug=n=>SHOWS[n]||encodeURIComponent(n);
const seriesPath=(n,t)=>{if(t==='social-digest'||n==='社群財經焦點')return '/social/financial';if(t==='weekly'||t==='weekly-report'||n==='財經週報')return '/weekly/financial';return '/podcast/'+showSlug(n);};
const showNameFromSlug=slug=>{if(slug==='social-financial-notes')return '社群財經焦點';if(slug==='weekly-financial')return '財經週報';return Object.keys(SHOWS).find(k=>SHOWS[k]===slug)||(()=>{try{const d=decodeURIComponent(slug);return allItems().some(i=>i.series===d)?d:'';}catch(_){return '';}})();};
/* Podcast cover art: production fills this from the show's RSS <itunes:image> (n8n already reads the feed)
   or from the note frontmatter `show_cover`. Empty → the initial-letter tile is shown instead. */
const SHOW_COVERS={};
const showCover=(name,eps=[])=>(eps.find(e=>e.show_cover)||{}).show_cover||SHOW_COVERS[name]||'';
const coverTile=(name,eps)=>{const c=showCover(name,eps);return `<span class="mono" aria-hidden="true">${c?`<img src="${esc(c)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">`:''}${esc(name.slice(0,1))}</span>`};

let LIST = [
 {id:'social-20261202-0934',type:'social-digest',title:'社群財經焦點',published_at:'2026-12-02T09:34+08:00',coverage:'12/01 17:23 – 12/02 09:34',excerpt:'本期市場聚焦於美股總體去槓桿結束後的反彈拐點、AI 運算架構的典範轉移，以及太空基礎設施的前瞻博弈。大摩 Michael Wilson 與 Bill Ackman 一致看多美股啟動新一輪攻勢，但市場對 AI 表外融資疑慮與 2027 年政經監管仍抱持警戒。',
  en:{excerpt:'This edition focuses on the rebound turning point after US market deleveraging, a paradigm shift in AI compute architecture and the race for space infrastructure. Morgan Stanley\'s Michael Wilson and Bill Ackman both see a new leg up for US stocks, while the market stays wary of off-balance-sheet AI financing and 2027 regulation.'},tickers:['NVDA','2330'],free_until:'key-data'},
 {id:'yu-20261202',full:true},
 {id:'social-20261201-1723',type:'social-digest',title:'社群財經焦點',published_at:'2026-12-01T17:23+08:00',coverage:'12/01 09:05 – 12/01 17:23',excerpt:'近期市場焦點聚集於美股微觀結構演變、年末反彈的可持續性，以及半導體與 AI 算力供應鏈的瓶頸。',
  en:{excerpt:'Attention is on shifts in US market microstructure, whether the year-end rebound can last, and bottlenecks in the semiconductor and AI compute supply chain.'},tickers:['NVDA'],free_until:'key-data'},
 {id:'yu-20261201',type:'podcast-notes',source_url:'https://soundcloud.com/l9j0totnyhgh/2026-12-1-12-ai',series:'游庭皓的財經皓角',host:'游庭皓',title:'美股止跌了！12 月能解套嗎？老黃闖國會 AI 能翻身？',published_at:'2026-12-01T09:10+08:00',excerpt:'美股 11 月收長下影線，標普等權指數（RSP）已收復月內跌幅，市場呈現顯著的內部「校正回歸」與防禦輪動，大型科技權值股承壓而多數成分股維持平穩。',
  en:{title:'US Stocks Stop Falling! Can December Bring Relief? Jensen Huang Goes to Congress — Can AI Recover?',excerpt:'US stocks closed November with a long lower shadow and the equal-weight S&P 500 (RSP) recovered its monthly loss, a clear internal rotation into defence while mega-cap tech stayed under pressure.'},tickers:['NVDA','META'],free_until:'key-data'},
 {id:'social-20261201-0905',type:'social-digest',title:'社群財經焦點',published_at:'2026-12-01T09:05+08:00',coverage:'11/30 17:31 – 12/01 09:05',excerpt:'本期市場聚焦於 AI 算力基礎設施與硬體供應鏈的結構性變化、網路安全與密碼學的技術典範轉移，以及加密貨幣生態向傳統金融資產與「全資產品類」的靠攏。',
  en:{excerpt:'This edition covers structural change in AI compute infrastructure and the hardware supply chain, a paradigm shift in security and cryptography, and crypto moving closer to traditional assets and "all asset classes".'},tickers:['NVDA','3443'],free_until:'key-data'},
 {id:'boyin-253',type:'podcast-notes',source_url:'https://open.firstory.fm/story/cmwyfly9l02en01x3bw9f1sn5',series:'博音',host:'曾博恩',title:'股市裡，每個人都覺得自己是對的 ft. Vincent',published_at:'2026-11-30T16:02+08:00',excerpt:'本集邀請前 J.P. Morgan 執行董事、慢報共同創辦人 Vincent（余鎮文），深入探討個股研究框架、財報解讀方法與投資心態。',
  en:{title:'In the Stock Market, Everyone Thinks They Are Right ft. Vincent',excerpt:'Former J.P. Morgan executive director and Slow Daily co-founder Vincent (余鎮文) on stock research frameworks, reading financial statements and investor mindset.'},tickers:['5904'],free_until:'none'},
 {id:'techwav-31',type:'podcast-notes',source_url:'https://open.firstory.fm/story/cmx2qra3109ru01zfeqcpbxr4',series:'科技浪 Tech.wav',host:'哈利',title:'看多 AI，為什麼反而看空輝達和台積電？拆解 Leopold 的投資人信',published_at:'2026-11-30T12:02+08:00',excerpt:'本集探討知名避險基金 Situational Awareness LP 釋出的投資人信，以及 Google 推出的最新中型模型 Gemini 4 Neon。',
  en:{title:'Bullish on AI, So Why Bearish on NVIDIA and TSMC? Unpacking Leopold\'s Investor Letter',excerpt:'A look at the investor letter from hedge fund Situational Awareness LP and Google\'s new mid-size model, Gemini 4 Neon.'},tickers:['NVDA','2330','GOOGL'],free_until:'summary'},
 {id:'yu-20261130',type:'podcast-notes',source_url:'https://soundcloud.com/l9j0totnyhgh/2026-11-30',series:'游庭皓的財經皓角',host:'游庭皓',title:'台韓國家隊大護盤 誰能擋外資？恐慌退潮！低點已浮現？',published_at:'2026-11-30T09:03+08:00',excerpt:'美股感恩節後迎來顯著反彈，恐慌指數（VIX）單週暴跌 34%，顯示「殺估值」階段接近尾聲；然而信用市場避險情緒依然高漲。',
  en:{title:'Taiwan and Korea Step In to Defend Markets. Can They Hold Off Foreign Selling? Panic Fades — Is the Bottom In?',excerpt:'US stocks rebounded sharply after Thanksgiving and the VIX fell 34% in a week, suggesting the de-rating phase is nearly over, though risk aversion in credit markets remains high.'},tickers:[],free_until:'key-data'},
 {id:'cbdog-583',type:'podcast-notes',source_url:'https://open.firstory.fm/story/cmx20teo508pu01xkcso6gous',series:'財報狗',host:'財報狗',title:'長照產業輪廓，如何導入 AI 解決缺工現況 ft. Jubo 智齡科技康仕仲',published_at:'2026-11-30T07:02+08:00',excerpt:'臺灣已邁入超高齡社會（65 歲以上人口達 20%），預估 2035 年將攀升至 29%；臺灣長照整體產值目前約 3,500 億元，預期 10 年內將倍增至 6,500 億元。',
  en:{title:'The Long-Term Care Industry and How AI Can Ease Staff Shortages ft. Jubo\'s 康仕仲',excerpt:'Taiwan is now a super-aged society (20% aged 65+), expected to reach 29% by 2035; long-term care is worth about NT$350 billion today and may reach NT$650 billion within 10 years.'},tickers:['2324'],free_until:'none'},
 {id:'leek-279',type:'podcast-notes',source_url:'https://player.soundon.fm/p/70907bd6-d0ae-4b64-bc38-2bf48ae4fc36/episodes/53a4f16e-95ac-4013-a353-25b8f19ed171',series:'韭菜畢業班',host:'叔叔',title:'台股震盪不止！拆解馬斯克從地面算力到太空 AI 的布局，台灣誰能受惠？',published_at:'2026-11-29T13:25+08:00',excerpt:'SpaceX 獲 FCC 核准最多部署 100 萬顆衛星建立「Star Cloud」，以繞過地面算力面臨的電力、水資源與環保等瓶頸。',
  en:{title:'Taiwan Stocks Keep Swinging! Musk\'s Move from Ground Compute to Space AI — Who in Taiwan Benefits?',excerpt:'SpaceX won FCC approval for up to 1 million satellites in a "Star Cloud" to get around the power, water and environmental limits of ground-based compute.'},tickers:['2383','3017'],free_until:'key-data'},
 {id:'weekly-20261129',type:'weekly',title:'財經週報',published_at:'2026-11-29T09:56+08:00',coverage:'11/22 – 11/28',excerpt:'本週全球金融市場面臨極端流動性擠壓與去槓桿風暴。臺股經歷單週暴跌 7,641 點後上演千點急漲急跌的「猴市」洗盤。',
  en:{excerpt:'Global markets faced an extreme liquidity squeeze and deleveraging this week. Taiwan stocks fell 7,641 points in a week, then swung by a thousand points a day in a choppy "monkey market".'},tickers:['2330','2454','AAPL','AVGO','MRVL'],free_until:'summary'}
];

/* ---------- settings ---------- */
const store = {get(k,d){try{return localStorage.getItem('kn-'+k)||d}catch(e){return d}},set(k,v){try{localStorage.setItem('kn-'+k,v)}catch(e){}}};

/* =====================================================================
   BACKEND INTEGRATION POINTS
   Everything the page needs from a server goes through KN_API / api below.
   KN_API.base empty  → prototype mode: embedded sample data, simulated login.
   KN_API.base set    → every call goes to `${base}${path}`; see docs/04-api/api-contract.md
   ===================================================================== */
const MD_CACHE={};
const api={
  on:()=>!!KN_API.base,
  url(key,vars={}){return KN_API.base+KN_API.paths[key].replace(/\{(\w+)\}/g,(_,k)=>encodeURIComponent(vars[k]??''))},
  async get(key,vars){const h={Accept:'application/json'};if(KN_API.nonce)h['X-WP-Nonce']=KN_API.nonce;const r=await fetch(api.url(key,vars),{credentials:'include',headers:h});if(!r.ok)throw new Error(`${key} ${r.status}`);return r.json()},
  /* boot: replace the embedded sample data with server data; any failed call keeps the sample */
  async boot(){
    if(!api.on()) return;
    LIST=[]; const cr=curRoute(); if(cr.startsWith('note-')) renderNoteSkeleton(cr.slice(5)); else renderSkeleton();
    const [notes,me]=await Promise.allSettled([api.get('notes'),api.get('me')]);
    if(notes.status==='fulfilled'&&Array.isArray(notes.value)) LIST=notes.value.map(n=>({...n,tickers:(n.tickers||[]).map(String)}));
    if(me.status==='fulfilled'&&me.value){S.member=me.value.member==='guest'?'guest':'member';S.admin=me.value.member==='admin';S.me=me.value;}
    const syms=[...new Set(LIST.flatMap(n=>n.tickers||[]))];
    if(SHOW_QUOTES&&syms.length){try{const q=await api.get('quotes',{symbols:syms.join(',')});if(q&&q.d)QUOTES=q}catch(e){console.warn(e)}}
    LIST.forEach(n=>{if(n.show_cover&&n.series&&!SHOW_COVERS[n.series])SHOW_COVERS[n.series]=n.show_cover});
  },
  /* make sure a note's markdown is available before rendering its page */
  async note(id){
    if(!api.on()) return;
    let gated=false, lockedInfo=null, guestQuota=null;
function getDeviceId(){
  let fp='';
  try{
    const c=document.createElement('canvas'),g=c.getContext('2d');
    if(g){g.textBaseline='top';g.font='14px Arial';g.fillText('KaiNotes',2,2);fp=c.toDataURL();}
  }catch(_){}
  const raw=[navigator.userAgent,navigator.language,screen.width+'x'+screen.height,screen.colorDepth,Intl.DateTimeFormat().resolvedOptions().timeZone||'',navigator.hardwareConcurrency||'',fp].join('|');
  let h=2166136261;
  for(let i=0;i<raw.length;i++){h^=raw.charCodeAt(i);h=Math.imul(h,16777619);}
  const hash=(h>>>0).toString(36);
  try{
    let id=localStorage.getItem('kn_did');
    if(!id){id=hash+'_'+Math.random().toString(36).slice(2,8);localStorage.setItem('kn_did',id);}
    return hash+'_'+id.split('_')[0];
  }catch(_){return hash;}
}
    if(!MD_CACHE[id]){const r=await api.get('note',{id,did:getDeviceId()});MD_CACHE[id]=r.markdown;gated=!!r.gated;lockedInfo=r.locked_info||null;guestQuota=r.guest_quota||null;}
    const it=LIST.find(x=>x.id===id); if(it){it.full=true;if(gated)it._gated=true;if(lockedInfo)it._lockedInfo=lockedInfo;if(guestQuota)it._guestQuota=guestQuota;}
  },
  link(name){return api.on()&&KN_API.links[name]||''},
  shareUrl(id){return KN_API.canonical?`${KN_API.canonical}/${encodeURIComponent(id)}?utm_source=share`:location.href},
};
const S = {theme:store.get('theme','auto'),size:store.get('size','m'),cut:store.get('cut','key-data'),member:store.get('member','guest'),lang:'zh'}  /* English UI parked: Kai chose browser translation (2026-12-02) */;
const L=()=>I18N[S.lang]||I18N.zh;
const TN=t=>{const s=(NAMES[S.lang]||{})[t]||NAMES.native[t]||NAMES.zh[t]||t;if(S.lang==='zh'&&/[\u4e00-\u9fff]/.test(s))return s.replace(/\s+[A-Za-z0-9&.\- ]+$/,'').trim();return s;};
const TN2=t=>{const loc=(NAMES[S.lang]||{})[t]||'',nat=NAMES.native[t]||'';if(loc&&nat&&loc.trim().toLowerCase()!==nat.trim().toLowerCase())return `${loc} ${nat}`;return loc||nat||t;};
const root = document.documentElement;
function applyTheme(){
  if(S.theme==='auto') root.removeAttribute('data-kn-theme'); else root.setAttribute('data-kn-theme',S.theme);
  root.lang=L().lang;
  document.getElementById('subBtn').hidden = true;
  if(typeof renderAcct==='function') renderAcct();
  document.querySelectorAll('[data-i18n]').forEach(el=>{const v=L()[el.dataset.i18n]; if(typeof v==='string') el.textContent=v;});
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>{const v=L()[el.dataset.i18nAria]; if(typeof v==='string') el.setAttribute('aria-label',v);});
  document.querySelectorAll('[data-set]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(S[g.dataset.set]===b.dataset.v))));
  const tc=document.querySelector('meta[name="theme-color"]');
  if(tc){const isDk=S.theme==='dark'||(S.theme==='auto'&&matchMedia('(prefers-color-scheme:dark)').matches);tc.setAttribute('content',getComputedStyle(root).getPropertyValue('--bg').trim()||(isDk?'#141414':'#ffffff'));}
  redrawCharts();
}
/* ---------- colour themes ----------
   Each palette fills the same token set. Light and dark are chosen separately and remembered
   (kn-light / kn-dark); "auto" follows the system and uses whichever of the two applies.
   Add a palette here to add a theme; the settings sheet lists them automatically. */
const PALETTES={
  light:{
    white:{name:'白色',bg:'#ffffff',bg2:'#f5f5f7',bg3:'#e9e9ee',elev:'#ffffff',ink:'#1d1d1f',ink2:'#6e6e73',nav:'rgba(255,255,255,.82)',tagBear:'#dcdce2',tagNeutral:'#ffffff',xbtn:'#f5f5f7'},
    grey: {name:'淺灰',bg:'#ececee',bg2:'#e1e1e5',bg3:'#d5d5db',elev:'#f4f4f6',ink:'#1d1d1f',ink2:'#5f5f65',nav:'rgba(236,236,238,.85)',tagBear:'#c8c8cf',tagNeutral:'#f4f4f6',xbtn:'#e1e1e5'},
    warm: {name:'米色',bg:'#f6f1e7',bg2:'#ece5d6',bg3:'#e0d7c4',elev:'#fbf8f1',ink:'#2b2620',ink2:'#6a6154',nav:'rgba(246,241,231,.85)',tagBear:'#d4c9b3',tagNeutral:'#fbf8f1',xbtn:'#ece5d6'}
  },
  dark:{
    black:{name:'黑色',bg:'#141414',bg2:'#1f1f21',bg3:'#2c2c2e',elev:'#1f1f21',ink:'#f5f5f7',ink2:'#a1a1a6',nav:'rgba(20,20,20,.8)',tagBear:'#0e0e0f',tagNeutral:'#2c2c2e',xbtn:'#2c2c2e'},
    contrast:{name:'高對比',bg:'#000000',bg2:'#141416',bg3:'#242428',elev:'#121214',ink:'#ffffff',ink2:'#c7c7cc',nav:'rgba(0,0,0,.86)',tagBear:'#000000',tagNeutral:'#242428',xbtn:'#242428'}
  }
};
const PAL_VARS={bg:'--bg',bg2:'--bg2',bg3:'--bg3',elev:'--elev',ink:'--ink',ink2:'--ink2',nav:'--nav',tagBear:'--tag-bear',tagNeutral:'--tag-neutral',xbtn:'--xbtn'};
S.light=PALETTES.light[store.get('light','white')]?store.get('light','white'):'white';
S.dark=PALETTES.dark[store.get('dark','black')]?store.get('dark','black'):'black';
const darkMQ=matchMedia('(prefers-color-scheme: dark)');
const effectiveTheme=()=>(S.theme==='dark'||(S.theme==='auto'&&darkMQ.matches))?'dark':'light';
function syncPalGroups(){
  const mode=effectiveTheme();
  const showL=mode==='light'&&Object.keys(PALETTES.light).length>1;
  const showD=mode==='dark'&&Object.keys(PALETTES.dark).length>1;
  const l=document.getElementById('lightPalGroup'), d=document.getElementById('darkPalGroup');
  l.classList.toggle('open',showL); l.setAttribute('aria-hidden',String(!showL));
  d.classList.toggle('open',showD); d.setAttribute('aria-hidden',String(!showD));
}
darkMQ.addEventListener('change',()=>{ if(S.theme==='auto'){ syncPalGroups(); redrawCharts(); } });
function applyPalette(deferVis){
  const l=PALETTES.light[S.light], d=PALETTES.dark[S.dark];
  for(const [k,v] of Object.entries(PAL_VARS)) root.style.setProperty(v,`light-dark(${l[k]},${d[k]})`);
  root.dataset.knLight=S.light; root.dataset.knDark=S.dark;
  document.querySelectorAll('.swatches').forEach(g=>{const mode=g.dataset.pal;
    if(!g.children.length) g.innerHTML=Object.entries(PALETTES[mode]).map(([id,p])=>`<button class="swatch" role="radio" data-id="${id}"><i style="background:${p.bg}"><b style="background:${p.ink2}"></b></i>${p.name}</button>`).join('');
    g.querySelectorAll('.swatch').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.id===S[mode])));});
  // palette choices only appear under the mode they belong to, to keep the sheet short
  if(!deferVis) syncPalGroups();
}
document.querySelectorAll('.swatches').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('.swatch');if(!b)return;
  const mode=g.dataset.pal; if(S[mode]===b.dataset.id) return; S[mode]=b.dataset.id; store.set(mode,S[mode]);
  if(S.theme!==mode&&S.theme!=='auto'){ S.theme=mode; store.set('theme',mode); }
  switchTheme();}));
/* theme change: the whole page cross-fades at once instead of each element changing colour on its own timer */
function switchTheme(){
  const apply=()=>{ root.classList.add('kn-theming'); applyPalette(true); applyTheme(); redrawCharts(); };
  const done=()=>requestAnimationFrame(()=>{ root.classList.remove('kn-theming'); requestAnimationFrame(syncPalGroups); });
  if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches){ applyPalette(); applyTheme(); redrawCharts(); return; }
  document.startViewTransition(apply).finished.finally(done);
}
document.querySelectorAll('[data-set]').forEach(g=>{
  if(g.id==='themeSeg') return;
  g.addEventListener('click',e=>{
    const b=e.target.closest('button'); if(!b) return;
    const k=g.dataset.set; S[k]=b.dataset.v; store.set(k,S[k]); if(k==='theme') switchTheme(); else applyTheme();
    if(k==='cut'||k==='member'||k==='lang'){ const y=scrollY; route(); if(k==='lang') scrollTo(0,0); else scrollTo(0,y); }
  });
});

/* ---------- sheets & toast ---------- */
const scrim=document.getElementById('scrim');
let openSheet=null, lastFocus=null;
function showSheet(id){ lastFocus=document.activeElement; openSheet=document.getElementById(id); openSheet.classList.add('on'); scrim.classList.add('on'); openSheet.setAttribute('tabindex','-1'); openSheet.focus({preventScroll:true}); }
function hideSheet(){ if(!openSheet) return; openSheet.classList.remove('on'); scrim.classList.remove('on'); openSheet=null; lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true}); }
scrim.addEventListener('click',hideSheet);
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',hideSheet));
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideSheet()});
document.getElementById('settingsBtn').addEventListener('click',()=>{showSheet('settingsSheet');if(typeof themeSegApi!=='undefined')requestAnimationFrame(()=>themeSegApi.sync());});
document.getElementById('adminBtn').addEventListener('click',()=>showSheet('adminSheet'));
/* account: guest → person icon; signed in → avatar (live site: WordPress profile photo) */
const AVATAR="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><rect width="60" height="60" fill="#dec7f6"/><text x="30" y="39" font-family="-apple-system,Helvetica,sans-serif" font-size="26" font-weight="600" text-anchor="middle" fill="#5b3d8a">K</text></svg>');
function renderAcct(){
  const m=S.member==='member', btn=document.getElementById('acctBtn'), av=document.getElementById('acctAvatar');
  av.hidden=!m; btn.querySelector('.acct-ic').style.display=m?'none':''; if(m) av.src=S.me?.avatar||AVATAR; btn.setAttribute('aria-label',m?'會員：Kai':'登入或註冊');
  const shTitle=document.querySelector('#acctSheet h3, #acctSheet .sheet-head h2'); if(shTitle) shTitle.textContent='會員';
  document.getElementById('acctBody').innerHTML=m
    ?`<div class="acct-head"><img src="${esc(S.me?.avatar||AVATAR)}" alt=""><div><b>${esc(S.me?.name||'Kai')}</b><small>${esc(S.me?(S.me.plan||'')+(S.me.next_charge?` · 下次扣款 ${fmtDate(S.me.next_charge,false)}`:''):'月訂閱 · 下次扣款 1月2日')}</small></div></div>
      <ul class="acct-list"><li><button data-a="profile">帳號設定${ICON.chev}</button></li></ul>
      <ul class="acct-list"><li><button data-a="bookmarks">我的收藏</button></li><li><button data-a="out" class="accent">登出</button></li></ul>`
    :`<div class="acct-cta"><p>登入後即可閱讀完整筆記並管理個人收藏。</p><button class="cap cap-accent" data-a="login">登入</button></div>`;
}
document.getElementById('termsBtn')?.addEventListener('click',()=>showSheet('termsSheet'));
document.querySelectorAll('[data-soc]').forEach(a=>{const def={threads:'https://www.threads.com/@kainotes.ai',telegram:'https://t.me/KaiNotes_AI'};const href=(KN_API.links&&KN_API.links[a.dataset.soc])||def[a.dataset.soc];if(href){a.href=href;a.target='_blank';a.rel='noopener noreferrer';return}});
{const fab=document.getElementById('adminBtn'),ft=document.getElementById('siteFoot');const lift=()=>{const v=Math.max(0,Math.ceil(innerHeight-ft.getBoundingClientRect().top));fab.style.transform=v?`translateY(-${v}px)`:''};addEventListener('scroll',lift,{passive:true});addEventListener('resize',lift);new ResizeObserver(lift).observe(document.body);lift();}
document.getElementById('acctBtn').addEventListener('click',()=>{if(S.member!=='member'){openLoginModal();return;}renderAcct();showSheet('acctSheet')});
document.getElementById('acctBody').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
  if(a==='login'){openLoginModal();return}
  if(a==='profile'){hideSheet();navTo('/account');return}
  if(a==='bookmarks'){hideSheet();navTo('/bookmarks');return}
  else if(a==='out'){
    const shTitle=document.querySelector('#acctSheet h3, #acctSheet .sheet-head h2'); if(shTitle) shTitle.textContent='確認登出';
    document.getElementById('acctBody').innerHTML=`<p style="color:var(--ink2);font-size:15px;margin:0 0 18px">確定要登出目前的 KaiNotes 帳號嗎？</p><div style="display:flex;gap:10px;justify-content:flex-end"><button type="button" class="cap" id="logoutCancelBtn">取消</button><button type="button" class="cap cap-accent" id="logoutConfirmBtn">確定登出</button></div>`;
    showSheet('acctSheet');
    document.getElementById('logoutCancelBtn').onclick=()=>{hideSheet();renderAcct();};
    document.getElementById('logoutConfirmBtn').onclick=async()=>{
      S.member='guest';store.set('member','guest');hideSheet();
      if(api.on()){try{await fetch(KN_API.base+'/logout',{method:'POST',credentials:'include',headers:{'X-WP-Nonce':KN_API.nonce||''}});}catch(_){}}
      toast('已登出');
      location.href='/';
    };
  }
  else toast(a==='sub'?L().tSub:'會員資料頁不在這版原型範圍內');});
document.getElementById('navTitle').addEventListener('click',()=>{ if(document.getElementById('art')) showSheet('tocSheet'); });
/* drag a sheet down by its handle to close (phone layout) */
document.querySelectorAll('.sheet').forEach(sh=>{
  let y0=null,dy=0,t0=0;
  sh.addEventListener('pointerdown',e=>{ if(innerWidth>=700||!e.target.closest('.grabber,.sheet-head')||e.target.closest('button')) return; y0=e.clientY;t0=performance.now();dy=0;sh.style.transition='none';try{sh.setPointerCapture(e.pointerId)}catch(_){} });
  sh.addEventListener('pointermove',e=>{ if(y0===null) return; dy=Math.max(0,e.clientY-y0); sh.style.transform=`translateY(${dy}px)`; });
  const end=()=>{ if(y0===null) return; y0=null; const v=dy/Math.max(1,performance.now()-t0); sh.style.transition=''; sh.style.transform=''; if(dy>90||(dy>24&&v>.5)) hideSheet(); };
  sh.addEventListener('pointerup',end); sh.addEventListener('pointercancel',end);
});
/* stock quotes disabled until a free commercial US market data API is confirmed */
const SHOW_QUOTES=false;
/* sample closing quotes: the live site fills these from a market data API */
let QUOTES={asof:'2026-12-01T14:30+08:00',d:{'2330':{c:1450,ch:25},'BRK.B':{c:498.2,ch:-1.85},'AAPL':{c:281.4,ch:1.12},'GOOGL':{c:296.19,ch:-3.79},'AXP':{c:368.5,ch:2.4},'KO':{c:70.85,ch:-0.31},'NVDA':{c:152.56,ch:-3.86},'META':{c:642.3,ch:-5.1},'2454':{c:1385,ch:-15},'AVGO':{c:333.55,ch:-8.31},'MRVL':{c:141.29,ch:-12.38},'2383':{c:612,ch:9},'3017':{c:1080,ch:-20},'2324':{c:33.1,ch:0.25},'5904':{c:402.5,ch:-2},'3443':{c:1525,ch:35}}};
const isTW=t=>/^\d{4}$/.test(t);
function sparkSVG(sym,q){
  if(Array.isArray(q.intraday)&&q.intraday.length>1) return sparkPath(q.intraday,q.c-q.ch);
  let seed=[...sym].reduce((a,c)=>a*31+c.charCodeAt(0),7)>>>0; const rnd=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
  // intraday: one point per 5 minutes of the session (TW 09:00-13:30 = 54, US 09:30-16:00 = 78); baseline = previous close
  const n=isTW(sym)?55:79, prev=q.c-q.ch, amp=Math.max(Math.abs(q.ch),q.c*.006)*.28; const w=[0]; let m=0;
  for(let i=1;i<n;i++){ m=m*.7+(rnd()-.5)*amp; w.push(w[i-1]+m); }
  const v=w.map((x,i)=>prev+x+(q.ch-w[n-1])*i/(n-1));
  return sparkPath(v,prev);
}
/* draws an intraday line against the previous close (dashed). `v` = prices in time order */
function sparkPath(v,prev){
  const n=v.length;
  const lo=Math.min(prev,...v), hi=Math.max(prev,...v), H=30, W=64, pad=2;
  const y=x=>pad+(H-2*pad)*(1-(x-lo)/Math.max(1e-9,hi-lo));
  const pts=v.map((x,i)=>`${(i*W/(n-1)).toFixed(1)},${y(x).toFixed(1)}`).join(' ');
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" aria-hidden="true"><line x1="0" x2="${W}" y1="${y(prev).toFixed(1)}" y2="${y(prev).toFixed(1)}" stroke="currentColor" stroke-width="1" stroke-dasharray="2 2" opacity=".35"/><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}
const EU_SET=new Set(), US_SET=new Set(), CN_SET=new Set();
(async()=>{try{const r=await fetch((location.pathname.startsWith('/wp-')||typeof KN_API!=='undefined'&&KN_API.base?'/wp-content/plugins/kainotes-core/frontend/':'')+'eu-stocks.json?v=20261218');if(r.ok){const d=await r.json();for(const[k,v]of Object.entries(d)){EU_SET.add(k);if(v.nat&&!NAMES.native[k])NAMES.native[k]=v.nat;if(v.en&&!NAMES.en[k])NAMES.en[k]=v.en;if(v.zh&&!NAMES.zh[k])NAMES.zh[k]=v.zh;}}}catch(_){}})();
let _extraPromise=null;
function loadExtraMarkets(){
  if(_extraPromise) return _extraPromise;
  const base=(location.pathname.startsWith('/wp-')||typeof KN_API!=='undefined'&&KN_API.base)?'/wp-content/plugins/kainotes-core/frontend/':'';
  const mks=['jp','kr','cn','hk'];
  const sfx=['.T','.KS','','.HK'];
  _extraPromise=Promise.all(mks.map(m=>fetch(`${base}${m}-stocks.json?v=20261218`).then(r=>r.ok?r.json():{}).catch(()=>({})))).then(res=>{
    res.forEach((d,i)=>{for(const[k,v]of Object.entries(d)){if(mks[i]==='cn')CN_SET.add(k);const key=sfx[i]&&!/\./.test(k)?k+sfx[i]:k;if(v.nat&&!NAMES.native[key])NAMES.native[key]=v.nat;if(v.en&&!NAMES.en[key])NAMES.en[key]=v.en;if(v.zh&&!NAMES.zh[key])NAMES.zh[key]=v.zh;}});
  });
  return _extraPromise;
}
function openQuotes(tickers){
  const hadExtra=CN_SET.size>0;
  const extraP=loadExtraMarkets();
  if(!hadExtra){ extraP.then(()=>{ const sh=document.getElementById('quoteSheet'); if(sh&&!sh.hidden){ const curV=document.getElementById('qAddIn')?.value||''; openQuotes(tickers); const ni=document.getElementById('qAddIn'); if(ni&&curV){ni.value=curV;ni.dispatchEvent(new Event('input'));} } }); }
  const T=L(); const sub=document.getElementById('quoteSub');
  const list=(tickers||[]).filter(t=>!isNonStock(t));
  const euRe=/\.(ST|L|PA|DE|AS|SW|MI|MC|CO|HE|OL|BR|LS|VI)$/i;
  const isEU=t=>!US_SET.has(t)&&(EU_SET.has(t)||euRe.test(t));
  const isCN=t=>CN_SET.has(t)||/\.(SZ|SS|SH)$/i.test(t);
  const tw=list.filter(t=>isTW(t)&&!isCN(t)), jp=list.filter(t=>/\.T$/i.test(t)), kr=list.filter(t=>/\.(KS|KQ)$/i.test(t)), hk=list.filter(t=>/\.HK$/i.test(t)), cn=list.filter(isCN), eu=list.filter(isEU), us=list.filter(t=>!isTW(t)&&!isCN(t)&&!isEU(t)&&!/\.(T|KS|KQ|HK)$/i.test(t));
  const adm=S.admin;
  if(!SHOW_QUOTES){
    sub.textContent=''; sub.hidden=true;
    const row=t=>`<div class="qrow qrow-list" style="display:flex;align-items:center;gap:8px"><a style="flex:1;display:flex;align-items:center;justify-content:space-between;text-decoration:none;color:inherit" href="#stock-${slugTk(t)}" translate="no"><span class="qname"><b>${esc(t)}</b><small>${esc(TN2(t))}</small></span>${ICON.chev}</a>${adm?`<button type="button" class="cap cap-grey cap-ico" style="width:34px;height:34px;flex:none" data-qedit="${esc(t)}" aria-label="編輯" title="編輯"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button><button type="button" class="cap cap-danger cap-ico" style="width:34px;height:34px;flex:none" data-qdel="${esc(t)}" aria-label="刪除" title="刪除"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg></button>`:''}</div>`;
    const ql=document.getElementById('quoteList');
    const addBox=adm?`<div style="position:relative;margin-bottom:14px"><div style="display:flex;gap:8px"><input id="qAddIn" class="pf-in" style="flex:1;height:36px" placeholder="搜尋代號或名稱加入（如 BRK.B、輝達）" autocomplete="off"><button type="button" class="cap cap-accent" id="qAddBtn" style="min-height:36px;padding:0 14px" disabled>加入</button></div><div id="qAddSuggest" style="position:absolute;left:0;right:0;top:100%;z-index:10;background:var(--elev);border:1px solid var(--sep);border-radius:12px;padding:6px;margin-top:6px;max-height:220px;overflow:auto;box-shadow:0 8px 24px rgba(0,0,0,.25);display:grid;gap:2px" hidden></div></div>`:'';
    ql.innerHTML=addBox+([['臺灣',tw],['美國',us],['日本',jp],['韓國',kr],['中國大陸',cn],['香港',hk],['歐洲',eu]].filter(([,a])=>a.length).map(([l,a])=>`<p class="qgrp">${l}</p>${a.map(row).join('')}`).join(''));
    if(adm){
      const qIn=ql.querySelector('#qAddIn'), qBtn=ql.querySelector('#qAddBtn'), qSug=ql.querySelector('#qAddSuggest');
      const syncQBtn=()=>{
        if(qBtn)qBtn.disabled=!qIn.value.trim();
        if(!qSug)return;
        const rawQ=qIn.value.trim(), qm=rawQ.match(/^"(.+)"$/), exactOnly=!!qm, ql=(qm?qm[1]:rawQ).toLowerCase();
        if(!ql){qSug.hidden=true;qSug.innerHTML='';return;}
        const isSubseq=(s,q)=>{let i=0;for(const ch of s){if(ch===q[i]){i++;if(i===q.length)return true;}}return false;};
        const scoreField=(val,q)=>{const s=String(val||'').toLowerCase();if(!s)return 9;if(s===q)return 0;if(exactOnly)return 9;if(s.startsWith(q))return 1;if(isSubseq(s,q))return 2;if(s.includes(q))return 3;return 9;};
        const scored=[];
        for(const k of Object.keys(NAMES.native)){
          if(isNonStock(k)||list.includes(k)) continue;
          const sc=Math.min(scoreField(k,ql),scoreField(NAMES.native[k],ql),scoreField(NAMES.zh[k],ql),scoreField(NAMES.en[k],ql));
          if(sc<9) scored.push([k,sc]);
        }
        scored.sort((a,b)=>a[1]-b[1]);
        const hits=scored.slice(0,10).map(x=>x[0]);
        qSug.hidden=!hits.length;
        qSug.innerHTML=hits.map(k=>`<button type="button" class="dd-item" data-qs="${esc(k)}" style="width:100%;padding:8px 10px;text-align:left"><span class="qname"><b>${esc(k)}</b><small>${esc(TN2(k))}</small></span></button>`).join('');
      };
      qIn?.addEventListener('input',syncQBtn);
      qSug?.addEventListener('click',e=>{const b=e.target.closest('[data-qs]');if(!b)return;qIn.value=b.dataset.qs;qSug.hidden=true;doQAdd();});
      const doQAdd=()=>{
        const tk=qIn.value.trim().toUpperCase(); if(!tk||!curArtId)return;
        if(!(NAMES.native[tk]||NAMES.zh[tk]||NAMES.en[tk])){toast('找不到此代號，請先至名詞管理新增');return;}
        if(list.includes(tk)){toast(tk+' 已在相關標的中');return;}
        const raw=getRawMd(curArtId);
        const upd=raw.replace(/^(tickers:\s*\[)([^\]]*)(\])/m,(_,a,mid,c)=>{
          const items=mid.split(',').map(s=>s.trim()).filter(Boolean);
          items.push(tk);
          return a+items.join(', ')+c;
        });
        saveNoteRevision(curArtId,upd,'管理員補入相關標的','加入 '+tk);
        toast('已加入 '+tk);
        openQuotes([...list,tk]);
        viewArticle(curArtId);
      };
      qBtn?.addEventListener('click',doQAdd);
      qIn?.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();doQAdd();}});
      ql.querySelectorAll('[data-qedit]').forEach(b=>b.onclick=()=>{
        const tk=b.dataset.qedit;
        hideSheet();
        navTo(`/admin/terms?tab=stocks&q=${encodeURIComponent('"'+tk+'"')}`);
      });
      ql.querySelectorAll('[data-qdel]').forEach(b=>b.onclick=()=>{
        const tk=b.dataset.qdel; if(!curArtId)return;
        if(!confirm(`確定要從本篇文章的相關標的移除「${tk}」嗎？`)) return;
        const raw=getRawMd(curArtId);
        const upd=raw.replace(/^(tickers:\s*\[)([^\]]*)(\])/m,(_,a,mid,c)=>{
          const kept=mid.split(',').map(s=>s.trim()).filter(s=>s&&s.replace(/^["']|["']$/g,'')!==tk);
          return a+kept.join(', ')+c;
        });
        saveNoteRevision(curArtId,upd,'管理員移除誤抓個股','移除 '+tk);
        toast('已從本篇移除 '+tk);
        openQuotes(list.filter(x=>x!==tk));
        viewArticle(curArtId);
      });
    }
    showSheet('quoteSheet');
    return;
  }
  sub.hidden=false;
  const fmt=(x,tw)=>x.toLocaleString('en-US',{minimumFractionDigits:tw&&x>=100?0:2,maximumFractionDigits:2});
  const sign=x=>x>0?'+':x<0?'−':'';
  const row=t=>{ const q=QUOTES.d[t]; if(!q) return ''; const tw=isTW(t); const up=q.ch>0, flat=q.ch===0;
    const cls=flat?'':(up===tw?'q-red':'q-green'); const pct=Math.abs(q.ch/(q.c-q.ch)*100).toFixed(2);
    return `<a class="qrow" href="#stock-${slugTk(t)}" translate="no"><span class="qname"><b>${esc(t)}</b><small>${esc(TN2(t))}</small></span><span class="${cls}">${sparkSVG(t,q)}</span><span class="qpx"><b>${fmt(q.c,tw)}</b><small class="${cls}">${sign(q.ch)}${fmt(Math.abs(q.ch),tw)} (${sign(q.ch)}${pct}%)</small></span></a>`; };
  sub.textContent=T.quoteAsOf(fmtDate(QUOTES.asof,false));
  document.getElementById('quoteList').innerHTML=(tw.length?`<p class="qgrp">${T.tw}</p>${tw.map(row).join('')}`:'')+(us.length?`<p class="qgrp">${T.us}</p>${us.map(row).join('')}`:'');
  showSheet('quoteSheet');
}
let toastT;
function bindHScroll(row,nav,stepFn,ctrl){
  const max=()=>row.scrollWidth-row.clientWidth;
  const upd=()=>{const m=max();(ctrl||nav).hidden=m<4;const [p,n]=nav.querySelectorAll('button');p.disabled=row.scrollLeft<4;n.disabled=row.scrollLeft>m-4};
  nav.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b)row.scrollBy({left:+b.dataset.d*stepFn(),behavior:'smooth'})});
  row.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});
  new ResizeObserver(upd).observe(row); requestAnimationFrame(upd);
}
function bindRecRow(row,nav){
  const step=()=>{const c=row.querySelector('.rec');return c?c.getBoundingClientRect().width+12:240};
  const max=()=>row.scrollWidth-row.clientWidth;
  bindHScroll(row,nav,step);
  let lock=0;
  row.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey)return;const d=Math.sign(e.deltaY);if(!d)return;const m=max();if((d<0&&row.scrollLeft<4)||(d>0&&row.scrollLeft>m-4))return;e.preventDefault();const now=Date.now();if(now-lock<280)return;lock=now;row.scrollBy({left:d*step(),behavior:'smooth'})},{passive:false});
}

/* ---------- share sheet ---------- */
async function copyText(t){
  try{await navigator.clipboard.writeText(t);return true}catch(_){}
  try{const a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();const ok=document.execCommand('copy');a.remove();return ok}catch(_){return false}
}
let qrLib=null;
function loadQr(){return qrLib||(qrLib=new Promise((ok,no)=>{if(window.qrcode)return ok();const sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';sc.onload=ok;sc.onerror=()=>{qrLib=null;no()};document.head.appendChild(sc)}))}
async function showQr(url){
  const box=document.getElementById('shQr');
  try{await loadQr()}catch(_){const ok=await copyText(url);toast(ok?'已複製連結，可貼到微信':'無法載入 QR Code');return}
  const q=qrcode(0,'M');q.addData(url);q.make();
  document.getElementById('shQrCode').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true});
  box.hidden=false; box.scrollIntoView({block:'nearest',behavior:'smooth'});
}
/* IG story card: 1080×1920 PNG shared as a file (web can't open the Stories composer directly) */
function wrapLines(ctx,text,maxW,maxLines){
  const out=[];let line='';
  const NOHEAD='，。、？！：；）」』…,.?!:;)%';
  for(const ch of String(text)){ if(ctx.measureText(line+ch).width>maxW&&line&&!NOHEAD.includes(ch)){out.push(line);line=ch.trim()?ch:'';if(out.length===maxLines)break}else line+=ch }
  if(out.length<maxLines&&line) out.push(line);
  if(out.length===maxLines&&out.join('').length<String(text).length){let l=out[maxLines-1];while(l&&ctx.measureText(l+'…').width>maxW)l=l.slice(0,-1);out[maxLines-1]=l+'…'}
  return out;
}
async function storyCard(title,meta){
  const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const F='-apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#eee0fa');g.addColorStop(1,'#f6effd');x.fillStyle=g;x.fillRect(0,0,W,H);
  const cx=72,cw=W-144,cy=360;
  x.fillStyle='#ffffff';x.beginPath();x.roundRect(cx,cy,cw,1080,48);x.fill();
  const pad=72,tx=cx+pad,tw=cw-pad*2;let y=cy+pad;
  x.font=`600 34px ${F}`;const kw=x.measureText(meta.kind||'').width+48;
  x.fillStyle='#eee0fa';x.beginPath();x.roundRect(tx,y,kw,64,32);x.fill();x.fillStyle='#5b3d8a';x.textBaseline='middle';x.fillText(meta.kind||'',tx+24,y+33);
  y+=64+48;x.textBaseline='top';x.fillStyle='#1d1d1f';x.font=`700 76px ${F}`;
  for(const l of wrapLines(x,title,tw,4)){x.fillText(l,tx,y);y+=100}
  y+=24;x.font=`600 38px ${F}`;x.fillStyle='#1d1d1f';if(meta.series){x.fillText(meta.series,tx,y);y+=56}
  x.font=`400 34px ${F}`;x.fillStyle='#6e6e73';x.fillText(meta.date||'',tx,y);y+=80;
  if(meta.excerpt){x.font=`400 38px ${F}`;x.fillStyle='#3a3a3c';for(const l of wrapLines(x,meta.excerpt,tw,cy+1080-pad-y>=0?Math.max(1,Math.floor((cy+1080-pad-y)/60)):1)){x.fillText(l,tx,y);y+=60}}
  try{const im=new Image();im.src=LOGO;await im.decode();x.save();x.beginPath();x.arc(cx+44,180,44,0,Math.PI*2);x.clip();x.drawImage(im,cx,136,88,88);x.restore()}catch(_){}
  x.textBaseline='middle';x.font=`700 44px ${F}`;x.fillStyle='#1d1d1f';x.fillText('KaiNotes',cx+112,182);
  x.textAlign='center';x.font=`400 32px ${F}`;x.fillStyle='#6e6e73';x.fillText('內容僅供參考，非投資建議。',W/2,cy+1080+80);
  return new Promise(r=>c.toBlob(b=>r(b),'image/png'));
}
/* region from browser timezone + language only (no IP lookup, no extra cost) */
function shareRegion(){
  let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(_){}
  const langs=(navigator.languages||[navigator.language||'']).join(',').toLowerCase();
  if(/Asia\/(Taipei)/.test(tz)||/zh-tw/.test(langs)&&!/Asia\/(Hong_Kong|Macau|Shanghai|Chongqing|Urumqi)/.test(tz)) return 'tw';
  if(/Asia\/(Hong_Kong|Macau)/.test(tz)||/zh-(hk|mo)/.test(langs)) return 'hk';
  if(/Asia\/(Shanghai|Chongqing|Harbin|Urumqi)/.test(tz)||/zh-cn|zh-hans/.test(langs)) return 'cn';
  if(/Asia\/Tokyo/.test(tz)||/^ja/.test(langs)) return 'jp';
  if(/Asia\/Bangkok/.test(tz)||/^th/.test(langs)) return 'th';
  return 'global';
}
const SHARE_ORDER={
  tw:['line','facebook','messenger','instagram','threads','telegram','x','whatsapp','mail','wechat','weibo','qq'],
  hk:['whatsapp','facebook','instagram','wechat','messenger','telegram','threads','x','mail','line','weibo','qq'],
  cn:['wechat','weibo','qq','mail','telegram','whatsapp','x','facebook','instagram','threads','messenger','line'],
  jp:['line','x','instagram','facebook','threads','messenger','whatsapp','telegram','mail','wechat','weibo','qq'],
  th:['line','facebook','messenger','instagram','x','threads','whatsapp','telegram','mail','wechat','weibo','qq'],
  global:['whatsapp','facebook','messenger','x','instagram','threads','telegram','line','mail','wechat','weibo','qq'],
};
function openShare(title,url,meta={}){
  const u=encodeURIComponent(url), t=encodeURIComponent(title), tu=encodeURIComponent(title+'\n'+url);
  const touch=matchMedia('(pointer:coarse)').matches;
  const all={
    line:{n:'LINE',href:`https://social-plugins.line.me/lineit/share?url=${u}`},
    facebook:{n:'Facebook',href:`https://www.facebook.com/sharer/sharer.php?u=${u}`},
    messenger:{n:'Messenger',...(touch?{href:`fb-messenger://share/?link=${u}`}:{act:'msg'})},
    instagram:{n:'Instagram',act:'ig'},
    threads:{n:'Threads',href:`https://www.threads.net/intent/post?text=${tu}`},
    whatsapp:{n:'WhatsApp',href:`https://wa.me/?text=${tu}`},
    telegram:{n:'Telegram',href:`https://t.me/share/url?url=${u}&text=${t}`},
    x:{n:'X',href:`https://x.com/intent/post?text=${t}&url=${u}`},
    wechat:{n:'微信',act:'wechat'},
    weibo:{n:'微博',href:`https://service.weibo.com/share/share.php?url=${u}&title=${t}`},
    qq:{n:'QQ',href:`https://connect.qq.com/widget/shareqq/index.html?url=${u}&title=${t}`},
    mail:{n:'Email',href:`mailto:?subject=${t}&body=${tu}`},
  };
  const last=store.get('share-last','');
  const order=[...new Set([...(all[last]?[last]:[]),...SHARE_ORDER[shareRegion()],...Object.keys(all)])];
  const items=order.map(k=>({k,...all[k]}));
  if(navigator.share) items.push({k:'more',n:'更多',act:'more'});
  const cell=i=>i.href
    ?`<li><a class="sh-item" data-k="${i.k}" href="${esc(i.href)}" target="_blank" rel="noopener noreferrer"><span class="sh-ic">${ICON[i.k]}</span>${i.n}</a></li>`
    :`<li><button class="sh-item" data-k="${i.k}" data-act="${i.act}"><span class="sh-ic">${ICON[i.k]}</span>${i.n}</button></li>`;
  const body=document.getElementById('shareBody');
  body.innerHTML=`<div class="sh-link"><span class="sh-url" translate="no">${esc(url)}</span><button class="sh-copy" id="shCopy">${ICON.link}<span>複製連結</span></button></div><div class="sh-head"><h4 class="sh-grp">分享到</h4><div class="sh-nav" hidden><button class="fn-arrow" data-d="-1" aria-label="往前" disabled>${ICON.chev}</button><button class="fn-arrow" data-d="1" aria-label="往後">${ICON.chev}</button></div></div><ul class="sh-grid" id="shGrid">${items.map(cell).join('')}</ul><div class="sh-qr" id="shQr" hidden><div class="sh-qr-code" id="shQrCode"></div><p>用微信掃描 QR Code<small>開啟頁面後，點右上角「…」分享給朋友或朋友圈</small></p></div>`;
  body.querySelectorAll('.sh-grid').forEach(g=>g.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)<=Math.abs(e.deltaX)||g.scrollWidth<=g.clientWidth)return;const max=g.scrollWidth-g.clientWidth;if((e.deltaY<0&&g.scrollLeft<=0)||(e.deltaY>0&&g.scrollLeft>=max-1))return;e.preventDefault();g.scrollLeft+=e.deltaY},{passive:false}));
  const grid=body.querySelector('#shGrid'), nav=body.querySelector('.sh-nav');
  body.querySelectorAll('.sh-item').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.k!=='more')store.set('share-last',b.dataset.k)}));
  const syncNav=()=>{const max=grid.scrollWidth-grid.clientWidth;nav.hidden=!matchMedia('(hover:hover)').matches||max<=1;nav.children[0].disabled=grid.scrollLeft<=1;nav.children[1].disabled=grid.scrollLeft>=max-1};
  nav.querySelectorAll('button').forEach(b=>b.onclick=()=>grid.scrollBy({left:+b.dataset.d*grid.clientWidth*.8,behavior:'smooth'}));
  grid.addEventListener('scroll',syncNav,{passive:true});
  const cp=body.querySelector('#shCopy');
  cp.onclick=async()=>{const ok=await copyText(url);if(ok){cp.innerHTML=`${ICON.check}<span>已複製</span>`;setTimeout(()=>{cp.innerHTML=`${ICON.link}<span>複製連結</span>`},2000)}else toast('無法自動複製，請長按網址手動複製')};
  const sys=()=>navigator.share({title,url}).catch(()=>{});
  body.querySelectorAll('[data-act]').forEach(b=>b.onclick=async()=>{
    const a=b.dataset.act;
    if(a==='more') return sys();
    if(a==='ig'&&navigator.share&&touch){
      const copied=await copyText(url);
      try{
        const ex=twoSentences((document.querySelector('#body p')||{}).textContent||'');
        const blob=await storyCard(title,{...meta,excerpt:ex});
        const file=new File([blob],'kainotes-story.png',{type:'image/png'});
        if(navigator.canShare&&navigator.canShare({files:[file]})){
          toast(copied?'已複製連結，在限時動態加上「連結」貼紙即可貼上':'在限時動態加上「連結」貼紙並貼上網址');
          return navigator.share({files:[file]}).catch(()=>{});
        }
      }catch(_){}
      return sys();
    }
    if(a==='wechat'&&!touch) return showQr(url);
    const ok=await copyText(url);
    const app_={ig:'Instagram 限時動態或私訊',msg:'Messenger',wechat:'微信'}[a];
    toast(ok?`已複製連結，可貼到 ${app_}`:'無法自動複製，請手動複製網址');
  });
  body.querySelectorAll('a.sh-item').forEach(a=>a.addEventListener('click',()=>setTimeout(hideSheet,150)));
  showSheet('shareSheet');
  grid.scrollLeft=0; requestAnimationFrame(syncNav);
}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200)}
document.getElementById('subBtn').addEventListener('click',e=>{if(api.link('subscribe')){e.currentTarget.href=api.link('subscribe');return}e.preventDefault();toast(L().tSub)});

/* ---------- helpers ---------- */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slugTk=t=>t.replace('.','-');
const unslugTk=s=>Object.keys(NAMES.zh).find(k=>slugTk(k)===s)||s;
const ICON={
  bull:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="2 11 6 7 9 10 14 4"/><polyline points="10 4 14 4 14 8"/></svg>',
  bear:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="2 5 6 9 9 6 14 12"/><polyline points="10 12 14 12 14 8"/></svg>',
  neutral:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="2 10 6 6 10 10 14 6"/></svg>',
  split:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="1.5" y1="8" x2="6.5" y2="8"/><polyline points="4.5 5.5 6.5 8 4.5 10.5"/><line x1="14.5" y1="8" x2="9.5" y2="8"/><polyline points="11.5 5.5 9.5 8 11.5 10.5"/></svg>',
  advice:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 12h4M6.5 14h3M8 2a4 4 0 0 0-2.5 7.1c.4.3.5.7.5 1.1v.3h4v-.3c0-.4.1-.8.5-1.1A4 4 0 0 0 8 2Z"/></svg>',
  wrap:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="10" height="8" rx="2"/><path d="M8 2v3M6 9h.01M10 9h.01M6 11.5h4"/></svg>',
 lock:'<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M5 7V5a3 3 0 0 1 6 0v2h.5A1.5 1.5 0 0 1 13 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 13.5v-5A1.5 1.5 0 0 1 4.5 7H5Zm1.4 0h3.2V5a1.6 1.6 0 0 0-3.2 0v2Z"/></svg>',
 chev:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg>',
 play:'<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.8v10.4a.8.8 0 0 0 1.2.7l8.6-5.2a.8.8 0 0 0 0-1.4L5.2 2.1a.8.8 0 0 0-1.2.7Z"/></svg>',
 share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5v11M8 7.5l4-4 4 4M8.5 10.5H7a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-1.5"/></svg>',
 link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.1 1.1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.1-1.1"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
 facebook:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="currentColor" stroke="none" d="M13.4 21v-7.6H16l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.8v3h2.6V21z"/></svg>',
 threads:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.4"/><path d="M15.4 12v1.6a2.4 2.4 0 0 0 4.8 0V12a8.2 8.2 0 1 0-3.2 6.5"/></svg>',
 instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4.8"/><circle cx="12" cy="12" r="3.7"/><circle cx="16.9" cy="7.1" r=".9" fill="currentColor" stroke="none"/></svg>',
 telegram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 4.5 3.5 11.2l5.6 2.1M20.5 4.5l-3 15-6.1-4.6M20.5 4.5 9.1 13.3v5l2.3-3.4"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 4h4.2l10.8 16h-4.2z"/><path d="M19.2 4l-6 6.9M10.8 13.1 4.8 20"/></svg>',
 whatsapp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.2-3.9A8.2 8.2 0 1 1 8.1 19z"/><path d="M9.4 8.3c.4-.3.8-.3 1 .1l.7 1.4c.1.3 0 .5-.2.7l-.5.5c.6 1.2 1.5 2.1 2.6 2.7l.5-.5c.2-.2.5-.3.7-.2l1.4.7c.4.2.4.7.1 1-.9.9-2.2 1-3.8-.2a9 9 0 0 1-2.4-2.4c-1.2-1.6-1.1-2.9-.1-3.8z" fill="currentColor" stroke="none"/></svg>',
 messenger:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.6c-4.7 0-8.4 3.4-8.4 7.9 0 2.4 1 4.5 2.8 6v3l2.9-1.6c.9.3 1.8.4 2.7.4 4.7 0 8.4-3.4 8.4-7.9S16.7 3.6 12 3.6z"/><path d="m7.6 13.6 3.2-3.4 2.5 2.3 3.1-3.3"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2.2"/><path d="m4.5 7.5 7.5 5.5 7.5-5.5"/></svg>',
 line:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4C7.3 4 3.5 7 3.5 10.8c0 3.4 3 6.2 7.1 6.7.6.1.5.6.4 1.3l-.2 1c-.1.4.2.7.6.5 2.5-1.3 7.1-4.3 8.6-6.6.8-1 1.5-2 1.5-2.9C21.5 7 16.7 4 12 4z"/><text x="12" y="12.9" font-size="5.2" fill="currentColor" stroke="none" text-anchor="middle" font-weight="800" font-family="-apple-system,BlinkMacSystemFont,Helvetica,Arial,sans-serif">LINE</text></svg>',
 wechat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.6 4.6c-3.6 0-6.5 2.4-6.5 5.4 0 1.7.9 3.2 2.4 4.2l-.6 2 2.3-1.2c.6.2 1.3.3 2 .3"/><path d="M15.2 9.6c3.2 0 5.8 2.1 5.8 4.7 0 1.4-.8 2.7-2 3.6l.5 1.8-2.1-1.1c-.7.2-1.4.3-2.2.3-3.2 0-5.8-2.1-5.8-4.7s2.6-4.6 5.8-4.6z"/><circle cx="7.4" cy="8.6" r=".9" fill="currentColor" stroke="none"/><circle cx="11.6" cy="8.6" r=".9" fill="currentColor" stroke="none"/><circle cx="13.4" cy="13.4" r=".8" fill="currentColor" stroke="none"/><circle cx="17" cy="13.4" r=".8" fill="currentColor" stroke="none"/></svg>',
 weibo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.2 9.4c-3.9.7-6.8 3.4-6.4 6 .4 2.7 4 4.3 8 3.6 4-.6 6.9-3.3 6.5-5.9-.3-1.8-1.9-2.6-3.3-2.6"/><ellipse cx="10.8" cy="15.1" rx="2.7" ry="2.1"/><path d="M15.6 4.4a4.6 4.6 0 0 1 4.4 5.7M15.3 7.1a1.9 1.9 0 0 1 2 2.4"/></svg>',
 qq:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><text x="12" y="16.2" font-size="11" fill="currentColor" stroke="none" text-anchor="middle" font-weight="700" font-family="-apple-system,BlinkMacSystemFont,PingFang TC,Noto Sans TC,sans-serif">QQ</text></svg>',
 more:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.4" fill="currentColor" stroke="none"/></svg>'
};
const dateMs=v=>{if(!v)return 0;const t=v instanceof Date?v.getTime():Date.parse(v);return Number.isFinite(t)?t:0;};
const cmpDate=(a,b)=>String(b?.published_at instanceof Date?b.published_at.toISOString():b?.published_at||'').localeCompare(String(a?.published_at instanceof Date?a.published_at.toISOString():a?.published_at||''));
function fmtDate(iso,withTime=true){
  if(iso instanceof Date){ if(iso.getUTCHours()===0&&iso.getUTCMinutes()===0&&iso.getUTCSeconds()===0) withTime=false; iso=iso.toISOString(); }
  if(iso&&(!/T/.test(iso)||/T00:00:00(?:\.000)?(?:Z|\+00:00)?$/.test(iso))){ withTime=false; iso=iso.slice(0,10)+'T12:00:00'; }
  const d=new Date(iso);
  const curY=new Date().toLocaleDateString('en-CA').slice(0,4);
  const y=d.toLocaleDateString('en-CA').slice(0,4);
  const t=d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false});
  if(S.lang==='en'){ const s=d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}); return s+(y!==curY?`, ${y}`:'')+(withTime?`, ${t}`:''); }
  const p=new Intl.DateTimeFormat('zh-TW',{month:'numeric',day:'numeric',weekday:'short'}).formatToParts(d);
  const g=k=>p.find(x=>x.type===k).value; return `${y!==curY?`${y}年`:''}${g('month')}月${g('day')}日 ${g('weekday')}`+(withTime?` ${t}`:'');
}
function dayKey(iso){if(!iso)return '';if(iso instanceof Date){if(iso.getUTCHours()===0&&iso.getUTCMinutes()===0&&iso.getUTCSeconds()===0)return iso.toISOString().slice(0,10);return isNaN(iso.getTime())?'':iso.toLocaleDateString('en-CA');}if(typeof iso==='string'&&(!/T/.test(iso)||/T00:00:00(?:\.000)?(?:Z|\+00:00)?$/.test(iso)))return iso.slice(0,10);const d=new Date(iso);return isNaN(d.getTime())?'':d.toLocaleDateString('en-CA');}
const loc=it=>S.lang==='en'&&it.en?{...it,...it.en}:it;

/* ---------- markdown → article model ---------- */
function parseDocRaw(raw){
  raw=raw.replace(/^\s+/,'');
  const m=raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const fm=jsyaml.load(m[1]); const body=m[2];
  fm.tickers=(fm.tickers||[]).map(String);
  const charts=[];
  const renderer=new marked.Renderer();
  const baseCode=renderer.code.bind(renderer);
  renderer.code=(code,lang)=>{ if((lang||'').trim()==='chart'){charts.push(jsyaml.load(code));return `<div data-chart="${charts.length-1}"></div>`} return baseCode(code,lang) };
  const normBody = body.replace(/^( +)((?:\d+\.|[-*]) )/gm, (_,sp,b)=>'    '.repeat(sp.length<=4?1:Math.min(3,Math.ceil(sp.length/4)))+b);
  const html=marked.parse(normBody,{renderer,gfm:true});
  const cjk=(body.match(/[一-鿿]/g)||[]).length; const words=(body.match(/[A-Za-z]+/g)||[]).length;
  const minutes=S.lang==='en'?Math.max(1,Math.round(words/220)):Math.max(1,Math.round(cjk/450));
  return {fm,html,charts,minutes};
}
function parseDoc(id){
  const el=(S.lang==='en'&&document.getElementById('md-'+id+'-en'))||document.getElementById('md-'+id);
  return parseDocRaw(MD_CACHE[id]??el.textContent);
}
function tickerize(root,known){
  const codes=new Set(known||[]);
  const re=/[  ]?[(（]\$?([A-Z]{1,5}(?:\.[A-Z]{1,2})?|\d{4,6}(?:\.[A-Z]{1,3})?)[)）]|\$([A-Z]{1,5}(?:\.[A-Z]{1,2})?)\b|([(（][^()（）]{1,40}?,\s*\$?)([A-Z]{1,5}(?:\.[A-Z]{1,2})?|\d{4,6}(?:\.[A-Z]{1,3})?)([)）])/g;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(n=>{
    const s=n.nodeValue; if(!re.test(s)) return; re.lastIndex=0;
    const frag=document.createDocumentFragment(); let last=0,mm;
    while((mm=re.exec(s))){
      const raw=mm[1]||mm[2]||mm[4];
      const base=raw.replace(/\.[A-Z]{1,3}$/i,'');
      const target=codes.has(raw)?raw:(codes.has(base)?base:'');
      if(!target) continue;
      frag.append(s.slice(last,mm.index));
      if(mm[3]) frag.append(mm[3]);
      const a=document.createElement('a');a.className='tk';a.href='/stock/'+slugTk(target);a.setAttribute('translate','no');a.textContent=raw;
      frag.append(a);
      if(mm[5]) frag.append(mm[5]);
      last=mm.index+mm[0].length; }
    if(last===0) return; frag.append(s.slice(last)); n.replaceWith(frag);
  });
}
function leadSplit(li){
  const st=li.querySelector(':scope > strong, :scope > p > strong'); if(!st) return;
  const parent=st.parentNode; const rest=document.createElement('span'); rest.className='lead-rest';
  let n=st.nextSibling; while(n){const nx=n.nextSibling; rest.append(n); n=nx;}
  parent.append(rest);
  if(li.closest('.summary')&&rest.firstChild&&rest.firstChild.nodeType===3) rest.firstChild.nodeValue=rest.firstChild.nodeValue.replace(/^\s*[：:]\s*/,'');
}
function buildSections(doc){
  const tpl=document.createElement('div'); tpl.innerHTML=doc.html;
  const sections=[]; let cur=null;
  [...tpl.childNodes].forEach(node=>{
    if(node.nodeType===1&&node.tagName==='H2'){
      let t=node.textContent; let id=''; const mm=t.match(/\s*\{#([\w-]+)\}\s*$/); if(mm){id=mm[1];t=t.replace(mm[0],'')}
      cur={id:id||'s'+sections.length,title:t.trim(),nodes:[]}; sections.push(cur);
    } else if(cur) cur.nodes.push(node);
  });
  sections.forEach(s=>{
    if(!s.id||s.id.startsWith('sec-')){if(/^(?:笑話|段子|笑話分享)$/.test(s.title))s.id='joke';}
    s.kind = KIND_BY_ID[s.id]||'topic';
    s.counts={bull:0,bear:0,neutral:0,split:0}; s.charts=0;
    s.el=renderSection(s,doc);
  });
  return sections;
}
function chartFigure(spec,idx){
  return `<figure class="chart" data-ci="${idx}"><figcaption><div class="ct">${esc(spec.title||'')}</div></figcaption><div class="cv" role="img" aria-label="${esc(spec.title||'')}"></div><figcaption><div class="cs">${L().source}${esc(spec.source||'')}</div></figcaption></figure>`;
}
const RELATED_RE=/相關(?:個股|標的)：|Related tickers:\s*/;
function renderSection(s,doc){
  const sec=document.createElement('section'); sec.id=s.id; sec.dataset.kind=s.kind;
  const box=document.createElement('div'); s.nodes.forEach(n=>box.append(n.cloneNode(true)));
  box.querySelectorAll('[data-chart]').forEach(ph=>{const i=+ph.dataset.chart;s.charts++;const w=document.createElement('div');w.className='chart-wrap';w.innerHTML=chartFigure(doc.charts[i],i);ph.replaceWith(w)});
  const h2=`<h2><span>${esc(s.title)}</span>${s.id?`<button class="sec-link" type="button" data-sec-link="${esc(s.id)}" aria-label="複製段落連結" title="複製段落連結">${ICON.link}</button>`:''}</h2>`;
  if(s.kind==='summary'){
    sec.innerHTML=h2; const c=document.createElement('div'); c.className='summary'; c.append(...box.childNodes); sec.append(c);
  } else if(s.kind==='keydata'){
    sec.innerHTML=h2;
    const tbl=box.querySelector('table'); const list=document.createElement('div'); list.className='kd';
    tbl.querySelectorAll('tbody tr').forEach(tr=>{
      const [a,b]=tr.children; const row=document.createElement('div'); row.className='kd-row';
      const name=a.textContent.replace(/\*\*/g,'').trim(); const valHtml=b.innerHTML.replace(/\*\*/g,'');
      let mv=''; const v=b.textContent;
      const tw=/臺股|台股|加權|TAIEX/.test(name); const us=/美股|道瓊|那斯達克|標普|費城|Dow|Nasdaq|S&P/.test(name);
      const up=/^(上漲|Up)/.test(v), dn=/^(下跌|Down)/.test(v);
      if((tw||us)&&/^(持平|平盤|Flat|Unchanged)/i.test(v)) mv=`<span class="mv fl" title="${L().flat}" aria-hidden="true">=</span><span class="sr">${L().flat}</span>`;
      else if((tw||us)&&(up||dn)){ const cls=up?'up':'dn'; mv=`<span class="mv ${cls}" title="${up?L().up:L().down}" aria-hidden="true">${up?'▲':'▼'}</span><span class="sr">${up?L().up:L().down}</span>`; }
      else if(!tw&&!us){ const dDn=/^(回到.*以下|跌破|下滑|下降|一度降至|降至)|由.*下滑|^(Back below|Down from|Briefly fell|Fell)/i.test(v), dUp=/^(回升|上升|升至|升破|站上|突破)|^(Back above|Rose|Climbed|Up from)/i.test(v);
        const dFl=/^(持平|平盤|大致持平|維持)|^(Flat|Unchanged|Steady)/i.test(v);
        if(dFl) mv=`<span class="mv fl" title="${L().flat}" aria-hidden="true">=</span><span class="sr">${L().flat}</span>`; else if(dDn||dUp) mv=`<span class="mv ${dUp?'up':'dn'}" title="${dUp?L().rise:L().fall}" aria-hidden="true">${dUp?'▲':'▼'}</span><span class="sr">${dUp?L().rise:L().fall}</span>`; }
      row.innerHTML=`<div class="kd-name">${esc(name)}</div><div class="kd-val">${valHtml.split(/<br\s*\/?>/i).map((x,i)=>`<span class="line">${i===0?mv:''}${x}</span>`).join('')}</div>`;
      list.append(row);
    });
    tbl.replaceWith(list); sec.append(...box.childNodes);
  } else if(s.kind==='topic'){
    const vRe=/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]*(?:<[^>]+>)*\s*(利多|利利多|利空|利利空|中立|分歧|建議|小結|Bullish|Bearish|Neutral|Divergence|Advice|Takeaway)\s*(?:<[^>]+>)*\s*[：:]\s*/u;
    box.querySelectorAll('ul > li').forEach(li=>{
      const m=li.textContent.match(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]*(利多|利利多|利空|利利空|中立|分歧|建議|小結|Bullish|Bearish|Neutral|Divergence|Advice|Takeaway)\s*[：:]\s*/u);
      if(m){const parentUl=li.parentNode;const h=document.createElement('h3');h.textContent=m[1];const ul=document.createElement('ul');const nli=document.createElement('li');nli.innerHTML=li.innerHTML.replace(vRe,'');ul.append(nli);parentUl.parentNode.insertBefore(h,parentUl);parentUl.parentNode.insertBefore(ul,parentUl);li.remove();if(!parentUl.children.length)parentUl.remove();}
    });
    if([...box.querySelectorAll('h3,h4')].some(h=>VIEW[h.textContent.replace(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]+/u,'').trim()])){
    sec.innerHTML=h2; let card=null; const charts=[];
    [...box.childNodes].forEach(n=>{
      if(n.nodeType!==1){ if(n.textContent.trim()) (card||sec).append(n); return; }
      const vKey=(n.tagName==='H3'||n.tagName==='H4')?n.textContent.replace(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]+/u,'').trim():'';
      if(vKey&&VIEW[vKey]){
        const k=VIEW[vKey]; card=document.createElement('div'); card.className='card view-'+k;
        const lbl=(VIEW_LBL[S.lang]||VIEW_LBL.zh)[k]||vKey;
        card.innerHTML=`<span class="lbl lbl-${k}">${ICON[k]||''}${esc(lbl)}</span>`; sec.append(card); card.dataset.k=k; if(!sec.querySelector('#'+s.id+'-'+k)) card.id=s.id+'-'+k; return;
      }
      if(n.tagName==='H3'){ card=null; sec.append(n); return; }
      if(n.tagName==='P'&&!card&&RELATED_RE.test(n.textContent)){
        const [intro,rel]=n.innerHTML.split(RELATED_RE); n.innerHTML=intro; n.classList.add('intro'); sec.append(n);
        const codes=[...rel.matchAll(/[(（]([A-Z]{1,5}(?:\.[A-Z])?|\d{4})[)）]/g)].map(x=>x[1]);
        const r=document.createElement('div'); r.className='related';
        r.setAttribute('aria-label',L().related);r.setAttribute('role','group');
        r.innerHTML=`<div class="chips">${codes.map(c=>`<a class="chip" translate="no" href="#stock-${slugTk(c)}">${esc(TN(c))} <small>${esc(c)}</small></a>`).join('')}</div><button class="rel-all" hidden aria-label="${L().quotesAria}">${L().nTk(codes.length)}${ICON.chev}</button>`;
        const chips=r.querySelector('.chips'), allBtn=r.querySelector('.rel-all');
        const upd=()=>{const over=chips.scrollWidth-chips.clientWidth>=4;allBtn.hidden=!over;r.classList.toggle('over',over)};
        new ResizeObserver(upd).observe(chips); requestAnimationFrame(upd);
        allBtn.addEventListener('click',()=>openQuotes(codes));
        sec.append(r); return;
      }
      if(n.tagName==='P'&&!card){ n.classList.add('intro'); sec.append(n); return; }
      if(n.classList&&n.classList.contains('chart-wrap')){ charts.push(n); card=null; return; }
      if(card){ card.append(n); if(n.tagName==='UL'||n.tagName==='OL'){ s.counts[card.dataset.k]=(s.counts[card.dataset.k]||0)+n.children.length; } }
      else sec.append(n);
    });
    if(charts.length){ const firstCard=sec.querySelector('.card'); charts.forEach(ch=>firstCard?sec.insertBefore(ch,firstCard):sec.append(ch)); }
    } else { sec.innerHTML=h2; const c=document.createElement('div'); c.className='card'; c.append(...box.childNodes); sec.append(c); }
  } else if(s.kind==='sources'||/^(資料來源|追蹤名單|追蹤清單)$/.test(s.title)){
    sec.innerHTML=h2; const c=document.createElement('div'); c.className='card'; c.append(...box.childNodes); sec.append(c);
  } else if(s.kind==='strategy'){
    sec.innerHTML=h2; sec.append(...box.childNodes);
    s.counts.items=sec.querySelectorAll('li').length;
  } else if(s.id==='joke'){
    sec.innerHTML=h2;
    let card=null;
    const ensureCard=()=>{ if(!card){ card=document.createElement('div'); card.className='joke-card'; sec.append(card); } return card; };
    const addItem=(li,isExt)=>{
      const p=document.createElement('div'); p.className=isExt?'joke-ext':'joke-main';
      p.innerHTML=li.innerHTML.replace(/^\s*(?:<strong>\s*)?(?:本文|傳達概念|延伸|寓意|Text|Joke|Takeaway|Concept)\s*(?:<\/strong>)?\s*[：:]\s*/i,'');
      ensureCard().append(p);
    };
    [...box.childNodes].forEach(n=>{
      if(n.nodeType!==1){ if(n.textContent.trim()) ensureCard().append(n); return; }
      if(n.tagName==='H3'){ card=document.createElement('div'); card.className='joke-card'; sec.append(card); return; }
      if(n.tagName==='UL'||n.tagName==='OL'){
        let pendingExt=null;
        [...n.children].forEach(li=>{
          const t=li.textContent.trim();
          const isExt=/^(傳達概念|延伸|寓意|Takeaway|Concept)\s*[：:]/i.test(t);
          const sub=li.querySelector(':scope > ul, :scope > ol');
          if(sub) sub.remove();
          if(/^(?:本文|傳達概念|延伸|寓意|Text|Joke|Takeaway|Concept)\s*[：:]\s*$/i.test(t)&&!sub){
            pendingExt=isExt;
            return;
          }
          const ext=pendingExt!==null?pendingExt:isExt;
          pendingExt=null;
          if(!ext&&card&&card.querySelector('.joke-main')) card=null;
          addItem(li,ext);
          if(sub) [...sub.children].forEach(sli=>addItem(sli,true));
        });
      } else ensureCard().append(n);
    });
  } else if(s.kind==='appendix'){
    sec.innerHTML=h2; sec.append(...box.childNodes);
  } else if(s.kind==='questions'){
    sec.className='questions'; sec.innerHTML=h2;
    const items=[...box.querySelectorAll('ol > li')]; s.counts.items=items.length;
    const ol=document.createElement('ol');
    items.forEach((li,i)=>{
      const a=li.querySelector('a[href^="#"]'); const target=a?a.getAttribute('href').slice(1):''; if(a) a.remove();
      const d=document.createElement('li');
      if(target){
        d.innerHTML=`<details class="q"><summary><span class="n">${i+1}</span><span class="qt"></span>${ICON.chev}</summary><div class="ans"></div></details>`;
        const sec2=doc._titles[target]; d.querySelector('.ans').innerHTML=`${L().answerIn} <a href="#${esc(target)}" data-jump="${esc(target)}">${esc(sec2||L().relatedSection)}</a>`;
      } else {
        d.innerHTML=`<div class="q"><div class="q-row"><span class="n">${i+1}</span><span class="qt"></span></div></div>`;
      }
      d.querySelector('.qt').innerHTML=li.innerHTML.trim().replace(/<\/strong>\s*[：:]\s*/,'</strong>');
      ol.append(d);
    });
    sec.append(ol);
  } else {
    sec.innerHTML=h2;
    let card=null, qList=null, qBody=null;
    const ensureCard=()=>{ if(!card){ card=document.createElement('div'); card.className='card'; sec.append(card); } return card; };
    [...box.childNodes].forEach(n=>{
      if(n.nodeType!==1){ if(n.textContent.trim()) (qBody||card||sec).append(n); return; }
      if(n.tagName==='P'&&!card&&!qList){ n.classList.add('intro'); sec.append(n); return; }
      if(n.tagName==='H3'){
        const m=n.textContent.trim().match(/^(\d+)\.\s*(.+)$/);
        if(m){
          card=null;
          if(!qList){ qList=document.createElement('ol'); qList.className='q-list'; sec.append(qList); }
          const item=document.createElement('li'); item.className='q';
          const row=document.createElement('div'); row.className='q-row';
          const num=document.createElement('span'); num.className='n'; num.textContent=m[1];
          qBody=document.createElement('div'); qBody.className='qt';
          const st=document.createElement('strong'); st.textContent=m[2];
          qBody.append(st); row.append(num,qBody); item.append(row); qList.append(item);
          return;
        }
        qList=null; qBody=null;
        card=document.createElement('div'); card.className='card'; card.append(n); sec.append(card); return;
      }
      if(qBody){ qBody.append(n); return; }
      if(n.tagName==='OL'){
        if(card&&card.firstElementChild&&card.firstElementChild.tagName==='H3'){ card.append(n); return; }
        card=null;
        const ol=document.createElement('ol'); ol.className='q-list';
        let seq=0, lastSub=null;
        [...n.children].forEach(li=>{
          const txt=li.textContent.trim();
          const hasSub=!!li.querySelector(':scope > ul, :scope > ol');
          if(!hasSub&&lastSub&&!/[：:]$/.test(txt)){
            const subLi=document.createElement('li');
            while(li.firstChild) subLi.append(li.firstChild);
            lastSub.append(subLi);
            return;
          }
          seq++;
          const item=document.createElement('li'); item.className='q';
          const row=document.createElement('div'); row.className='q-row';
          const num=document.createElement('span'); num.className='n'; num.textContent=seq;
          const body=document.createElement('div'); body.className='qt';
          while(li.firstChild) body.append(li.firstChild);
          if(!hasSub&&/[：:]$/.test(txt)){
            lastSub=document.createElement('ul'); body.append(lastSub);
          } else { lastSub=null; }
          row.append(num,body); item.append(row); ol.append(item);
        });
        sec.append(ol);
        return;
      }
      if(n.tagName==='UL'){
        if(card&&card.firstElementChild&&card.firstElementChild.tagName==='H3'){ card.append(n); return; }
        card=null;
        [...n.children].forEach(li=>{
          const c=document.createElement('div'); c.className='card';
          const sub=li.querySelector(':scope > ul, :scope > ol');
          if(sub) sub.remove();
          const p=document.createElement('p');
          while(li.firstChild) p.append(li.firstChild);
          if(p.textContent.trim()||p.children.length) c.append(p);
          if(sub) c.append(sub);
          sec.append(c);
        });
        return;
      }
      ensureCard().append(n);
    });
  }
  sec.querySelectorAll('li').forEach(leadSplit);
  return sec;
}

/* ---------- charts ---------- */
const liveCharts=[];
function resolveColor(v){const p=document.createElement('span');p.style.color=v;document.body.append(p);const c=getComputedStyle(p).color;p.remove();return c}
function drawChart(el,spec){
  if(!window.echarts) { el.textContent=L().chartFail; return; }
  const ink=resolveColor('var(--ink)'), ink2=resolveColor('var(--ink2)'), sep=resolveColor('var(--sep)'), bg2=resolveColor('var(--bg3)');
  const dark=(()=>{const m=resolveColor('var(--bg)').match(/\d+(\.\d+)?/g)||[255,255,255];return (0.299*m[0]+0.587*m[1]+0.114*m[2])<128})();
  const main=dark?'#c9afe9':'#b694e8';
  const unit=spec.unit||''; const narrow=el.clientWidth<420; const ap=L().approx;
  const font={fontFamily:getComputedStyle(document.body).fontFamily,fontSize:13,color:ink2};
  const cats=spec.data.map(d=>String(d.x));
  let opt;
  if(spec.type==='bar'){
    const vals=spec.data.map(d=>d.y??d.high??d.low??0);
    const max=Math.max(...vals);
    opt={animation:false,grid:{left:8,right:80,top:4,bottom:4,containLabel:true},
      xAxis:{type:'value',min:0,max:max*1.05,show:false},
      yAxis:{type:'category',data:cats,inverse:true,axisTick:{show:false},axisLine:{show:false},axisLabel:{...font,color:ink,fontSize:14}},
      tooltip:{trigger:'item',confine:true,backgroundColor:resolveColor('var(--elev)'),borderWidth:0,textStyle:{...font,color:ink},formatter:p=>`${esc(p.name)}<br><b>${ap}${p.value}${unit}</b>`},
      series:[{type:'bar',data:vals,barWidth:22,itemStyle:{color:main,borderRadius:[0,6,6,0]},label:{show:true,position:'right',...font,color:ink,fontSize:14,fontWeight:600,formatter:p=>ap+p.value+unit}}]};
  } else if(spec.type==='range'){
    const band=spec.band;
    const hi=Math.max(...spec.data.map(d=>d.high));
    opt={animation:false,grid:{left:8,right:narrow?64:96,top:28,bottom:8,containLabel:true},
      xAxis:{type:'value',min:0,max:Math.ceil(hi*1.1/50)*50,interval:50,axisLabel:{...font,formatter:v=>(narrow&&v%100)?'':v+unit},splitLine:{lineStyle:{color:sep}},axisLine:{show:false}},
      yAxis:{type:'category',data:cats,inverse:true,axisTick:{show:false},axisLine:{show:false},axisLabel:{...font,color:ink,fontSize:14}},
      tooltip:{trigger:'item',confine:true,backgroundColor:resolveColor('var(--elev)'),borderWidth:0,textStyle:{...font,color:ink},formatter:p=>{const d=spec.data[p.dataIndex];return `${esc(d.x)}<br><b>${ap}${d.low}–${d.high}${unit}${d.open?L().orMore:''}</b>`}},
      series:[
        {type:'bar',stack:'r',data:spec.data.map(d=>d.low),itemStyle:{color:'transparent'},barWidth:22,silent:true,tooltip:{show:false},
          markArea:band?{silent:true,itemStyle:{color:bg2,opacity:.7},label:{show:true,position:'top',...font,formatter:band.label+` ${band.from}–${band.to}${unit}`},data:[[{xAxis:band.from},{xAxis:band.to}]]}:undefined},
        {type:'bar',stack:'r',data:spec.data.map(d=>Math.max(d.high-d.low,3)),barWidth:22,itemStyle:{color:main,borderRadius:6},
          label:{show:true,position:'right',...font,color:ink,fontSize:14,fontWeight:600,formatter:p=>{const d=spec.data[p.dataIndex];return `${d.low}–${d.high}${unit}${d.open?'+':''}`}}}
      ]};
  }
  let c=echarts.getInstanceByDom(el); if(c) c.dispose();
  c=echarts.init(el,null,{renderer:'svg'}); c.setOption(opt);
  liveCharts.push({el,spec});
}
let ro=null;
function mountCharts(doc,scope){
  liveCharts.length=0;
  scope.querySelectorAll('figure.chart').forEach(f=>{const spec=doc.charts[+f.dataset.ci];const cv=f.querySelector('.cv');cv.style.height=(spec.type==='range'?60+spec.data.length*48:40+spec.data.length*44)+'px';drawChart(cv,spec)});
  if(ro) ro.disconnect(); ro=new ResizeObserver(()=>liveCharts.forEach(x=>{const c=echarts.getInstanceByDom(x.el);c&&c.resize()}));
  scope.querySelectorAll('figure.chart .cv').forEach(el=>ro.observe(el));
}
function redrawCharts(){ const list=liveCharts.filter(x=>x.el.isConnected); liveCharts.length=0; list.forEach(x=>drawChart(x.el,x.spec)); }
new MutationObserver(()=>redrawCharts()).observe(root,{attributes:true,attributeFilter:['data-theme','data-kn-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',redrawCharts);

/* ---------- views ---------- */
const app=document.getElementById('app');
function bindSeg(seg,onSelect){
  const thumb=seg.querySelector('.seg-thumb'), btns=[...seg.querySelectorAll('button')];
  const place=b=>{ if(!thumb||!b) return; thumb.style.width=b.offsetWidth+'px'; thumb.style.transform=`translateX(${b.offsetLeft}px)`; };
  const active=()=>btns.find(b=>b.getAttribute('aria-pressed')==='true')||btns[0];
  const sync=()=>{ thumb.style.transition='none'; place(active()); requestAnimationFrame(()=>{thumb.style.transition=''}); };
  sync();
  new ResizeObserver(()=>place(active())).observe(seg);
  let drag=null, justDragged=false;
  seg.addEventListener('pointerdown',e=>{
    if(e.button>0) return;
    const act=active();
    drag={id:e.pointerId,x0:e.clientX,left0:act.offsetLeft,w:act.offsetWidth,moved:false};
  });
  seg.addEventListener('pointermove',e=>{
    if(!drag) return; const dx=e.clientX-drag.x0;
    if(!drag.moved&&Math.abs(dx)>8){ drag.moved=true; seg.classList.add('dragging'); try{seg.setPointerCapture(drag.id)}catch(_){} }
    if(!drag.moved) return;
    const x=Math.max(2,Math.min(seg.clientWidth-2-drag.w,drag.left0+dx));
    thumb.style.transform=`translateX(${x}px)`;
    const cx=x+drag.w/2; let near=btns[0],best=1e9;
    btns.forEach(b=>{const d=Math.abs(b.offsetLeft+b.offsetWidth/2-cx);if(d<best){best=d;near=b}});
    drag.near=near; btns.forEach(b=>b.setAttribute('aria-pressed',String(b===near)));
  });
  const endDrag=()=>{
    if(!drag) return; const d=drag; drag=null; seg.classList.remove('dragging');
    if(d.moved){ justDragged=true; setTimeout(()=>{justDragged=false},50); const nb=d.near||btns[0]; btns.forEach(x=>x.setAttribute('aria-pressed',String(x===nb))); place(nb); onSelect(nb,false); }
  };
  seg.addEventListener('pointerup',endDrag); seg.addEventListener('pointercancel',endDrag);
  seg.addEventListener('click',e=>{ if(justDragged) return; const b=e.target.closest('button'); if(b){ btns.forEach(x=>x.setAttribute('aria-pressed',String(x===b))); place(b); onSelect(b,true); } });
  return {sync,place};
}
const edSegApi=bindSeg(document.getElementById('edTabs'),b=>setEdTab(b.dataset.edTab));
const themeSegEl=document.getElementById('themeSeg');
const themeSegApi=themeSegEl?bindSeg(themeSegEl,b=>{S.theme=b.dataset.v;store.set('theme',S.theme);switchTheme();}):null;
/* ---------- editorial editor, live preview & revision history ---------- */
let curArtId=null, pendingRevIdx=null, prevTimer=null, scrollSyncLock=false, edOrigMd='';
const loadJson=(k,d)=>{try{return JSON.parse(sessionStorage.getItem(k)||'null')||d}catch(_){return d}};
const saveJson=(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v))}catch(_){}};
const EDITS=loadJson('kn-edits-v1',{});
const REVISIONS=loadJson('kn-revs-v1',{});
Object.assign(MD_CACHE,EDITS);
const getRawMd=id=>{
  const el=(S.lang==='en'&&document.getElementById('md-'+id+'-en'))||document.getElementById('md-'+id);
  return (MD_CACHE[id]??(el?el.textContent:'')).replace(/^\s+/,'');
};
function syncEditBadges(){
  const adm=document.getElementById('adminEditGroup');
  if(adm) adm.hidden=!curArtId||!document.getElementById('art');
}
function computeLineDiff(oldStr,newStr){
  const a=oldStr.split('\n'), b=newStr.split('\n');
  const n=a.length, m=b.length;
  if(n*m>250000) return [{t:'del',s:'（檔案過大，略過逐行比對）'}];
  const dp=Array.from({length:n+1},()=>new Uint16Array(m+1));
  for(let i=n-1;i>=0;i--) for(let j=m-1;j>=0;j--) dp[i][j]=a[i]===b[j]?1+dp[i+1][j+1]:Math.max(dp[i+1][j],dp[i][j+1]);
  const out=[]; let i=0,j=0;
  while(i<n&&j<m){
    if(a[i]===b[j]){i++;j++}
    else if(dp[i+1][j]>=dp[i][j+1]) out.push({t:'del',s:a[i++]});
    else out.push({t:'add',s:b[j++]});
  }
  while(i<n) out.push({t:'del',s:a[i++]});
  while(j<m) out.push({t:'add',s:b[j++]});
  return out;
}
function renderLivePreview(){
  const prev=document.getElementById('edPrev'), raw=document.getElementById('edMd').value;
  try{
    const doc=prepDoc(parseDocRaw(raw));
    const secs=buildSections(doc);
    prev.innerHTML='';
    secs.forEach(s=>{ tickerize(s.el,doc.fm.tickers); prev.append(s.el); });
    prev.querySelectorAll('.chart').forEach(fig=>{
      const spec=doc.charts[+fig.dataset.ci], cv=fig.querySelector('.cv');
      if(spec&&cv){ cv.style.height=(spec.type==='range'?60+spec.data.length*48:40+spec.data.length*44)+'px'; drawChart(cv,spec); }
    });
  }catch(e){ prev.innerHTML=`<p class="sub">預覽解析中…（${esc(e.message)}）</p>`; }
}
function seedDemoRevisions(id){
  if(REVISIONS[id]||id!=='yu-20261202') return;
  const cur=getRawMd(id);
  const v3=cur.replace('輝達 (NVDA) 本益比','輝達 NVDA 本益比');
  const v2=v3.replace('由約 50% 下滑至 24%','從 50% 降至 24%');
  const t=m=>new Date(Date.now()-m*60000).toISOString();
  REVISIONS[id]=[
    {ts:t(18),source:'管理員 Kai 編輯',note:'統一輝達（NVDA）代號括號格式與數據確認',md:cur},
    {ts:t(95),source:'採納 @alex 的修正建議',note:'依讀者回報修正波克夏持有蘋果佔比敘述',md:v3},
    {ts:t(210),source:'還原',note:'還原自 初始匯入內容（測試回溯）',md:v2},
    {ts:t(480),source:'初始版本',note:'初始匯入內容',md:v2}
  ];
}
function saveNoteRevision(id,newMd,source,note){
  seedDemoRevisions(id);
  const prev=getRawMd(id);
  if(!REVISIONS[id]) REVISIONS[id]=[{ts:new Date().toISOString(),source:'初始版本',note:'初始匯入內容',md:prev}];
  MD_CACHE[id]=newMd; EDITS[id]=newMd; saveJson('kn-edits-v1',EDITS);
  REVISIONS[id].unshift({ts:new Date().toISOString(),source,note:note||'更新內文',md:newMd});
  saveJson('kn-revs-v1',REVISIONS);
  if(api.on()&&S.admin){fetch(KN_API.base+'/notes',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json','X-WP-Nonce':KN_API.nonce||''},body:JSON.stringify({markdown:newMd})}).then(r=>{if(!r.ok)toast('後端儲存失敗（HTTP '+r.status+'）');}).catch(()=>toast('後端儲存失敗'));}
  const y=scrollY; viewArticle(id); scrollTo(0,y); syncEditBadges();
}
function syncEdDirty(){
  document.getElementById('edSaveBtn').disabled=document.getElementById('edMd').value===edOrigMd;
}
function openEditor(id,tab='edit'){
  curArtId=id;
  edOrigMd=getRawMd(id);
  document.getElementById('edMd').value=edOrigMd;
  document.getElementById('edNote').value='';
  syncEdDirty(); syncEditBadges();
  setEdTab(tab,true);
  document.getElementById('editWs').classList.add('on');
  requestAnimationFrame(()=>edSegApi.sync());
  renderLivePreview();
}
function closeEditor(){
  document.getElementById('editWs').classList.remove('on');
}
function setEdTab(tab,snap=false){
  document.getElementById('edPaneEdit').dataset.mode=tab;
  const btns=[...document.querySelectorAll('#edTabs button')];
  btns.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.edTab===tab)));
  const act=btns.find(b=>b.dataset.edTab===tab)||btns[0];
  if(!snap) edSegApi.place(act);
  if(tab==='prev') renderLivePreview();
}
function renderRevisions(id){
  seedDemoRevisions(id);
  const list=REVISIONS[id]||[], box=document.getElementById('edPaneRev');
  if(!list.length){ box.innerHTML='<p class="sub" style="padding:16px 0">尚無編輯歷程，儲存修改後會自動記錄版本與變更差異。</p>'; return; }
  box.innerHTML=list.map((r,idx)=>{
    const older=list[idx+1];
    let diffHtml='';
    if(older){
      const d=computeLineDiff(older.md,r.md);
      const adds=d.filter(x=>x.t==='add').length, dels=d.filter(x=>x.t==='del').length;
      diffHtml=d.length
        ?`<details class="kn-fold"><summary><span class="kf-t">查看變更內容</span><small>+${adds} / -${dels} 行</small>${ICON.chev}</summary><div class="rev-diff">${d.map(x=>`<span class="${x.t==='add'?'diff-add':'diff-del'}">${x.t==='add'?'+ ':'- '}${esc(x.s)}</span>`).join('')}</div></details>`
        :'<p class="sub" style="margin-top:6px;font-size:12px">與前一版無文字差異</p>';
    }
    return `<div class="rev-card">
      <div class="rev-meta"><span>${idx===0?'<span class="rev-cur">目前</span>':''}<b style="color:var(--ink)">${esc(r.source)}</b></span><span>${esc(fmtDate(r.ts))}</span></div>
      <p style="margin:0;font-size:14px">${esc(r.note)}</p>
      ${diffHtml}
      ${idx===0?'':`<div class="rev-foot"><button class="cap cap-sink cap-sm" type="button" data-rev-idx="${idx}">還原此版本</button></div>`}
    </div>`;
  }).join('');
}
document.getElementById('openEditFromAdmin').addEventListener('click',()=>{ hideSheet(); if(curArtId) openEditor(curArtId,'edit'); });
document.getElementById('edCloseBtn').addEventListener('click',()=>{
  if(document.getElementById('edMd').value!==edOrigMd) showSheet('confirmCloseEdSheet');
  else closeEditor();
});
document.getElementById('discardEdBtn').addEventListener('click',()=>{ hideSheet(); closeEditor(); });
document.getElementById('edRevBtn').addEventListener('click',()=>{
  if(!curArtId) return;
  renderRevisions(curArtId);
  showSheet('revSheet');
});
document.getElementById('edMd').addEventListener('input',()=>{ syncEdDirty(); clearTimeout(prevTimer); prevTimer=setTimeout(renderLivePreview,180); });
{const ta=document.getElementById('edMd'), pv=document.getElementById('edPrev');
 const sync=(from,to)=>{ if(scrollSyncLock) return; scrollSyncLock=true; const maxF=Math.max(1,from.scrollHeight-from.clientHeight), maxT=Math.max(0,to.scrollHeight-to.clientHeight); to.scrollTop=(from.scrollTop/maxF)*maxT; requestAnimationFrame(()=>{scrollSyncLock=false}); };
 ta.addEventListener('scroll',()=>sync(ta,pv),{passive:true});
 pv.addEventListener('scroll',()=>sync(pv,ta),{passive:true});
 const bar=document.getElementById('edFindBar'), fi=document.getElementById('edFind'), ri=document.getElementById('edRep'), cnt=document.getElementById('edFindCnt');
 let matches=[], curIdx=-1;
 const scan=()=>{
   const q=fi.value.toLowerCase(), txt=ta.value.toLowerCase(); matches=[];
   if(q){ let p=0; while((p=txt.indexOf(q,p))!==-1){ matches.push(p); p+=q.length; } }
   if(curIdx>=matches.length) curIdx=matches.length?0:-1;
   cnt.textContent=matches.length?`${curIdx>=0?curIdx+1:0} / ${matches.length}`:'0';
 };
 const jump=(idx,focusTa=true)=>{
   if(!matches.length) return;
   curIdx=(idx+matches.length)%matches.length;
   const pos=matches[curIdx], len=fi.value.length;
   if(focusTa){ ta.focus(); ta.setSelectionRange(pos,pos+len); }
   const line=ta.value.slice(0,pos).split('\n').length-1;
   ta.scrollTop=Math.max(0,line*22-ta.clientHeight*.35);
   cnt.textContent=`${curIdx+1} / ${matches.length}`;
 };
 const toggleFind=open=>{
   bar.hidden=open===undefined?!bar.hidden:!open;
   document.getElementById('edFindToggle').setAttribute('aria-pressed',String(!bar.hidden));
   if(!bar.hidden){
     const sel=ta.value.slice(ta.selectionStart,ta.selectionEnd);
     if(sel&&!sel.includes('\n')) fi.value=sel;
     scan(); if(matches.length) jump(0,false); fi.focus();
   }
 };
 document.getElementById('edFindToggle').addEventListener('click',()=>toggleFind());
 ta.addEventListener('keydown',e=>{ if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='f'){ e.preventDefault(); toggleFind(true); } });
 fi.addEventListener('input',()=>{ curIdx=-1; scan(); if(matches.length) jump(0,false); });
 fi.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); jump(e.shiftKey?curIdx-1:curIdx+1,false); } });
 document.getElementById('edFindPrev').addEventListener('click',()=>jump(curIdx-1));
 document.getElementById('edFindNext').addEventListener('click',()=>jump(curIdx+1));
 document.getElementById('edRepOne').addEventListener('click',()=>{
   const q=fi.value; if(!q) return; scan(); if(!matches.length){ toast('找不到符合的內容'); return; }
   if(curIdx<0) curIdx=0;
   const pos=matches[curIdx], rep=ri.value;
   ta.value=ta.value.slice(0,pos)+rep+ta.value.slice(pos+q.length);
   syncEdDirty(); renderLivePreview(); scan(); if(matches.length) jump(Math.min(curIdx,matches.length-1),false);
 });
 document.getElementById('edRepAll').addEventListener('click',()=>{
   const q=fi.value; if(!q) return; scan();
   if(!matches.length){ toast('找不到符合的內容'); return; }
   const n=matches.length, re=new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi');
   ta.value=ta.value.replace(re,()=>ri.value);
   syncEdDirty(); renderLivePreview(); curIdx=-1; scan();
   toast(`已全部取代 ${n} 處`);
 });
}
document.getElementById('edSaveBtn').addEventListener('click',()=>{
  if(!curArtId) return;
  const md=document.getElementById('edMd').value;
  const note=document.getElementById('edNote').value.trim()||'更新內文';
  saveNoteRevision(curArtId,md,'管理員編輯',note);
  edOrigMd=md; syncEdDirty();
  closeEditor(); toast('已儲存並套用修改');
});
document.getElementById('edPaneRev').addEventListener('click',e=>{
  const btn=e.target.closest('[data-rev-idx]'); if(!btn||!curArtId) return;
  pendingRevIdx=+btn.dataset.revIdx;
  const r=(REVISIONS[curArtId]||[])[pendingRevIdx]; if(!r) return;
  document.getElementById('confirmRevDesc').textContent=`確定要將文章還原為 ${fmtDate(r.ts)} 的版本（${r.note}）嗎？目前內容仍會保留在編輯歷程中。`;
  hideSheet(); showSheet('confirmRevSheet');
});
document.getElementById('confirmRevBtn').addEventListener('click',()=>{
  if(pendingRevIdx===null||!curArtId) return;
  const r=(REVISIONS[curArtId]||[])[pendingRevIdx];
  pendingRevIdx=null; hideSheet();
  if(!r) return;
  saveNoteRevision(curArtId,r.md,'還原',`還原自 ${fmtDate(r.ts)}（${r.note}）`);
  edOrigMd=r.md; syncEdDirty();
  closeEditor(); toast('已還原至指定版本');
});
const navTitle=document.getElementById('navTitle');
function itemMeta(it){ if(!it.full) return loc(it); const d=parseDoc(it.id); const fm={...d.fm}; if(fm.published_at instanceof Date) fm.published_at=fm.published_at.toISOString(); if(fm.created_at instanceof Date) fm.created_at=fm.created_at.toISOString(); return {...loc(it),...fm,id:it.id,created_at:it.created_at||fm.created_at||fm.published_at,excerpt:it.excerpt||fm.excerpt||null,_doc:d}; }
function allItems(){ return LIST.map(itemMeta); }
function firstSummary(doc){const t=document.createElement('div');t.innerHTML=doc.html;const sec=t.querySelector('#summary')||t;const el=sec.querySelector('p,li');return el?el.textContent.replace(/^[\u4e00-\u9fffA-Za-z0-9\s]{1,16}[：:]\s*/,''):''}
const typePath=tp=>'/type/'+(tp==='podcast-notes'?'podcast':tp==='social-digest'?'social':(tp==='weekly'||tp==='weekly-report')?'weekly':tp);
function cardHTML(it,opts={}){
  const free=(it.access?it.access.free_until:it.free_until)==='none';
  const ex=it.excerpt||(it._doc?firstSummary(it._doc):'');
  const pod=it.type==='podcast-notes';
  const title=it.title;
  const hasSeries=!!it.series;
  const dKey=dayKey(it.created_at||it.published_at);
  const meta=hasSeries?`<a class="series-link" href="${seriesPath(it.series,it.type)}">${esc(it.series)}</a><a class="series-link" href="/articles?date=${dKey}">${fmtDate(it.published_at)}</a>`:(it.coverage?`<span>${esc(it.coverage)}</span>`:'');
  const freeTag=free&&S.member!=='member'?`<span class="free">${L().free}</span>`:'';
  return `<div class="note-card"><div class="kind"><a href="${typePath(it.type)}" style="color:inherit;text-decoration:none">${L().kinds[it.type]}</a>${freeTag}</div><h3><a class="card-link" href="/article/${esc(it.id)}">${esc(title)}</a></h3>${meta?`<div class="meta">${meta}</div>`:''}${ex?`<p>${esc(ex)}</p>`:''}${opts.extra||''}${(it.tickers||[]).length&&!opts.noTk?`<div class="tks">${it.tickers.slice(0,5).map(t=>`<a class="tk" translate="no" href="/stock/${slugTk(t)}" aria-label="${esc(TN(t))} ${esc(t)}">${esc(t)}</a>`).join('')}</div>`:''}</div>`;
}

const getBookmarks=()=>{try{return JSON.parse(localStorage.getItem('kn_bookmarks')||'[]')}catch(_){return []}};
const isBookmarked=id=>getBookmarks().includes(id);
const toggleBookmark=id=>{const cur=getBookmarks();const i=cur.indexOf(id);if(i>=0)cur.splice(i,1);else cur.unshift(id);localStorage.setItem('kn_bookmarks',JSON.stringify(cur));return i<0;};

function detectPwaBrowser(){
  const ua=navigator.userAgent||'';
  if(/Edg\//i.test(ua)) return 'Edge';
  if(/CriOS|Chrome/i.test(ua)&&!/Edg/i.test(ua)) return 'Chrome';
  if(/Safari/i.test(ua)&&!/Chrome|CriOS|FxiOS|Edg/i.test(ua)) return 'Safari';
  return 'Other';
}
const PWA_ANIM={
  iOS:'<svg viewBox="0 0 320 132" fill="none" aria-hidden="true"><rect x="74" y="6" width="172" height="120" rx="16" stroke="var(--sep)" stroke-width="1.6" fill="var(--bg2)"/><rect x="86" y="94" width="148" height="22" rx="7" fill="var(--bg3)"/><circle class="pwa-pulse" cx="160" cy="105" r="14" fill="var(--accent)" opacity=".35"/><path d="M160 109v-10m-3.5 3.5 3.5-3.5 3.5 3.5M153 107v4h14v-4" stroke="var(--accent2)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><g class="pwa-pop"><rect x="96" y="34" width="128" height="36" rx="10" fill="var(--lav-soft)" stroke="var(--accent)" stroke-width="1.3"/><text x="160" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent2)">+ 加入主畫面</text></g></svg>',
  iPadOS:'<svg viewBox="0 0 320 132" fill="none" aria-hidden="true"><rect x="28" y="6" width="264" height="120" rx="14" stroke="var(--sep)" stroke-width="1.6" fill="var(--bg2)"/><rect x="42" y="16" width="236" height="22" rx="7" fill="var(--bg3)"/><circle class="pwa-pulse" cx="260" cy="27" r="13" fill="var(--accent)" opacity=".35"/><path d="M260 31v-9m-3.5 3.5 3.5-3.5 3.5 3.5M254 29v3.5h12V29" stroke="var(--accent2)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><g class="pwa-pop"><rect x="148" y="48" width="124" height="36" rx="10" fill="var(--lav-soft)" stroke="var(--accent)" stroke-width="1.3"/><text x="210" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent2)">+ 加入主畫面</text></g></svg>',
  macOS:b=>b==='Safari'
    ?'<svg viewBox="0 0 320 132" fill="none" aria-hidden="true"><rect x="24" y="6" width="272" height="120" rx="14" stroke="var(--sep)" stroke-width="1.6" fill="var(--bg2)"/><rect x="36" y="15" width="248" height="20" rx="5" fill="var(--bg3)"/><text x="58" y="29" font-size="11.5" font-weight="700" fill="var(--accent2)">檔案</text><circle class="pwa-pulse" cx="58" cy="25" r="13" fill="var(--accent)" opacity=".35"/><g class="pwa-pop"><rect x="42" y="42" width="118" height="36" rx="9" fill="var(--lav-soft)" stroke="var(--accent)" stroke-width="1.3"/><text x="101" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent2)">加到 Dock</text></g></svg>'
    :'<svg viewBox="0 0 320 132" fill="none" aria-hidden="true"><rect x="24" y="6" width="272" height="120" rx="14" stroke="var(--sep)" stroke-width="1.6" fill="var(--bg2)"/><rect x="38" y="16" width="244" height="24" rx="12" fill="var(--bg3)"/><circle class="pwa-pulse" cx="264" cy="28" r="13" fill="var(--accent)" opacity=".35"/><path d="M264 22v10m-3.5-3.5 3.5 3.5 3.5-3.5" stroke="var(--accent2)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><g class="pwa-pop"><rect x="160" y="50" width="116" height="36" rx="10" fill="var(--lav-soft)" stroke="var(--accent)" stroke-width="1.3"/><text x="218" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent2)">安裝 KaiNotes</text></g></svg>',
  Android:'<svg viewBox="0 0 320 132" fill="none" aria-hidden="true"><rect x="74" y="6" width="172" height="120" rx="16" stroke="var(--sep)" stroke-width="1.6" fill="var(--bg2)"/><rect x="86" y="16" width="148" height="22" rx="7" fill="var(--bg3)"/><circle class="pwa-pulse" cx="220" cy="27" r="12" fill="var(--accent)" opacity=".35"/><circle cx="220" cy="22" r="1.4" fill="var(--accent2)"/><circle cx="220" cy="27" r="1.4" fill="var(--accent2)"/><circle cx="220" cy="32" r="1.4" fill="var(--accent2)"/><g class="pwa-pop"><rect x="104" y="48" width="122" height="36" rx="10" fill="var(--lav-soft)" stroke="var(--accent)" stroke-width="1.3"/><text x="165" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent2)">安裝應用程式</text></g></svg>',
  Windows:'<svg viewBox="0 0 320 132" fill="none" aria-hidden="true"><rect x="24" y="6" width="272" height="120" rx="10" stroke="var(--sep)" stroke-width="1.6" fill="var(--bg2)"/><rect x="38" y="16" width="244" height="24" rx="7" fill="var(--bg3)"/><circle class="pwa-pulse" cx="264" cy="28" r="13" fill="var(--accent)" opacity=".35"/><path d="M264 22v10m-3.5-3.5 3.5 3.5 3.5-3.5" stroke="var(--accent2)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><g class="pwa-pop"><rect x="160" y="50" width="116" height="36" rx="10" fill="var(--lav-soft)" stroke="var(--accent)" stroke-width="1.3"/><text x="218" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent2)">安裝應用程式</text></g></svg>'
};
const PWA_GUIDES={
  iOS:{label:'iOS',title:'加入到主畫面',steps:b=>b==='Safari'
    ?['點擊畫面下方的「<b>分享</b>」按鈕（方框向上箭頭）','往下滑選擇「<b>加入主畫面</b>」','點擊右上角「<b>新增</b>」即可完成']
    :['使用 <b>Safari</b> 開啟 <code>kainotes.app</code> {{COPY}}','往下滑選擇「<b>加入主畫面</b>」','點擊右上角「<b>新增</b>」即可完成'],
    note:'加入後即可像原生 App 一樣從主畫面全螢幕開啟，並支援背景持續播放 Podcast。'},
  iPadOS:{label:'iPadOS',title:'加入到主畫面',steps:()=>['使用 <b>Safari</b> 開啟 <code>kainotes.app</code> {{COPY}}','點擊網址列右側的「<b>分享</b>」按鈕（方框向上箭頭）','選擇「<b>加入主畫面</b>」，點擊「<b>新增</b>」完成建立'],note:'從主畫面開啟即可享有全螢幕閱讀空間。'},
  macOS:{label:'macOS',title:b=>b==='Safari'?'加到 Dock':'安裝到桌面',steps:b=>b==='Safari'
    ?['點擊上方選單「<b>檔案</b>」→「<b>加到 Dock</b>」（或點擊網址列右側「分享」→「加到 Dock」）','確認名稱後點擊「<b>加入</b>」，即可從 Dock 快速開啟']
    :['點擊網址列右側的「<b>安裝</b>」圖示（或右上角選單 →「<b>安裝網頁應用程式</b>」）','點擊「<b>安裝</b>」，即可作為獨立視窗 App 開啟'],
    note:b=>b==='Safari'?'您目前使用 Safari。若改用 Chrome／Edge，可從網址列右側「安裝」圖示建立桌面 App。':`您目前使用 ${b==='Other'?'桌面瀏覽器':b}。若改用 Safari，可從選單「檔案」→「加到 Dock」加入。`},
  Android:{label:'Android',title:'加入到主畫面',steps:()=>['使用 <b>Chrome</b> 開啟 <code>kainotes.app</code> {{COPY}}','點擊右上角「<b>⋮</b>」選單按鈕','選擇「<b>加到主畫面</b>」或「<b>安裝應用程式</b>」並確認安裝'],note:'安裝後可從桌面圖示或應用程式抽屜直接開啟，並支援背景播放。'},
  Windows:{label:'Windows',title:'安裝到桌面',steps:()=>['使用 <b>Chrome</b> 或 <b>Edge</b> 開啟 <code>kainotes.app</code> {{COPY}}','點擊網址列右側的「<b>安裝</b>」圖示（電腦與向下箭頭）','點擊「<b>安裝</b>」，即可釘選至工作列或開始選單獨立開啟'],note:'不佔瀏覽器分頁，隨時一鍵開啟專注閱讀與聆聽筆記。'}
};
function detectPwaPlatform(){
  const ua=navigator.userAgent||'';
  if(/iPad/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)) return 'iPadOS';
  if(/iPhone|iPod/i.test(ua)) return 'iOS';
  if(/Android/i.test(ua)) return 'Android';
  if(/Mac/i.test(ua)) return 'macOS';
  if(/Win/i.test(ua)) return 'Windows';
  return 'iOS';
}
function openPwaGuide(){
  const sh=document.getElementById('pwaSheet'), body=document.getElementById('pwaBody'), tit=document.getElementById('pwaTitle');
  if(!sh||!body) return;
  let cur=detectPwaPlatform();
  const br=detectPwaBrowser();
  const order=['iOS','iPadOS','macOS','Android','Windows'];
  const copyBtn=`<button type="button" class="pwa-copy">${ICON.link}<span>複製網址</span></button>`;
  const draw=()=>{
    const g=PWA_GUIDES[cur];
    if(tit) tit.textContent=typeof g.title==='function'?g.title(br):g.title;
    const anim=typeof PWA_ANIM[cur]==='function'?PWA_ANIM[cur](br):PWA_ANIM[cur];
    const steps=typeof g.steps==='function'?g.steps(br):g.steps;
    const note=typeof g.note==='function'?g.note(br):g.note;
    body.innerHTML=`<div class="pwa-tabs" role="tablist">${order.map(k=>`<button type="button" class="pwa-tab${k===cur?' on':''}" data-os="${k}" role="tab" aria-selected="${k===cur}">${PWA_GUIDES[k].label}</button>`).join('')}</div>
    <div class="pwa-anim">${anim}</div>
    <ol class="pwa-steps">${steps.map((s,i)=>`<li class="pwa-step"><span class="pwa-step-n">${i+1}</span><span class="pwa-step-body"><span>${s.replace('{{COPY}}','')}</span>${s.includes('{{COPY}}')?copyBtn:''}</span></li>`).join('')}</ol>
    <div class="pwa-foot"><p class="pwa-note">${note}</p><button type="button" class="pwa-copy" id="pwaShareUrl">${ICON.link}<span>複製教學連結</span></button></div>`;
    body.querySelectorAll('.pwa-tab').forEach(b=>b.addEventListener('click',()=>{cur=b.dataset.os;draw();}));
    body.querySelectorAll('.pwa-copy:not(#pwaShareUrl)').forEach(b=>b.addEventListener('click',async()=>{
      const ok=await copyText(location.origin);
      if(ok){b.innerHTML=`${ICON.check}<span>已複製</span>`;setTimeout(()=>{b.innerHTML=`${ICON.link}<span>複製網址</span>`;},1800);}
    }));
    body.querySelector('#pwaShareUrl')?.addEventListener('click',async function(){
      const ok=await copyText(`${location.origin}/?install=1`);
      if(ok){this.innerHTML=`${ICON.check}<span>已複製教學連結</span>`;setTimeout(()=>{this.innerHTML=`${ICON.link}<span>複製教學連結</span>`;},1800);}
    });
  };
  draw();
  showSheet('pwaSheet');
}

function viewHome(){
  document.title='KaiNotes';
  const items=allItems();
  const todayStr=new Date().toLocaleDateString('en-CA');
  const popMap=KN_API.popular_scores||{};
  const cmpToday=(a,b)=>(popMap[b.id]||0)-(popMap[a.id]||0)||String(b.created_at||b.published_at).localeCompare(String(a.created_at||a.published_at));
  let today=items.filter(i=>dayKey(i.created_at||i.published_at)===todayStr).sort(cmpToday);
  if(!today.length) today=[...items].sort((a,b)=>String(b.created_at||b.published_at).localeCompare(String(a.created_at||a.published_at))).slice(0,5);
  const podItems=items.filter(i=>i.type==='podcast-notes'&&i.series);
  const showNames=[...new Set(podItems.map(i=>i.series))];
  const shows=showNames.map(name=>{const eps=podItems.filter(i=>i.series===name).sort(cmpDate);return {name,eps}}).filter(x=>x.eps.length).sort((a,b)=>cmpDate(a.eps[0],b.eps[0]));
  const isStandalone=window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true;
  const logoSrc=document.getElementById('logo')?.src||(api.on()?'/wp-content/plugins/kainotes-core/frontend/brand/kainotes-logo.png':'brand/kainotes-logo.png');
  const micSvg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>';
  const chatSvg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9.5" r="1.5"/><path d="M12 9h5M7 14h10M7 17h6"/></svg>';
  const scopeSvg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>';
  const bmSvg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>';
  const listenSvg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>';
  const dispSvg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></svg>';
  const waveBg='<svg class="hero-card-bg hero-bg-wave" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="16" y1="52" x2="16" y2="68"/><line x1="25" y1="42" x2="25" y2="78"/><line x1="34" y1="30" x2="34" y2="90"/><line x1="43" y1="46" x2="43" y2="74"/><line x1="77" y1="46" x2="77" y2="74"/><line x1="86" y1="30" x2="86" y2="90"/><line x1="95" y1="42" x2="95" y2="78"/><line x1="104" y1="52" x2="104" y2="68"/></svg>';
  const postBg='<svg class="hero-card-bg hero-bg-write" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="20" y1="24" x2="76" y2="24"/><line x1="20" y1="36" x2="100" y2="36"/><line x1="20" y1="48" x2="60" y2="48"/><line x1="20" y1="72" x2="94" y2="72"/><line x1="20" y1="84" x2="82" y2="84"/><line x1="20" y1="96" x2="54" y2="96"/></svg>';
  const warpBg='<svg class="hero-card-bg hero-bg-warp" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><line x1="60" y1="0" x2="60" y2="34"/><line x1="60" y1="120" x2="60" y2="86"/><line x1="0" y1="60" x2="34" y2="60"/><line x1="120" y1="60" x2="86" y2="60"/><line x1="14" y1="14" x2="40" y2="40"/><line x1="106" y1="14" x2="80" y2="40"/><line x1="14" y1="106" x2="40" y2="80"/><line x1="106" y1="106" x2="80" y2="80"/><line x1="36" y1="2" x2="50" y2="34"/><line x1="84" y1="2" x2="70" y2="34"/><line x1="36" y1="118" x2="50" y2="86"/><line x1="84" y1="118" x2="70" y2="86"/><line x1="2" y1="36" x2="34" y2="50"/><line x1="118" y1="36" x2="86" y2="50"/><line x1="2" y1="84" x2="34" y2="70"/><line x1="118" y1="84" x2="86" y2="70"/></svg>';
  app.innerHTML=`<div class="home">
    <section class="hero-banner" style="background-image:url('${api.on()?'/wp-content/plugins/kainotes-core/frontend/brand/hero-bg.jpg':'brand/hero-bg.jpg'}')" aria-label="KaiNotes 產品介紹">
      <div class="hero-carousel" id="heroCar">
        <div class="hero-track" id="heroTrack">
          <div class="hero-slide"><div class="hero-intro"><div class="hero-logo-wrap"><img class="hero-logo-box" src="${esc(logoSrc)}" alt="KaiNotes"></div><h1 class="hero-title">KaiNotes</h1><p class="hero-desc">新知，化繁為簡</p></div></div>
          <div class="hero-slide"><div class="hero-split"><div class="hero-split-copy"><h2 class="hero-title">幫你聽</h2><p class="hero-desc">精選 Podcast 即時重點整理</p><a class="hero-cta" href="/articles?type=podcast-notes">所有 Podcast 筆記${ICON.chev}</a></div><div class="hero-split-card">${waveBg}${micSvg}</div></div></div>
          <div class="hero-slide"><div class="hero-split"><div class="hero-split-copy"><h2 class="hero-title">幫你想</h2><p class="hero-desc">整理共識、比較歧見、發掘趨勢</p><a class="hero-cta" href="/articles?type=weekly">所有財經週報${ICON.chev}</a></div><div class="hero-split-card">${warpBg}${scopeSvg}</div></div></div>
          <div class="hero-slide"><div class="hero-feats-wrap"><h2 class="hero-title">閱讀體驗，進化！</h2><div class="hero-feats"><div class="hero-feat"><div class="hero-feat-ring">${listenSvg}</div><strong>邊聽邊讀</strong><span>文章內直接播放原集音檔</span></div><div class="hero-feat"><div class="hero-feat-ring"><span class="hero-tk-ico">NVDA</span></div><strong>輕鬆串聯</strong><span>點擊股票代號綜覽所有提及文章</span></div><div class="hero-feat"><div class="hero-feat-ring">${bmSvg}</div><strong>一鍵收藏</strong><span>隨時保存喜愛的文章</span></div><div class="hero-feat"><div class="hero-feat-ring">${ICON.share}</div><strong>快速分享</strong><span>輕鬆轉發給親朋好友</span></div><div class="hero-feat"><button type="button" class="hero-feat-ring" id="heroDispBtn" aria-label="開啟顯示設定">${dispSvg}</button><strong>自訂外觀</strong><span>找到最舒服的閱讀配置</span></div></div></div></div>
        </div>
        <button type="button" class="hero-arrow prev" id="heroPrev" aria-label="上一頁">${ICON.chev}</button>
        <button type="button" class="hero-arrow next" id="heroNext" aria-label="下一頁">${ICON.chev}</button>
      </div>
      <div class="hero-dots" id="heroDots">${[0,1,2,3].map(i=>`<button type="button" data-i="${i}" class="${i?'':'on'}" aria-label="第 ${i+1} 頁"><span></span></button>`).join('')}</div>
      <button type="button" class="hero-down" aria-label="往下看今日焦點"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></button>
    </section>
    <div class="focus-head" id="todayFocus"><h2 class="large-title">${L().today}</h2><a class="focus-more-btn" href="/articles?reset=1">所有文章${ICON.chev}</a></div>
    <div class="focus-row${today.length>0?' multi':''}">${today.map(t=>{const ex=t.excerpt||(t._doc?firstSummary(t._doc):'');const sr=t.series||(t.type==='social-digest'?'社群財經焦點':'財經週報');const srHtml=t.series?`<span class="series-link" data-show-href="${seriesPath(t.series,t.type)}">${esc(sr)}</span>`:esc(sr);return `<a class="focus-card" href="/article/${esc(t.id)}"><div class="kind"><span class="kind-link" data-type-href="${typePath(t.type)}">${L().kinds[t.type]}</span></div><h2>${esc(t.title)}</h2><div class="meta">${srHtml}　${fmtDate(t.published_at)}</div><p>${esc(twoSentences(ex))}</p></a>`}).join('')}<a class="focus-card focus-card-more" href="/articles?reset=1"><img src="${document.getElementById('logo')?.src||''}" alt="KaiNotes"><strong>KaiNotes</strong><span>查看更多文章</span></a></div>
    <div class="focus-nav"><button class="fn-arrow" data-d="-1" aria-label="上一張" disabled>${ICON.chev}</button><div class="focus-dots">${[...today,null].map((t,i)=>`<button data-i="${i}" aria-label="${i+1} / ${today.length+1}"><span${i?'':' class="on"'}></span></button>`).join('')}</div><button class="fn-arrow" data-d="1" aria-label="下一張">${ICON.chev}</button></div>
    ${shows.length?`<section class="shows-sec" aria-label="收錄節目"><h2 class="large-title">收錄節目</h2><div class="ep-list">${shows.map(sh=>`<div class="ep show-row"><a class="ep-link" href="${seriesPath(sh.name,'podcast-notes')}">${coverTile(sh.name,sh.eps)}<span style="flex:1;min-width:0"><span class="ep-title" style="display:block;margin:0">${esc(sh.name)}</span><span class="ep-date" style="display:block">${sh.eps[0].host?`${esc(sh.eps[0].host)}　`:''}${L().nNotesLong(sh.eps.length)}</span><span class="ep-ex">${L().latest}${esc(sh.eps[0].title)}</span></span>${ICON.chev.replace('<svg','<svg class="chev"')}</a></div>`).join('')}</div></section>`:''}
    ${isStandalone?'':`<button type="button" class="pwa-banner" id="pwaBanner" aria-label="把 KaiNotes 加到桌面教學">
      <div class="pwa-b-l"><img class="pwa-b-ico" src="${esc(logoSrc)}" alt=""><div><p class="pwa-b-t">把 KaiNotes 加到桌面，像 App 一樣順手</p><p class="pwa-b-s">全螢幕沉浸閱讀、背景持續播放 Podcast，免下載即裝即用</p></div></div>
      <span class="pwa-b-cta">安裝教學${ICON.chev}</span>
    </button>`}
  </div>`;
  app.querySelector('.hero-down')?.addEventListener('click',()=>{const f=app.querySelector('.focus-head'),nb=document.getElementById('nav')?.getBoundingClientRect().bottom||72;if(f)scrollTo({top:f.getBoundingClientRect().top+scrollY-nb-12,behavior:'smooth'});});
  if(window._heroTimer){clearInterval(window._heroTimer);window._heroTimer=null;}
  {
    const car=app.querySelector('#heroCar'), trk=app.querySelector('#heroTrack'), dots=app.querySelector('#heroDots'), prev=app.querySelector('#heroPrev'), next=app.querySelector('#heroNext'), down=app.querySelector('.hero-down');
    if(car&&trk){
      let hi=0, hDown=false, hDrag=false, hx0=0, hy0=0, hdx=0; const n=4;
      const syncHero=()=>{
        trk.style.transform=`translateX(-${hi*100}%)`;
        dots?.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i===hi));
      };
      const goHero=i=>{hi=((i%n)+n)%n;trk.classList.remove('dragging');syncHero();};
      const startHeroAuto=()=>{if(window._heroTimer)clearInterval(window._heroTimer);window._heroTimer=setInterval(()=>goHero(hi+1),6000);};
      const stopHeroAuto=()=>{if(window._heroTimer){clearInterval(window._heroTimer);window._heroTimer=null;}};
      prev?.addEventListener('click',()=>{goHero(hi-1);startHeroAuto();});
      next?.addEventListener('click',()=>{goHero(hi+1);startHeroAuto();});
      dots?.addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b){goHero(+b.dataset.i);startHeroAuto();}});
      car.addEventListener('pointerdown',e=>{
        if(e.button!==0||e.target.closest('a,button'))return;
        hDown=true;hDrag=false;hx0=e.clientX;hy0=e.clientY;hdx=0;stopHeroAuto();
      });
      car.addEventListener('pointermove',e=>{
        if(!hDown)return;
        const dx=e.clientX-hx0, dy=e.clientY-hy0;
        if(!hDrag&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){hDrag=true;trk.classList.add('dragging');try{car.setPointerCapture(e.pointerId);}catch(_){}}
        if(!hDrag)return;
        hdx=dx;
        trk.style.transform=`translateX(calc(-${hi*100}% + ${dx}px))`;
      });
      const endHero=e=>{
        if(!hDown)return;
        hDown=false;trk.classList.remove('dragging');
        if(hDrag){
          if(hdx<-40) hi=(hi+1)%n;
          else if(hdx>40) hi=(hi-1+n)%n;
          syncHero();
        }
        hDrag=false;hdx=0;startHeroAuto();
      };
      car.addEventListener('pointerup',endHero);
      car.addEventListener('pointercancel',()=>{hDown=false;hDrag=false;hdx=0;trk.classList.remove('dragging');syncHero();startHeroAuto();});
      car.addEventListener('mouseenter',stopHeroAuto);
      car.addEventListener('mouseleave',startHeroAuto);
      app.querySelector('#heroDispBtn')?.addEventListener('click',()=>document.getElementById('settingsBtn')?.click());
      app.querySelector('#pwaBanner')?.addEventListener('click',openPwaGuide);
      if(!isStandalone&&(new URLSearchParams(location.search).get('install')==='1'||location.hash==='#install')){
        requestAnimationFrame(()=>{
          app.querySelector('#pwaBanner')?.scrollIntoView({behavior:'smooth',block:'center'});
          openPwaGuide();
        });
      }
      if(window._heroKey)document.removeEventListener('keydown',window._heroKey);
      window._heroKey=e=>{
        if(!document.contains(car)||e.target.closest('input,textarea,select,[contenteditable]')||document.querySelector('.sheet.open,.dlg[open]'))return;
        if(e.key==='ArrowLeft'){e.preventDefault();goHero(hi-1);startHeroAuto();}
        else if(e.key==='ArrowRight'){e.preventDefault();goHero(hi+1);startHeroAuto();}
      };
      document.addEventListener('keydown',window._heroKey);
      syncHero();startHeroAuto();
    }
  }
  app.querySelectorAll('.kind-link[data-type-href]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();navTo(el.dataset.typeHref);}));
  app.querySelectorAll('.series-link[data-show-href]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();navTo(el.dataset.showHref);}));
  if(window._focusTimer){clearInterval(window._focusTimer);window._focusTimer=null;}
  const fr=app.querySelector('.focus-row.multi'); if(fr){ let cur=0; const go=i=>{i=((i%fr.children.length)+fr.children.length)%fr.children.length;const c=fr.children[i];fr.scrollTo({left:c.offsetLeft-fr.firstElementChild.offsetLeft,behavior:'smooth'})};
  app.querySelector('.focus-nav').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d)go(cur+ +b.dataset.d);else go(+b.dataset.i);startAuto()}); fr.addEventListener('scroll',()=>{const cards=[...fr.children];const x=fr.scrollLeft;let k=0;cards.forEach((c,i)=>{if(Math.abs(c.offsetLeft-fr.offsetLeft-x)<Math.abs(cards[k].offsetLeft-fr.offsetLeft-x))k=i});cur=k;app.querySelectorAll('.focus-dots span').forEach((d,i)=>d.classList.toggle('on',i===k));const ar=app.querySelectorAll('.fn-arrow');ar[0].disabled=k===0;ar[1].disabled=k===cards.length-1},{passive:true});
  const startAuto=()=>{if(window._focusTimer)clearInterval(window._focusTimer);window._focusTimer=setInterval(()=>go(cur+1),5000)};
  const stopAuto=()=>{if(window._focusTimer){clearInterval(window._focusTimer);window._focusTimer=null}};
  fr.addEventListener('mouseenter',stopAuto);fr.addEventListener('mouseleave',startAuto);fr.addEventListener('touchstart',stopAuto,{passive:true});fr.addEventListener('touchend',startAuto,{passive:true});
  startAuto(); }
  navTitle.textContent='';
}

function viewNotes(filter,bookmarksOnly){
  document.title=(bookmarksOnly?'我的收藏':'所有文章')+'｜KaiNotes';
  const items=allItems();
  const itemDate=i=>i.created_at||i.published_at;
  const itemTopic=i=>i.topic||((i.type==='social-digest'||i.type==='weekly'||i.type==='weekly-report')?'FINANCE':'OTHERS');
  const latestDay=items.map(i=>dayKey(itemDate(i))).sort().pop();
  const f=filter||'all';
  const shows=[...new Set(items.filter(i=>i.type==='podcast-notes'&&i.series).map(i=>i.series))];
  app.innerHTML=`<div class="home">
    <h1 class="large-title">${bookmarksOnly?'我的收藏':'所有文章'}</h1>
    <div class="bm-search-wrap"><input type="text" class="bm-search" id="bmSearch" placeholder="搜尋文章......"><button type="button" class="bm-clear" id="bmClear" hidden aria-label="清除搜尋">✕</button></div>
    <div class="filter-row">
      <div class="dd" id="typeDd"></div>
      <div class="dd" id="topicDd" hidden></div>
      ${shows.length?`<div class="dd" id="showDd"></div>`:''}
      <div class="dd" id="dateDd"></div>
      <div class="date-custom" id="dateCustom"><input type="hidden" id="dateFrom"><input type="hidden" id="dateTo"><button type="button" class="dd-btn date-range-btn" id="dateRangeBtn"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg><span id="dateRangeTxt">選擇日期範圍</span></button><div class="cal-pop" id="calPop" hidden></div></div>
      <button type="button" class="dd-btn filter-reset" id="filterResetBtn" hidden>重設</button>
    </div>
    <div id="homeList"></div>
    <div id="homeSentinel" style="height:24px"></div>
  </div>`;
  {const listEl=app.querySelector('#homeList'), sent=app.querySelector('#homeSentinel'), dcEl=app.querySelector('#dateCustom'), dFrom=app.querySelector('#dateFrom'), dTo=app.querySelector('#dateTo'), qEl=app.querySelector('#bmSearch'), qClr=app.querySelector('#bmClear');
   const stKey=bookmarksOnly?'kn_bm_state':'kn_notes_state';
   const saved=(()=>{try{return JSON.parse(sessionStorage.getItem(stKey)||'null')}catch(_){return null}})();
   const PAGE=50; let curList=[], rendered=0, io=null, dateRange=(saved&&saved.dateRange)||'all', selShow=(saved&&saved.show)||'', selTopic=(saved&&saved.topic)||'', q=(saved&&saved.q)||'';
   const urlParams=new URLSearchParams(location.search);
   if(urlParams.get('reset')==='1'){
     try{sessionStorage.removeItem(stKey);}catch(_){}
     homeFilter='all'; selShow=''; selTopic=''; dateRange='all'; q='';
     history.replaceState(null,'','/articles');
   }
   if(saved&&saved.type&&urlParams.get('reset')!=='1') homeFilter=saved.type;
   if(filter&&urlParams.get('type')) homeFilter=filter;
   if(qEl&&q){ qEl.value=q; if(qClr)qClr.hidden=false; }
   if(urlParams.get('date')){
     const d=urlParams.get('date');
     dateRange='custom'; if(dFrom)dFrom.value=d; if(dTo)dTo.value=d;
   }
   if(dFrom&&saved&&saved.dFrom&&!urlParams.get('date')) dFrom.value=saved.dFrom;
   if(dTo&&saved&&saved.dTo&&!urlParams.get('date')) dTo.value=saved.dTo;
   if(dcEl) dcEl.classList.toggle('on',dateRange==='custom');
   const drBtn=app.querySelector('#dateRangeBtn'), drTxt=app.querySelector('#dateRangeTxt'), calPop=app.querySelector('#calPop'), rstBtn=app.querySelector('#filterResetBtn');
   const syncDrTxt=()=>{
     if(!drTxt) return;
     const a=dFrom?dFrom.value:'', b=dTo?dTo.value:'';
     if(a&&b) drTxt.textContent=a===b?a.replace(/-/g,'/'):`${a.replace(/-/g,'/')} – ${b.replace(/-/g,'/')}`;
     else if(a) drTxt.textContent=`${a.replace(/-/g,'/')} – …`;
     else drTxt.textContent='選擇日期範圍';
   };
   const syncResetBtn=()=>{ if(rstBtn) rstBtn.hidden=!(homeFilter!=='all'||selTopic!==''||(selShow!==''&&!app.querySelector('#showDd')?.hidden)||dateRange!=='all'||q!==''); };
   syncDrTxt(); syncResetBtn();
   if(drBtn&&calPop){
     let calY, calM, pickA=dFrom?.value||'', pickB=dTo?.value||'';
     const baseD=pickA?new Date(pickA+'T00:00:00'):new Date();
     calY=baseD.getFullYear(); calM=baseD.getMonth();
     const todayStr=new Date().toLocaleDateString('en-CA');
     const renderCal=()=>{
       const first=new Date(calY,calM,1), startDow=first.getDay(), days=new Date(calY,calM+1,0).getDate();
       let cells='';
       for(let i=0;i<startDow;i++) cells+='<span></span>';
       for(let d=1;d<=days;d++){
         const ds=`${calY}-${String(calM+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
         const dis=ds>todayStr;
         const isEdge=(ds===pickA||ds===pickB);
         const inRng=(pickA&&pickB&&ds>pickA&&ds<pickB);
         cells+=`<button type="button" class="cal-d${isEdge?' edge':''}${inRng?' in-rng':''}" data-d="${ds}"${dis?' disabled':''}>${d}</button>`;
       }
       calPop.innerHTML=`<div class="cal-hd"><button type="button" data-cal="-1" aria-label="上個月">‹</button><b>${calY} 年 ${calM+1} 月</b><button type="button" data-cal="1" aria-label="下個月">›</button></div><div class="cal-wk"><span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span></div><div class="cal-grid">${cells}</div>`;
     };
     drBtn.addEventListener('click',e=>{e.stopPropagation();calPop.hidden=!calPop.hidden;if(!calPop.hidden){pickA=dFrom?.value||'';pickB=dTo?.value||'';renderCal();}});
     calPop.addEventListener('click',e=>{
       e.stopPropagation();
       const navB=e.target.closest('[data-cal]');
       if(navB){calM+=+navB.dataset.cal;if(calM<0){calM=11;calY--;}else if(calM>11){calM=0;calY++;}renderCal();return;}
       const db=e.target.closest('[data-d]');
       if(!db||db.disabled) return;
       const ds=db.dataset.d;
       if(!pickA||(pickA&&pickB)){pickA=ds;pickB='';renderCal();syncDrTxt();}
       else{
         if(ds<pickA){pickB=pickA;pickA=ds;}else pickB=ds;
         if(dFrom)dFrom.value=pickA;
         if(dTo)dTo.value=pickB;
         syncDrTxt(); calPop.hidden=true;
         saveState(); renderList(homeFilter);
       }
     });
     document.addEventListener('click',()=>{if(!calPop.hidden)calPop.hidden=true;});
   }
   if(rstBtn) rstBtn.addEventListener('click',()=>{
     try{sessionStorage.removeItem(stKey);}catch(_){}
     homeFilter='all'; selTopic=''; selShow=''; dateRange='all'; q='';
     if(dFrom)dFrom.value=''; if(dTo)dTo.value='';
     if(qEl)qEl.value=''; if(qClr)qClr.hidden=true;
     history.replaceState(null,'',bookmarksOnly?'/bookmarks':'/articles');
     viewNotes('all',bookmarksOnly);
   });
   const saveState=()=>{syncResetBtn();try{sessionStorage.setItem(stKey,JSON.stringify({q,type:homeFilter,topic:selTopic,show:selShow,dateRange,dFrom:dFrom?dFrom.value:'',dTo:dTo?dTo.value:''}))}catch(_){}};
   const mkDd=(el,opts,val,onChange)=>{
     if(!el) return;
     const chev='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
     const cur=opts.find(o=>o[0]===val)||opts[0];
     el.innerHTML=`<button type="button" class="dd-btn" aria-haspopup="listbox" aria-expanded="false"><span>${esc(cur[1])}</span>${chev}</button><div class="dd-menu" role="listbox">${opts.map(([v,l])=>`<button type="button" class="dd-item" role="option" data-v="${esc(v)}" aria-selected="${v===cur[0]}">${esc(l)}</button>`).join('')}</div>`;
     const btn=el.querySelector('.dd-btn'), menu=el.querySelector('.dd-menu');
     btn.addEventListener('click',e=>{e.stopPropagation();const o=el.classList.toggle('open');btn.setAttribute('aria-expanded',String(o));app.querySelectorAll('.dd.open').forEach(x=>{if(x!==el){x.classList.remove('open');x.querySelector('.dd-btn').setAttribute('aria-expanded','false');}});});
     menu.addEventListener('click',e=>{const it=e.target.closest('.dd-item');if(!it)return;const v=it.dataset.v;btn.querySelector('span').textContent=it.textContent;menu.querySelectorAll('.dd-item').forEach(x=>x.setAttribute('aria-selected',String(x===it)));el.classList.remove('open');btn.setAttribute('aria-expanded','false');onChange(v);});
   };
   document.addEventListener('click',()=>app.querySelectorAll('.dd.open').forEach(x=>{x.classList.remove('open');x.querySelector('.dd-btn').setAttribute('aria-expanded','false');}));
   const inRange=(d,r)=>{
     if(!d||r==='all') return true;
     const ds=d.slice(0,10);
     if(r==='custom'){ return (!dFrom.value||ds>=dFrom.value)&&(!dTo.value||ds<=dTo.value); }
     const ref=new Date((latestDay||new Date().toISOString().slice(0,10))+'T00:00:00');
     const dt=new Date(ds+'T00:00:00');
     if(r==='today') return dt.getTime()===ref.getTime();
     if(r==='yesterday') return dt.getTime()===ref.getTime()-86400000;
     if(r==='this-week'){ const ws=new Date(ref); ws.setDate(ref.getDate()-((ref.getDay()+6)%7)); return dt>=ws; }
     if(r==='2w'){ const c=new Date(ref); c.setDate(ref.getDate()-13); return dt>=c; }
     if(r==='this-month') return dt.getFullYear()===ref.getFullYear()&&dt.getMonth()===ref.getMonth();
     if(r==='last-month'){ const pm=new Date(ref.getFullYear(),ref.getMonth()-1,1); return dt.getFullYear()===pm.getFullYear()&&dt.getMonth()===pm.getMonth(); }
     if(r==='3m'){ const c=new Date(ref.getFullYear(),ref.getMonth()-3,ref.getDate()); return dt>=c; }
     return true;
   };
   const appendMore=()=>{
     if(rendered>=curList.length) return;
     const slice=curList.slice(rendered,rendered+PAGE); rendered+=slice.length;
     const gr={}; slice.forEach(i=>{const k=dayKey(itemDate(i)); if(k)(gr[k]=gr[k]||[]).push(i)});
     Object.entries(gr).forEach(([k,arr])=>{
       let grid=listEl.querySelector(`.home-grid[data-day="${k}"]`);
       if(!grid){ const h=document.createElement('h2'); h.className='day'; h.textContent=fmtDate(itemDate(arr[0]),false); grid=document.createElement('div'); grid.className='home-grid'; grid.dataset.day=k; listEl.append(h,grid); }
       grid.insertAdjacentHTML('beforeend',arr.map(i=>cardHTML(i)).join(''));
     });
     sent.style.display=rendered<curList.length?'block':'none';
   };
   const renderList=v=>{
     const sd=app.querySelector('#showDd'); if(sd) sd.style.display=(v==='podcast-notes')?'':'none';
     if(v!=='podcast-notes') selShow='';
     const bms=bookmarksOnly?new Set(getBookmarks()):null;
     const all=allItems();
     curList=all.filter(i=>{
       if(bms&&!bms.has(i.id)) return false;
       if(v!=='all'&&(v==='weekly'?(i.type!=='weekly'&&i.type!=='weekly-report'):i.type!==v)) return false;
       if(selTopic&&itemTopic(i)!==selTopic) return false;
      if(selShow&&v!=='social-digest'&&v!=='weekly-report'&&i.series!==selShow) return false;
       if(!inRange(dayKey(itemDate(i)),dateRange)) return false;
       if(q){ const hay=((i.title||'')+' '+(i.series||'')+' '+(i.host||'')+' '+(i.excerpt||'')+' '+(i._doc&&i._doc.html?i._doc.html.replace(/<[^>]+>/g,' '):'')).toLowerCase(); if(!hay.includes(q)) return false; }
       return true;
     }).sort((a,b)=>dateMs(itemDate(b))-dateMs(itemDate(a)));
     rendered=0; listEl.innerHTML='';
     if(!curList.length){ listEl.innerHTML=`<p class="sub" style="padding:18px 0">${bookmarksOnly?'目前沒有符合的收藏筆記':'目前沒有符合條件的筆記'}</p>`; sent.style.display='none'; return; }
     appendMore();
   };
   if(qEl) qEl.addEventListener('input',()=>{q=qEl.value.trim().toLowerCase();if(qClr)qClr.hidden=!qEl.value;saveState();renderList(homeFilter);});
   if(qClr) qClr.addEventListener('click',()=>{qEl.value='';q='';qClr.hidden=true;saveState();renderList(homeFilter);});
   const topicEl=app.querySelector('#topicDd');
  const syncTopicVis=()=>{if(topicEl) topicEl.hidden=false;};
  const rebuildShowDd=()=>{
    const sd=app.querySelector('#showDd'); if(!sd) return;
    const bms=bookmarksOnly?new Set(getBookmarks()):null;
    const filteredShows=[...new Set(allItems().filter(i=>i.type==='podcast-notes'&&i.series&&(!bms||bms.has(i.id))&&(!selTopic||itemTopic(i)===selTopic)).map(i=>i.series))];
    if(selShow&&!filteredShows.includes(selShow)) selShow='';
    mkDd(sd,[['','全部節目'],...filteredShows.map(s=>[s,s])],selShow,v=>{selShow=v;saveState();renderList(homeFilter);});
  };
  if(topicEl){
    const topicOpts=[['','全部主題'],...Object.entries(TOPICS).map(([k,v])=>[k,S.lang==='en'?v.en:v.zh])];
    mkDd(topicEl,topicOpts,selTopic,v=>{selTopic=v;rebuildShowDd();saveState();renderList(homeFilter);});
    syncTopicVis();
  }
  mkDd(app.querySelector('#typeDd'),L().filters.map(([v,l])=>[v,v==='all'?'全部類型':l]),homeFilter,v=>{homeFilter=v;syncTopicVis();rebuildShowDd();saveState();renderList(v);});
   rebuildShowDd();
   mkDd(app.querySelector('#dateDd'),[['all','全部時間'],['today','今日'],['yesterday','昨日'],['this-week','本週'],['this-month','本月'],['last-month','前月'],['custom','自訂區間']],dateRange,v=>{dateRange=v;dcEl.classList.toggle('on',v==='custom');saveState();renderList(homeFilter);});
   if(dFrom) dFrom.addEventListener('change',()=>{saveState();if(dateRange==='custom')renderList(homeFilter);});
   if(dTo) dTo.addEventListener('change',()=>{saveState();if(dateRange==='custom')renderList(homeFilter);});
   if('IntersectionObserver' in window){ io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))appendMore()},{rootMargin:'300px'}); io.observe(sent); }
   renderList(homeFilter);
  }
  const hc=app.querySelector('#hotChips'), hn=app.querySelector('#hotNav'); if(hc&&hn) bindHScroll(hc,hn,()=>Math.max(160,hc.clientWidth*.75));
  navTitle.textContent='';
}
let homeFilter='all';

function viewStock(code){
  const items=allItems().filter(i=>(i.tickers||[]).includes(code));
  const gl=isNonStock(code)?(GLOSSARY[code]||GLOSSARY[String(code).toUpperCase()]||{}):null;
  const gZh=gl?(gl.zh||''):'', gNat=gl?(gl.native||gl.en||gl.alias||''):'';
  const name=gl?(gZh&&gNat&&gZh.toLowerCase()!==gNat.toLowerCase()?`${gZh} ${gNat}`:(gZh||gNat||code)):TN(code);
  const marketLbl=gl?'專有名詞':(/^\d{4}$/.test(code)?L().tw:L().us);
  document.title=`${name} ${code}｜KaiNotes`;
  const full=items.find(i=>i._doc);
  let extraFor={};
  if(full){
    const secs=buildSections(prepDoc(full._doc));
    const rows=[];
    secs.forEach(s=>s.el.querySelectorAll('.card').forEach(card=>{
      const k=card.dataset.k; const lbl=card.querySelector('.lbl'); if(!lbl) return;
      const relHas=s.el.querySelector('.related')&&s.el.querySelector('.related').textContent.includes(code);
      card.querySelectorAll('li').forEach(li=>{ if(li.textContent.includes(code)||relHas) { const st=li.querySelector('strong'); rows.push({k,l:lbl.textContent,t:st?st.textContent.replace(/[：:]$/,''):li.textContent.slice(0,30)}) } });
    }));
    if(rows.length) extraFor[full.id]=`<div style="margin-top:12px;display:grid;gap:8px">${rows.slice(0,4).map(r=>`<div style="font-size:15px;line-height:1.5"><span class="lbl lbl-${r.k}" style="display:inline-block;font-size:13px;font-weight:600;border-radius:7px;padding:1px 8px;margin-right:8px">${esc(r.l)}</span>${esc(r.t)}</div>`).join('')}</div>`;
  }
  app.innerHTML=`<div class="home"><h1 class="large-title" translate="no">${esc(name)}</h1><p class="sub" translate="no">${esc(code)}　${marketLbl}　${L().mentioned(items.length)}</p>${gl&&gl.desc?`<p class="sub" style="margin-top:8px">${esc(gl.desc)}</p>`:''}
  <div class="home-grid" style="margin-top:24px">${items.map(i=>cardHTML(i,{extra:extraFor[i.id]||'',noTk:true})).join('')||`<p class="sub">${L().noMention}</p>`}</div></div>`;
  navTitle.textContent='';
}

function viewPodcasts(){
  const items=allItems().filter(i=>i.type==='podcast-notes');
  const shows=Object.keys(SHOWS).map(name=>{const eps=items.filter(i=>i.series===name).sort(cmpDate);return {name,eps}}).filter(x=>x.eps.length).sort((a,b)=>cmpDate(a.eps[0],b.eps[0]));
  document.title=`Podcast｜KaiNotes`;
  app.innerHTML=`<div class="home"><h1 class="large-title">Podcast</h1><p class="sub">${L().nShows(shows.length)}</p>
  <div class="ep-list">${shows.map(sh=>`<div class="ep show-row"><a class="ep-link" href="/podcast/${showSlug(sh.name)}">${coverTile(sh.name,sh.eps)}<span style="flex:1;min-width:0"><span class="ep-title" style="display:block;margin:0">${esc(sh.name)}</span><span class="ep-date" style="display:block">${esc(sh.eps[0].host)}　${L().nNotesLong(sh.eps.length)}</span><span class="ep-ex">${L().latest}${esc(sh.eps[0].title)}</span></span>${ICON.chev.replace('<svg','<svg class="chev"')}</a></div>`).join('')}</div></div>`;
  navTitle.textContent='';
}

function viewSocials(){
  const items=allItems().filter(i=>i.type==='social-digest');
  const names=[...new Set(items.map(i=>i.series||'社群財經焦點'))];
  const shows=names.map(name=>{const eps=items.filter(i=>(i.series||'社群財經焦點')===name).sort((a,b)=>String(b.published_at||'').localeCompare(String(a.published_at||'')));return {name,eps}}).filter(x=>x.eps.length).sort((a,b)=>String(b.eps[0].published_at||'').localeCompare(String(a.eps[0].published_at||'')));
  document.title=`${L().kinds['social-digest']}｜KaiNotes`;
  app.innerHTML=`<div class="home"><h1 class="large-title">${L().kinds['social-digest']}</h1><p class="sub">${L().nShows(shows.length)}</p>
  <div class="ep-list">${shows.map(sh=>`<div class="ep show-row"><a class="ep-link" href="/social/financial">${coverTile(sh.name,sh.eps)}<span style="flex:1;min-width:0"><span class="ep-title" style="display:block;margin:0">${esc(sh.name)}</span><span class="ep-date" style="display:block">${L().nNotesLong(sh.eps.length)}</span><span class="ep-ex">${L().latest}${esc(sh.eps[0].title)}</span></span>${ICON.chev.replace('<svg','<svg class="chev"')}</a></div>`).join('')}</div></div>`;
  navTitle.textContent='';
}

function viewWeeklies(){
  const items=allItems().filter(i=>i.type==='weekly'||i.type==='weekly-report');
  const names=[...new Set(items.map(i=>i.series||'財經週報'))];
  const shows=names.map(name=>{const eps=items.filter(i=>(i.series||'財經週報')===name).sort((a,b)=>String(b.published_at||'').localeCompare(String(a.published_at||'')));return {name,eps}}).filter(x=>x.eps.length).sort((a,b)=>String(b.eps[0].published_at||'').localeCompare(String(a.eps[0].published_at||'')));
  document.title=`${L().kinds['weekly']}｜KaiNotes`;
  app.innerHTML=`<div class="home"><h1 class="large-title">${L().kinds['weekly']}</h1><p class="sub">${L().nShows(shows.length)}</p>
  <div class="ep-list">${shows.map(sh=>`<div class="ep show-row"><a class="ep-link" href="/weekly/financial">${coverTile(sh.name,sh.eps)}<span style="flex:1;min-width:0"><span class="ep-title" style="display:block;margin:0">${esc(sh.name)}</span><span class="ep-date" style="display:block">${L().nNotesLong(sh.eps.length)}</span><span class="ep-ex">${L().latest}${esc(sh.eps[0].title)}</span></span>${ICON.chev.replace('<svg','<svg class="chev"')}</a></div>`).join('')}</div></div>`;
  navTitle.textContent='';
}

function viewShow(slug){
  const name=showNameFromSlug(slug); if(!name) return viewHome();
  const items=allItems().filter(i=>i.series===name).sort((a,b)=>String(b.published_at||'').localeCompare(String(a.published_at||'')));
  const host=items[0]&&items[0].host;
  document.title=`${name}｜KaiNotes`;
  app.innerHTML=`<div class="home"><h1 class="large-title">${esc(name)}</h1><p class="sub">${[host,L().nNotesLong(items.length)].filter(Boolean).map(esc).join('　')}</p>
  <div class="ep-list">${items.map(i=>{const ex=i.excerpt||(i._doc?firstSummary(i._doc):'');return `<div class="ep"><a class="ep-link" href="/article/${esc(i.id)}"><div class="ep-date">${fmtDate(i.published_at)}</div><div class="ep-title">${esc(i.title)}</div>${ex?`<div class="ep-ex">${esc(ex)}</div>`:''}</a>${i.source_url?`<a class="play" data-play-id="${esc(i.id)}" href="${esc(i.source_url)}" target="_blank" rel="noopener noreferrer" aria-label="${L().listenShort}: ${esc(i.title)}">${ICON.play}<span>${L().listenShort}</span></a>`:''}</div>`}).join('')}</div></div>`;
  app.querySelectorAll('.ep a.play[data-play-id]').forEach(a=>{
    const it=items.find(x=>x.id===a.dataset.playId);
    if(it&&it.source_url&&isAudioUrl(it.source_url)){
      a.addEventListener('click',e=>{e.preventDefault();KN_PLAYER.play(it.source_url,it.title,it.series||name,it.id);});
    }
  });
  KN_PLAYER.sync?.();
  navTitle.textContent='';
}

function prepDoc(doc){
  doc._titles={}; const t=document.createElement('div'); t.innerHTML=doc.html;
  t.querySelectorAll('h2').forEach(h=>{const m=h.textContent.match(/\{#([\w-]+)\}/); if(m) doc._titles[m[1]]=h.textContent.replace(m[0],'').trim()});
  return doc;
}

const isAudioUrl=u=>/\.(mp3|m4a|mp4|aac|ogg|wav|opus|flac)(?:[?#]|$)/i.test(String(u||'').trim());
const KN_PLAYER=(()=>{
  const box=document.getElementById('knPlayer'), aud=document.getElementById('knAudio'), bar=document.getElementById('knPlBar'), fab=document.getElementById('knPlFab'), fabIc=document.getElementById('knPlFabIc'), ring=document.getElementById('knPlRing');
  const playBtn=document.getElementById('knPlPlay'), backBtn=document.getElementById('knPlBack'), fwdBtn=document.getElementById('knPlFwd'), infoBtn=document.getElementById('knPlInfo');
  const minBtn=document.getElementById('knPlMin'), closeBtn=document.getElementById('knPlClose');
  const marq=document.getElementById('knPlMarq'), titleEl=document.getElementById('knPlTitle'), subEl=document.getElementById('knPlSub'), bgEl=document.getElementById('knPlBg');
  const rangeEl=document.getElementById('knPlRange'), rateBtn=document.getElementById('knPlRateBtn'), ratePop=document.getElementById('knPlRatePop'), rateEl=document.getElementById('knPlRate'), rateVal=document.getElementById('knPlRateVal');
  if(!box||!aud) return {play(){}};
  const fmtT=s=>{if(!isFinite(s)||s<0)return'0:00';s=Math.floor(s);const h=Math.floor(s/3600),m=Math.floor((s%3600)/60),sec=String(s%60).padStart(2,'0');return h?`${h}:${String(m).padStart(2,'0')}:${sec}`:`${m}:${sec}`;};
  const PLAY_SVG='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const PAUSE_SVG='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';
  let curSrc='', curArt='', curShow='', timeMode=store.get('tmode','rem');
  if(!['rem','cur','both'].includes(timeMode)) timeMode='rem';
  const loadShowRate=sh=>{
    let r=parseFloat(store.get('rate','1'))||1;
    try{const m=JSON.parse(store.get('rates','{}'));if(sh&&m[sh])r=parseFloat(m[sh])||r;}catch(_){}
    return Math.min(2,Math.max(0.5,Math.round(r*10)/10));
  };
  const saveShowRate=(sh,v)=>{
    store.set('rate',String(v));
    if(!sh)return;
    try{const m=JSON.parse(store.get('rates','{}'));m[sh]=v;store.set('rates',JSON.stringify(m));}catch(_){}
  };
  const applyRateUI=v=>{
    aud.playbackRate=v;
    if(rateEl){const pct=((v-0.5)/1.5)*100;rateEl.value=String(v);rateEl.style.background=`linear-gradient(90deg,var(--accent2) ${pct}%,var(--bg3) ${pct}%)`;}
    if(rateVal)rateVal.textContent=v.toFixed(1)+'×';
    if(rateBtn)rateBtn.textContent=v.toFixed(1)+'×';
  };
  applyRateUI(loadShowRate(''));
  const syncMarq=()=>{
    if(!marq||!titleEl) return;
    marq.classList.remove('scroll');
    marq.querySelector('.kn-pl-dup')?.remove();
    const w=marq.clientWidth, tw=titleEl.offsetWidth;
    if(w>0&&tw>w+2){
      const dup=document.createElement('b');
      dup.className='kn-pl-dup';dup.setAttribute('aria-hidden','true');dup.textContent=titleEl.textContent;
      marq.append(dup);
      marq.classList.add('scroll');
      marq.style.setProperty('--marq-dx',(-titleEl.offsetWidth)+'px');
    }
  };
  if(marq&&typeof ResizeObserver!=='undefined') new ResizeObserver(syncMarq).observe(marq);
  const setBtnIcon=(el,isPause)=>{
    if(!el)return;
    const next=isPause?'pause':'play';
    if(el.dataset.plState===next)return;
    el.dataset.plState=next;
    const svg=el.querySelector('svg');
    if(svg)svg.outerHTML=isPause?PAUSE_SVG:PLAY_SVG;
  };
  const syncUI=()=>{
    const paused=aud.paused, dur=aud.duration||0, cur=aud.currentTime||0, rt=aud.playbackRate||1;
    setBtnIcon(playBtn,!paused);
    document.querySelectorAll('#artPlayBtn, .ep a.play[data-play-id]').forEach(el=>{
      const active=curSrc&&el.getAttribute('href')===curSrc;
      setBtnIcon(el,!!(active&&!paused));
    });
    const canNav=!!(curArt&&location.pathname!=='/article/'+curArt);
    if(infoBtn){infoBtn.disabled=!canNav;infoBtn.style.cursor=canNav?'pointer':'default';}
    const rem=dur>0?`-${fmtT(Math.max(0,dur-cur))}`:'0:00';
    const curS=fmtT(cur);
    if(subEl){ subEl.style.cursor='pointer'; subEl.textContent=timeMode==='cur'?curS:(timeMode==='both'?`${curS} / ${rem}`:rem); }
    if(fabIc) fabIc.textContent=rem;
    const pct=dur>0?(cur/dur*100):0;
    if(backBtn) backBtn.disabled=(cur<=0.1);
    if(fwdBtn) fwdBtn.disabled=(dur>0&&cur>=dur-0.1);
    if(ring) ring.style.strokeDashoffset=String(166.5*(1-pct/100));
    if(rangeEl){if(!rangeEl.matches(':active'))rangeEl.value=String(pct);rangeEl.style.background=`linear-gradient(90deg,var(--accent2) ${pct}%,var(--bg3) ${pct}%)`;}
    if('mediaSession' in navigator&&dur>0&&navigator.mediaSession.setPositionState){
      try{navigator.mediaSession.setPositionState({duration:dur,playbackRate:rt,position:Math.min(dur,cur)});}catch(_){}
    }
  };
  aud.addEventListener('timeupdate',syncUI);
  aud.addEventListener('loadedmetadata',syncUI);
  aud.addEventListener('play',syncUI);
  aud.addEventListener('pause',syncUI);
  aud.addEventListener('ratechange',syncUI);
  playBtn?.addEventListener('click',()=>{aud.paused?aud.play().catch(()=>{}):aud.pause();});
  backBtn?.addEventListener('click',()=>{aud.currentTime=Math.max(0,(aud.currentTime||0)-10);syncUI();});
  fwdBtn?.addEventListener('click',()=>{aud.currentTime=Math.min(aud.duration||Infinity,(aud.currentTime||0)+10);syncUI();});
  subEl?.addEventListener('click',()=>{
    const order=['rem','cur','both'];
    timeMode=order[(order.indexOf(timeMode)+1)%order.length];
    store.set('tmode',timeMode);
    syncUI();
  });
  infoBtn?.addEventListener('click',()=>{if(curArt&&location.pathname!=='/article/'+curArt)navTo('/article/'+curArt);});
  const applyFabPos=()=>{
    if(!box.classList.contains('is-min')){box.style.left='';box.style.right='';box.style.top='';box.style.bottom='';return;}
    avoidObstacles();
  };
  const avoidObstacles=()=>{
    if(!box.classList.contains('is-min'))return;
    const tabPad=(document.body.classList.contains('has-tabbar')&&innerWidth<760)?68:20;
    const btEl=document.querySelector('button[aria-label="回到頂端"]');
    const btOn=btEl&&btEl.style.display!=='none';
    const admEl=document.getElementById('adminBtn');
    const admOn=admEl&&!admEl.hidden;
    let p=null;
    try{p=JSON.parse(store.get('fab_pos','null'));}catch(_){}
    if(!p||!p.edge){
      box.style.left='';box.style.top='';
      box.style.bottom=`calc(${tabPad}px + env(safe-area-inset-bottom,0px))`;
      box.style.right=btOn?'74px':'20px';
      return;
    }
    let x=12, y=innerHeight-tabPad-56;
    if(p.edge==='left'){x=12;y=Math.round((p.yr??0.8)*(innerHeight-120));if(admOn&&y+56>innerHeight-tabPad-44-8)y=innerHeight-tabPad-108;}
    else if(p.edge==='right'){x=innerWidth-68;y=Math.round((p.yr??0.8)*(innerHeight-120));if(btOn&&y+56>innerHeight-tabPad-44-8)y=innerHeight-tabPad-108;}
    else{x=Math.round((p.xr??0.8)*(innerWidth-68));y=innerHeight-tabPad-56;if(admOn&&x<74)x=74;if(btOn&&x+56>innerWidth-66)x=innerWidth-124;}
    x=Math.max(12,Math.min(innerWidth-68,x));
    y=Math.max(64,Math.min(innerHeight-tabPad-56,y));
    box.style.left=x+'px';box.style.top=y+'px';box.style.right='auto';box.style.bottom='auto';
  };
  window._knAvoidFab=avoidObstacles;
  let minAnimId=0;
  const doMinimize=()=>{
    if(box.classList.contains('is-min'))return;
    const aid=++minAnimId, curTf=box.style.transform;
    if(ratePop)ratePop.hidden=true;
    box.style.transition='none';
    box.classList.add('is-min');box.style.transform='';if(bar)bar.hidden=true;if(fab)fab.hidden=false;applyFabPos();
    const fr=box.getBoundingClientRect();
    box.classList.remove('is-min');box.style.left='';box.style.top='';box.style.right='';box.style.bottom='';
    if(bar)bar.hidden=false;if(fab)fab.hidden=true;
    const er=box.getBoundingClientRect();
    if(curTf)box.style.transform=curTf;
    box.offsetHeight;
    const dx=(fr.left+fr.width/2)-(er.left+er.width/2), dy=(fr.top+fr.height/2)-(er.top+er.height/2);
    box.style.transition='';
    box.style.transform=`translate(${dx}px,${dy}px) scale(0.22)`;
    box.style.opacity='0.2';
    setTimeout(()=>{
      if(aid!==minAnimId)return;
      box.style.transition='none';
      box.classList.add('is-min');box.style.transform='';box.style.opacity='';
      if(bar)bar.hidden=true;if(fab)fab.hidden=false;applyFabPos();
      box.offsetHeight;
      box.style.transition='';
      if(window.syncFabObstacles)requestAnimationFrame(window.syncFabObstacles);
    },260);
  };
  minBtn?.addEventListener('click',doMinimize);
  if(bar){
    let sDown=false, sDrag=false, sDragged=false, sx=0, sy=0;
    bar.addEventListener('pointerdown',e=>{
      if(e.button!==0||e.target.closest('input')||(e.target.closest('button')&&!e.target.closest('#knPlInfo')))return;
      sDown=true;sDrag=false;sDragged=false;sx=e.clientX;sy=e.clientY;
    });
    bar.addEventListener('pointermove',e=>{
      if(!sDown)return;
      const dy=e.clientY-sy, dx=e.clientX-sx;
      if(!sDrag&&dy>6&&dy>Math.abs(dx)){sDrag=true;sDragged=true;box.classList.add('dragging');try{bar.setPointerCapture(e.pointerId);}catch(_){}}
      if(!sDrag)return;
      box.style.transform=`translateY(${Math.max(0,Math.min(120,dy))}px)`;
    });
    const endSwipe=e=>{
      if(!sDown)return;
      const dy=e.clientY-sy;
      sDown=false;box.classList.remove('dragging');
      if(sDrag){
        if(dy>36) doMinimize();
        else box.style.transform='';
      }
      sDrag=false;
      setTimeout(()=>{sDragged=false;},0);
    };
    bar.addEventListener('pointerup',endSwipe);
    bar.addEventListener('pointercancel',()=>{sDown=false;sDrag=false;sDragged=false;box.classList.remove('dragging');box.style.transform='';});
    bar.addEventListener('touchmove',e=>{if(sDown)e.preventDefault();},{passive:false});
    bar.addEventListener('click',e=>{if(sDragged){e.preventDefault();e.stopPropagation();sDragged=false;}},true);
  }
  let fabDown=false, fabDrag=false, fabSx=0, fabSy=0, fabBx=0, fabBy=0;
  fab?.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    const r=box.getBoundingClientRect();
    fabDown=true;fabDrag=false;fabSx=e.clientX;fabSy=e.clientY;fabBx=r.left;fabBy=r.top;
  });
  fab?.addEventListener('pointermove',e=>{
    if(!fabDown)return;
    const dx=e.clientX-fabSx, dy=e.clientY-fabSy;
    if(!fabDrag&&Math.hypot(dx,dy)>6){fabDrag=true;box.classList.add('dragging');try{fab.setPointerCapture(e.pointerId);}catch(_){}}
    if(!fabDrag)return;
    const minB=document.body.classList.contains('has-tabbar')?122:72;
    const x=Math.max(12,Math.min(innerWidth-68,fabBx+dx));
    const y=Math.max(64,Math.min(innerHeight-minB,fabBy+dy));
    box.style.left=x+'px';box.style.top=y+'px';box.style.right='auto';box.style.bottom='auto';
  });
  const endFab=()=>{
    if(!fabDown)return;
    fabDown=false;box.classList.remove('dragging');
    if(fabDrag){
      const r=box.getBoundingClientRect();
      const tabPad=(document.body.classList.contains('has-tabbar')&&innerWidth<760)?68:20;
      const dLeft=r.left, dRight=innerWidth-r.right, dBot=innerHeight-tabPad-r.bottom;
      let pos;
      if(dBot<=dLeft&&dBot<=dRight) pos={edge:'bottom',xr:Math.max(0,Math.min(1,r.left/Math.max(1,innerWidth-70)))};
      else if(dLeft<dRight) pos={edge:'left',yr:Math.max(0,Math.min(1,r.top/Math.max(1,innerHeight-120)))};
      else pos={edge:'right',yr:Math.max(0,Math.min(1,r.top/Math.max(1,innerHeight-120)))};
      store.set('fab_pos',JSON.stringify(pos));
      avoidObstacles();
    }else{
      ++minAnimId;
      const fr=box.getBoundingClientRect();
      box.classList.remove('is-min');box.style.left='';box.style.top='';box.style.right='';box.style.bottom='';
      if(bar)bar.hidden=false;if(fab)fab.hidden=true;
      const er=box.getBoundingClientRect();
      const dx=(fr.left+fr.width/2)-(er.left+er.width/2), dy=(fr.top+fr.height/2)-(er.top+er.height/2);
      box.style.transition='none';box.style.transform=`translate(${dx}px,${dy}px) scale(0.25)`;box.style.opacity='0.35';
      box.offsetHeight;
      box.style.transition='';box.style.transform='';box.style.opacity='';
      requestAnimationFrame(syncMarq);
    }
    fabDrag=false;
    if(window.syncFabObstacles)requestAnimationFrame(window.syncFabObstacles);
  };
  fab?.addEventListener('pointerup',endFab);
  fab?.addEventListener('pointercancel',endFab);
  closeBtn?.addEventListener('click',()=>{aud.pause();box.hidden=true;if(ratePop)ratePop.hidden=true;curSrc='';curArt='';curShow='';syncUI();if(window.syncFabObstacles)requestAnimationFrame(window.syncFabObstacles);});
  rateBtn?.addEventListener('click',e=>{e.stopPropagation();if(ratePop){ratePop.hidden=!ratePop.hidden;if(!ratePop.hidden){const r=box.getBoundingClientRect();ratePop.style.left=r.left+'px';ratePop.style.bottom=(innerHeight-r.top+8)+'px';}}});
  ratePop?.addEventListener('click',e=>e.stopPropagation());
  document.addEventListener('click',()=>{if(ratePop&&!ratePop.hidden)ratePop.hidden=true;});
  rangeEl?.addEventListener('input',()=>{const d=aud.duration||0;if(d>0)aud.currentTime=(+rangeEl.value/100)*d;syncUI();});
  rateEl?.addEventListener('input',()=>{const v=Math.round((parseFloat(rateEl.value)||1)*10)/10;applyRateUI(v);saveShowRate(curShow,v);syncUI();});
  addEventListener('resize',syncMarq);
  if('mediaSession' in navigator){
    navigator.mediaSession.setActionHandler('play',()=>aud.play().catch(()=>{}));
    navigator.mediaSession.setActionHandler('pause',()=>aud.pause());
    navigator.mediaSession.setActionHandler('seekbackward',d=>{aud.currentTime=Math.max(0,(aud.currentTime||0)-(d.seekOffset||10));syncUI();});
    navigator.mediaSession.setActionHandler('seekforward',d=>{aud.currentTime=Math.min(aud.duration||Infinity,(aud.currentTime||0)+(d.seekOffset||10));syncUI();});
    navigator.mediaSession.setActionHandler('seekto',d=>{if(isFinite(d.seekTime))aud.currentTime=d.seekTime;syncUI();});
  }
  return {
    play(src,title,artist,artId){
      ++minAnimId;
      box.hidden=false; box.classList.remove('is-min'); box.style.left=''; box.style.top=''; box.style.right=''; box.style.bottom=''; box.style.transform=''; box.style.opacity='';
      if(bar)bar.hidden=false; if(fab)fab.hidden=true;
      if(window.syncFabObstacles)requestAnimationFrame(window.syncFabObstacles);
      if(artId) curArt=artId; else if(curArtId) curArt=curArtId;
      if(artist) curShow=artist;
      if(curSrc===src){aud.paused?aud.play().catch(()=>{}):aud.pause();return;}
      curSrc=src; aud.src=src; applyRateUI(loadShowRate(curShow));
      if(titleEl) titleEl.textContent=title||'Podcast';
      requestAnimationFrame(syncMarq);
      if('mediaSession' in navigator){
        try{navigator.mediaSession.metadata=new MediaMetadata({title:title||'Podcast',artist:artist||'KaiNotes'});}catch(_){}
      }
      aud.play().catch(()=>{toast('無法播放此音檔');});
      syncUI();
    },
    sync:syncUI
  };
})();
window.KN_PLAYER=KN_PLAYER;
function viewArticle(id){
  const it=LIST.find(x=>x.id===id); if(!it) return viewHome();
  trackEvent('view',id);
  if(!it.full&&!MD_CACHE[id]&&!EDITS[id]) return viewStub(loc(it));
  const doc=prepDoc(parseDoc(id)); const fm=doc.fm; const T=L();
  document.title=`${fm.title}｜KaiNotes`;
  const sections=buildSections(doc);
  sections.forEach(s=>tickerize(s.el,fm.tickers));
  const effCut=S.admin?S.cut:(it.free_until||S.cut);
  let cutIdx=sections.length;
  if(effCut==='locked'){ cutIdx=0; }
  else if(effCut==='key-data'){
    const i=sections.findIndex(s=>s.kind==='keydata');
    if(i>=0) cutIdx=i+1;
    else { const j=sections.findIndex(s=>s.kind==='summary'); cutIdx=j>=0?j+1:0; }
  } else if(effCut==='summary'){
    const j=sections.findIndex(s=>s.kind==='summary');
    cutIdx=j>=0?j+1:0;
  }
  const locked=(S.admin?S.member==='guest':(!api.on()&&S.member!=='member'))&&cutIdx<sections.length;
  app.innerHTML=`<div class="article"><article class="col" lang="${T.lang}" id="art">
    <header class="a-head">
      <a class="kind-pill" href="/type/${fm.type==='podcast-notes'?'podcast':fm.type==='social-digest'?'social':(fm.type==='weekly'||fm.type==='weekly-report')?'weekly':fm.type}">${T.kinds[fm.type]}</a>
      <h1 class="a-title">${esc(fm.title)}</h1>
      <div class="a-src"><div class="a-src-l"><p class="a-series"><a href="${seriesPath(fm.series,fm.type)}">${esc(fm.series)}</a></p>
      <p class="a-meta">${fm.host?`<span>${esc(fm.host)}</span>`:''}<span>${fmtDate(fm.published_at)}</span></p></div>
      <div class="a-src-acts">${(!api.on()||S.member==='member')?`<button class="share-btn${isBookmarked(id)?' bm-on':''}" id="bmBtn" aria-label="收藏" title="收藏" aria-pressed="${isBookmarked(id)}"><svg viewBox="0 0 24 24" fill="${isBookmarked(id)?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg></button>`:''}
      <button class="share-btn" id="shareBtn" aria-label="分享" title="分享">${ICON.share}</button>
      ${(!api.on()||S.admin)?`<button class="share-btn art-edit-dot" id="artEditBtn" aria-label="編輯與勘誤" title="編輯與勘誤"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button>`:''}
      ${fm.source_url?`<a class="play" id="artPlayBtn" href="${esc(fm.source_url)}" target="_blank" rel="noopener noreferrer" aria-label="${T.listen}" title="${T.listen}">${ICON.play}<span>${T.listen}</span></a>`:''}</div></div>
      ${(()=>{const vt=(fm.tickers||[]).filter(t=>!isNonStock(t));return vt.length?`<button class="tk-card" id="quoteBtn" aria-label="${T.quotesAria}"><span class="tk-card-l"><span class="tk-card-t">${T.quotes}</span><span class="tk-card-s" translate="no">${vt.map(t=>esc(TN(t))).join(T.pJoin)}</span></span><span class="tk-card-n">${T.nTk(vt.length)}</span>${ICON.chev}</button>`:''})()}
      <details class="toc-inline"><summary><span class="ti-t">${T.sections}</span><small>${T.nSec(sections.length)}</small>${ICON.chev}</summary><ul class="toc-list" id="tocInline"></ul></details>
    </header>
    <div class="body" id="body"></div>
    <footer class="a-foot" id="foot"></footer>
  </article><nav class="toc" aria-label="${T.toc}"><h4>${T.toc}</h4><ul class="toc-list" id="tocList"></ul></nav></div>`;
  const body=app.querySelector('#body');
  sections.forEach((s,i)=>{
    if(!locked||i<cutIdx){ body.append(s.el); return; }
    if(i===cutIdx){
      const prev=document.createElement('section'); prev.id=s.id; prev.innerHTML=`<h2>${esc(s.title)}</h2>`;
      const fade=document.createElement('div'); fade.className='paywall-fade';
      const intro=s.el.querySelector('.intro')||s.el.querySelector('.card')||s.el.children[1]; if(intro) fade.append(intro.cloneNode(true));
      prev.append(fade); body.append(prev);
      const rest=sections.slice(cutIdx);
      const topics=rest.filter(x=>x.kind==='topic'); const sum=k=>topics.reduce((a,x)=>a+(x.counts[k]||0),0);
      const parts=[]; if(topics.length) parts.push(T.pTopics(topics.length,['bull','bear','neutral','split'].filter(k=>sum(k)).map(k=>T.pPoint(T.view[k],sum(k))).join(T.pJoin)));
      const ch=rest.reduce((a,x)=>a+x.charts,0); if(ch) parts.push(T.pCharts(ch));
      const st=rest.find(x=>x.kind==='strategy'); if(st) parts.push(T.pStrategy(st.counts.items));
      const q=rest.find(x=>x.kind==='questions'); if(q) parts.push(T.pQuestions(q.counts.items));
      const pw=document.createElement('div'); pw.className='paywall'; pw.id='paywall';
      pw.innerHTML=`<h3>${T.pwTitle}</h3><p>${esc(T.pwBody(parts))}</p><ul class="locked-list">${rest.map(x=>`<li>${ICON.lock}${esc(x.title)}</li>`).join('')}</ul><button class="cap cap-accent" id="pwLogin">${T.pwLogin}</button>`;
      body.append(pw);
    }
  });
  if((it._gated||doc._gated)&&!body.querySelector('#paywall')){
    const li=it._lockedInfo||[];
    if(li.length){
      const first=li[0];
      const prev=document.createElement('section'); prev.innerHTML=`<h2>${esc(first.title)}</h2>`;
      if(first.preview){const fade=document.createElement('div');fade.className='paywall-fade';fade.innerHTML=`<p>${esc(first.preview)}…</p>`;prev.append(fade);}
      body.append(prev);
      const topics=li.filter(x=>x.kind==='topic'); const sum=k=>topics.reduce((a,x)=>a+(x[k]||0),0);
      const parts=[]; if(topics.length) parts.push(T.pTopics(topics.length,['bull','bear','neutral','split'].filter(k=>sum(k)).map(k=>T.pPoint(T.view[k],sum(k))).join(T.pJoin)));
      const st=li.find(x=>x.kind==='strategy'); if(st&&st.items) parts.push(T.pStrategy(st.items));
      const rv=li.find(x=>x.kind==='review'); if(rv&&rv.items) parts.push(T.pQuestions(rv.items));
      const pw=document.createElement('div'); pw.className='paywall'; pw.id='paywall';
      pw.innerHTML=`<h3>${T.pwTitle}</h3><p>${parts.length?esc(T.pwBody(parts)):'登入後即可閱讀本篇完整內容並管理個人收藏。'}</p><ul class="locked-list">${li.map(x=>`<li>${ICON.lock}${esc(x.title)}</li>`).join('')}</ul><button class="cap cap-accent" id="pwLogin">${T.pwLogin}</button>`;
      body.append(pw);
    }else{
      const pw=document.createElement('div'); pw.className='paywall'; pw.id='paywall';
      pw.innerHTML=`<h3>${T.pwTitle}</h3><p>免費訪客每日可完整閱讀 3 篇筆記，登入後即可閱讀本篇完整內容並管理個人收藏。</p><button class="cap cap-accent" id="pwLogin">${T.pwLogin}</button>`;
      body.append(pw);
    }
  }
  const showQuota=!it._gated&&!doc._gated&&!body.querySelector('#paywall')&&(it._guestQuota||(S.member==='newip'?{used:1,limit:3,remaining:2}:null));
  if(showQuota){
    const q=showQuota;
    const gq=document.createElement('div'); gq.className='card'; gq.style.cssText='margin-top:24px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap';
    gq.innerHTML=`<div style="font-size:14px;color:var(--ink2)">目前還能完整閱讀 <strong style="color:var(--lav-ink)">${q.remaining}</strong> 篇，登入 KaiNotes 以完整閱讀所有文章</div><button class="cap cap-accent" id="gqLoginBtn" type="button">登入 / 註冊 KaiNotes</button>`;
    body.append(gq);
    gq.querySelector('#gqLoginBtn').onclick=()=>openLoginModal();
  }
  const recs=recommend(it,fm);
  app.querySelector('#foot').innerHTML=`<p class="disclaimer">${T.disclaimer}</p>${recs.length?`<div class="rec-head"><h2>${T.sameShow}</h2><div class="rec-nav" hidden><button class="fn-arrow" data-d="-1" aria-label="往前" disabled>${ICON.chev}</button><button class="fn-arrow" data-d="1" aria-label="往後">${ICON.chev}</button></div></div><div class="rec-row">${recs.map(r=>`<a class="rec" href="/article/${esc(r.it.id)}"><span class="kind">${T.kinds[r.it.type]}${r.next?` · ${T.nextEp}`:r.prev?` · ${T.prevEp}`:''}</span><span class="rec-t">${esc(r.it.title)}</span>${(()=>{const ex=r.it.excerpt||(r.it._doc?firstSummary(r.it._doc):'');const t=twoSentences(ex);return t?`<span class="rec-x">${esc(t)}</span>`:''})()}<span class="rec-m">${r.it.series?esc(r.it.series)+' · '+fmtDate(r.it.published_at,false):esc(r.it.coverage||fmtDate(r.it.published_at,false))}</span></a>`).join('')}</div>`:''}`;
  const rr=app.querySelector('.rec-row'); if(rr) bindRecRow(rr, app.querySelector('.rec-nav'));
  const artPlay=app.querySelector('#artPlayBtn');
  if(artPlay&&fm.source_url&&isAudioUrl(fm.source_url)){
    artPlay.addEventListener('click',e=>{e.preventDefault();KN_PLAYER.play(fm.source_url,fm.title,fm.series,id);});
  }
  KN_PLAYER.sync?.();
  const qb=app.querySelector('#quoteBtn');if(qb)qb.addEventListener('click',()=>openQuotes(fm.tickers));
  app.querySelector('#bmBtn')?.addEventListener('click',function(){const on=toggleBookmark(id);this.setAttribute('aria-pressed',String(on));this.classList.toggle('bm-on',on);this.querySelector('svg').setAttribute('fill',on?'currentColor':'none');toast(on?'已加入收藏':'已取消收藏');});
  app.querySelector('#shareBtn').addEventListener('click',()=>openShare(fm.title,api.shareUrl(id),{kind:T.kinds[fm.type],series:fm.series,date:fmtDate(fm.published_at,false)}));
  curArtId=id; syncEditBadges();
  const eb=app.querySelector('#artEditBtn'); if(eb) eb.addEventListener('click',()=>openEditor(id,'edit'));
  const tocItems=sections.map((s,i)=>{const isLocked=locked&&i>=cutIdx;const c=s.counts;const tags=s.kind==='topic'&&!isLocked?['bull','bear','neutral','split'].filter(k=>c[k]).map(k=>`<span class="vt vt-${k}">${ICON[k]||''}${T.view[k]} ${c[k]}</span>`).join(''):'';return `<li><a href="#${s.id}" data-jump="${isLocked&&i>cutIdx?'paywall':s.id}" data-sec="${s.id}"><span>${esc(s.title)}</span>${isLocked?ICON.lock:''}</a>${tags?`<div class="toc-tags">${tags}</div>`:''}</li>`}).join('');
  app.querySelector('#tocList').innerHTML=tocItems; document.getElementById('tocSheetList').innerHTML=tocItems;
  app.querySelector('#tocInline').innerHTML=tocItems;
  const pwLogin=app.querySelector('#pwLogin'); if(pwLogin){pwLogin.onclick=()=>openLoginModal();}
  spyTitles={}; sections.forEach(x=>spyTitles[x.id]=x.title);
  navTitle.innerHTML='';
  mountCharts(doc,body);
  setupScrollSpy(sections.filter((s,i)=>!locked||i<=cutIdx).map(s=>s.id));
}

function twoSentences(t){ if(!t) return ''; const s=String(t).replace(/https?:\/\/\S+/g,'').trim(); const parts=s.split(/(?<=[。！？!?])(?![)）」』"])|(?<=[.!?])\s+(?=[A-Z\u4e00-\u9fff])/).filter(x=>x.trim()); let out=parts.slice(0,2).join(S.lang==='en'?' ':'').trim(); if(out.length<16&&parts.length>2) out=parts.slice(0,3).join(S.lang==='en'?' ':'').trim(); return out||s.slice(0,140); }
function recommend(it,fm){
  return LIST.filter(x=>x.id!==it.id).map(loc).sort((a,b)=>String(b.published_at).localeCompare(String(a.published_at))).slice(0,10).map(x=>({it:x}));
}
function viewStub(it){
  const T=L();
  document.title=`${it.title}｜KaiNotes`;
  app.innerHTML=`<div class="article"><article class="col" lang="${T.lang}"><header class="a-head"><a class="kind-pill" href="/type/${it.type==='podcast-notes'?'podcast':it.type==='social-digest'?'social':(it.type==='weekly'||it.type==='weekly-report')?'weekly':it.type}">${T.kinds[it.type]}</a><h1 class="a-title">${esc(it.title||T.types[it.type])}</h1>${it.series?`<p class="a-series"><a href="${seriesPath(it.series,it.type)}">${esc(it.series)}</a></p><p class="a-meta">${it.host?`<span>${esc(it.host)}</span>`:''}<span>${fmtDate(it.published_at)}</span></p>`:`<p class="a-meta"><span>${esc(it.coverage)}</span></p>`}</header>
  <section id="summary"><h2>${T.summary}</h2><div class="summary"><p style="margin:0 0 16px;line-height:1.75">${esc(it.excerpt)}</p></div></section>
  <div class="paywall" style="margin-top:20px"><h3>${T.stubTitle}</h3><p>${T.stubBody}</p><a class="cap cap-accent" href="/article/yu-20261202">${T.stubCta}</a></div></article></div>`;
  navTitle.textContent=it.title;
}

/* ---------- scroll: nav state, progress, toc highlight ---------- */
let spyIds=[], spyTitles={};
function setupScrollSpy(ids){spyIds=ids;onScroll()}
let _lastSy=0;
function onScroll(){
  const nav=document.getElementById('nav'); nav.classList.toggle('scrolled',scrollY>4);
  const art=document.getElementById('art'); const prog=document.getElementById('progress');
  if(art){ const h=art.querySelector('.a-title'); const secOn=!!(h&&h.getBoundingClientRect().bottom<56); navTitle.classList.toggle('on',secOn); nav.classList.toggle('sec-on',secOn);
    if(innerWidth<760&&!_restoring){
      if(scrollY>120&&scrollY-_lastSy>14) nav.classList.add('nav-hide');
      else if(_lastSy-scrollY>8||scrollY<=80) nav.classList.remove('nav-hide');
    }else nav.classList.remove('nav-hide');
    _lastSy=scrollY;
    const r=art.getBoundingClientRect(); const p=Math.min(1,Math.max(0,(-r.top)/Math.max(1,r.height-innerHeight))); prog.style.width=(p*100)+'%';
    let cur=spyIds[0]; spyIds.forEach(id=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<120)cur=id});
    document.querySelectorAll('.toc-list a[data-sec]').forEach(a=>a.classList.toggle('cur',a.dataset.sec===cur));
    const lbl=spyTitles[cur]||''; if(navTitle.dataset.cur!==lbl){ navTitle.dataset.cur=lbl; navTitle.innerHTML=lbl?`<span>${esc(lbl)}</span>${ICON.chev}`:''; navTitle.setAttribute('aria-label',`${L().toc}: ${lbl}`); }
  } else { navTitle.classList.remove('on'); nav.classList.remove('sec-on','nav-hide'); prog.style.width='0'; _lastSy=scrollY; }
}
addEventListener('scroll',onScroll,{passive:true});
document.addEventListener('click',e=>{
  const sl=e.target.closest('[data-sec-link]');
  if(sl){
    const sid=sl.dataset.secLink, secEl=document.getElementById(sid);
    if(secEl) secEl.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
    const base=curArtId?`${location.origin}/${curArtId}`:(KN_API.canonical?`${KN_API.canonical}${location.pathname}`:location.href.split('#')[0]);
    navigator.clipboard?.writeText(`${base}#${sid}`).then(()=>toast('已複製段落連結')).catch(()=>toast('已定位到該段落'));
    return;
  }
  const a=e.target.closest('[data-jump]'); if(!a) return; e.preventDefault();
  const el=document.getElementById(a.dataset.jump); hideSheet();
  if(el){ const fold=el.closest('details')||el.querySelector(':scope > details.fold'); if(fold&&!fold.open) fold.open=true; }
  if(el){ el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); }
});

/* ---------- router ---------- */
function renderSkeleton(){
  if(curRoute()!=='home'){
    app.innerHTML=`<div class="home"><div class="kn-skel" style="width:140px;height:34px;border-radius:10px;margin:12px 0 18px"></div><div class="kn-skel" style="height:44px;border-radius:14px;margin-bottom:16px"></div><div style="display:grid;gap:12px"><div class="kn-skel" style="height:120px;border-radius:16px"></div><div class="kn-skel" style="height:120px;border-radius:16px"></div><div class="kn-skel" style="height:120px;border-radius:16px"></div></div></div>`;
    return;
  }
  app.innerHTML=`<div class="home">
    <section class="hero-banner" style="background-image:url('${api.on()?'/wp-content/plugins/kainotes-core/frontend/brand/hero-bg.jpg':'brand/hero-bg.jpg'}')" aria-label="KaiNotes 產品介紹"><div class="hero-carousel"><div class="hero-slide"><div class="hero-intro">
      <div class="kn-skel" style="width:80px;height:80px;border-radius:22px"></div>
      <div class="kn-skel" style="width:180px;height:44px;border-radius:12px"></div>
      <div class="kn-skel" style="width:200px;height:22px;border-radius:8px"></div>
    </div></div></div></section>
    <div class="focus-head"><h2 class="large-title">${L().today}</h2></div>
    <div class="focus-row multi"><div class="kn-skel focus-card" style="height:210px"></div><div class="kn-skel focus-card" style="height:210px"></div><div class="kn-skel focus-card" style="height:210px"></div></div>
  </div>`;
}
function renderNoteSkeleton(id){
  const T=L(), it=LIST.find(x=>x.id===id);
  const headHtml=it
    ?`<header class="a-head">
      <a class="kind-pill" href="/type/${it.type==='podcast-notes'?'podcast':it.type==='social-digest'?'social':(it.type==='weekly'||it.type==='weekly-report')?'weekly':it.type}">${T.kinds[it.type]}</a>
      <h1 class="a-title">${esc(it.title)}</h1>
      <div class="a-src"><div class="a-src-l"><p class="a-series"><a href="#show-${showSlug(it.series)}">${esc(it.series)}</a></p>
      <p class="a-meta">${it.host?`<span>${esc(it.host)}</span>`:''}<span>${fmtDate(it.published_at)}</span></p></div></div>
      ${(it.tickers||[]).length?`<div class="tk-card" aria-hidden="true"><span class="tk-card-l"><span class="tk-card-t">${T.quotes}</span><span class="tk-card-s">${it.tickers.map(t=>esc(TN(t))).join(T.pJoin)}</span></span><span class="tk-card-n">${T.nTk(it.tickers.length)}</span></div>`:''}
      <div class="toc-inline" aria-hidden="true"><div style="display:flex;align-items:center;min-height:52px;padding:0 18px;font-size:17px;font-weight:600"><span style="flex:1">${T.sections}</span><span class="kn-skel" style="width:42px;height:16px;border-radius:6px"></span></div></div>
    </header>`
    :`<header class="a-head">
      <div class="kn-skel" style="width:76px;height:26px;border-radius:13px"></div>
      <div class="kn-skel" style="height:44px;margin:12px 0 14px;width:85%"></div>
      <div class="kn-skel" style="height:18px;width:160px"></div>
      <div class="kn-skel" style="height:16px;margin-top:6px;width:140px"></div>
      <div class="kn-skel" style="height:64px;margin-top:20px"></div>
      <div class="kn-skel" style="height:52px;margin-top:10px"></div>
    </header>`;
  app.innerHTML=`<div class="article"><article class="col" lang="${T.lang}">${headHtml}<div class="body"><div class="kn-skel" style="width:110px;height:28px;border-radius:8px;margin:44px 0 14px"></div><div class="kn-skel" style="height:150px"></div><div class="kn-skel" style="height:150px;margin-top:12px"></div></div></article></div>`;
}
function curRoute(){
  const h=location.hash.slice(1);
  if(/^(note-|stock-|show-|type-|notes$|bookmarks$|home$)/.test(h)){
    const np=h.startsWith('note-')?'/note/'+h.slice(5):h.startsWith('stock-')?'/stock/'+h.slice(6):h.startsWith('show-')?'/show/'+h.slice(5):h.startsWith('type-')?'/type/'+h.slice(5):h==='home'?'/':'/'+h;
    history.replaceState(null,'',np);
    return h;
  }
  const p=(location.pathname.replace(/^\/kainotes(?=\/|$)/,'')||'/').replace(/\/+$/,'')||'/';
  if(p==='/account') return 'profile';
  if(p==='/profile') return '404';
  if(p==='/login') return 'login';
  if(p==='/terms') return 'terms';
  if(p==='/privacy') return 'privacy';
  if(p==='/404') return '404';
  if(p==='/admin/terms') return 'admin-terms';
  if(p==='/admin/analytics') return 'admin-analytics';
  if(p==='/social-financial-notes'){ history.replaceState(null,'','/social/financial'); return 'show-social-financial-notes'; }
  if(p==='/social/financial') return 'show-social-financial-notes';
  if(p==='/weekly/financial') return 'show-weekly-financial';
  if(p.startsWith('/article/')) return 'note-'+p.slice(9);
  if(p.startsWith('/note/')||p.startsWith('/notes/')||p==='/notes') return '404';
  if(/^\/(?:pod|soc|wk|tut|tr|br)-[a-zA-Z0-9_-]+$/.test(p)){ history.replaceState(null,'','/article'+p); return 'note-'+p.slice(1); }
  if(p.startsWith('/stock/')) return 'stock-'+p.slice(7);
  if(p.startsWith('/podcast/')) return 'show-'+p.slice(9);
  if(p.startsWith('/show/')) return 'show-'+p.slice(6);
  if(p.startsWith('/type/')) return 'type-'+p.slice(6);
  if(p==='/articles') return 'notes';
  if(p==='/bookmarks') return 'bookmarks';
  return 'home';
}
const _navStack=[];
function navTo(path,replace){
  hideSheet();
  const cur=location.pathname+location.search;
  if(!replace&&cur!==path){
    if(path==='/'||path==='/articles'||path==='/bookmarks') _navStack.length=0;
    else if(_navStack[_navStack.length-1]!==cur) _navStack.push(cur);
  }
  history[replace?'replaceState':'pushState'](null,'',path);
  _restoring=true; route();
  const hasSy=sessionStorage.getItem('kn_scroll:'+location.pathname)!==null;
  if(!hasSy) scrollTo(0,0);
  setTimeout(()=>{_restoring=false;},120);
}
function trackEvent(ev,nid=''){
  if(!api.on()) return;
  fetch(KN_API.base+'/track',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({event:ev,note_id:nid})}).catch(()=>{});
}
function openLoginModal(){
  const shTitle=document.querySelector('#acctSheet h3, #acctSheet .sheet-head h2'); if(shTitle) shTitle.textContent='登入 / 註冊';
  document.getElementById('acctBody').innerHTML=`<div style="display:grid;gap:12px;padding:4px 0">
    <p style="margin:0;color:var(--ink2);font-size:14px;line-height:1.5">登入後即可閱讀完整筆記並管理個人收藏。</p>
    <div style="position:relative;overflow:hidden;border-radius:999px"><button class="cap btn-google" id="lgGoogleBtn" type="button" style="width:100%;padding:10px 14px"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.3 14.3c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3V6.6H1.3C.5 8.2 0 10.1 0 12s.5 3.8 1.3 5.4l4-3.1z"/><path fill="#EA4335" d="M12 4.7c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.1 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l4 3.1c.9-2.9 3.6-5 6.7-5z"/></svg><span>使用 Google 帳號登入</span></button><div id="lgGoogleWrap" style="position:absolute;inset:0;opacity:.01;display:flex;align-items:center;justify-content:center"></div></div>
  </div>`;
  showSheet('acctSheet');
  const mountGsi=()=>{
    if(!window._gsiInit){
      window._gsiInit=true;
      google.accounts.id.initialize({
        client_id:'873820390185-0e63kcff6jbmjbe8te3o6novh9c1o3gn.apps.googleusercontent.com',
        callback:async(resp)=>{
          const r=await fetch(KN_API.base+'/auth/google',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({id_token:resp.credential})});
          if(r.ok){trackEvent('login');hideSheet();location.href=location.href;}else toast('Google 登入失敗，請稍後再試');
        }
      });
    }
    const wrap=document.getElementById('lgGoogleWrap');
    if(wrap){wrap.innerHTML='';google.accounts.id.renderButton(wrap,{theme:'outline',size:'large',width:wrap.offsetWidth||320});}
  };
  if(window.google?.accounts?.id) mountGsi();
  else{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=mountGsi;s.onerror=()=>toast('無法載入 Google 登入');document.head.appendChild(s);}
}
function viewLogin(){ viewHome(); openLoginModal(); }
async function viewProfile(){
  document.title='帳號設定｜KaiNotes';
  if(api.on()&&S.member==='guest'){
    app.innerHTML=`<div class="home pf-wrap"><h1 class="large-title">帳號設定</h1><div class="pf-card" style="padding:28px 24px;text-align:center"><p style="margin:0 0 16px;color:var(--ink2)">請先登入 KaiNotes 以管理您的帳號設定。</p><button type="button" class="cap cap-accent" id="pfLoginBtn">登入 / 註冊</button></div></div>`;
    app.querySelector('#pfLoginBtn').onclick=()=>openLoginModal();
    navTitle.textContent='';
    return;
  }
  const fallbackAv=document.getElementById('logo')?.src||'';
  let prof={name:S.me?.name||'會員',email:'',avatar:S.me?.avatar||fallbackAv,is_admin:!!S.admin};
  if(api.on()&&S.member!=='guest'){try{const r=await fetch(KN_API.base+'/profile',{credentials:'include',headers:{'X-WP-Nonce':KN_API.nonce}});if(r.ok){prof=await r.json();if(S.me&&prof.avatar){S.me.avatar=prof.avatar;S.me.name=prof.name||S.me.name;renderAcct();}}}catch(_){}}
  const isAdm=!!(prof.is_admin||S.admin);
  const avMode0=prof.avatar_mode||'gravatar';
  app.innerHTML=`<div class="home pf-wrap"><h1 class="large-title" style="margin-bottom:12px">帳號設定</h1>
    <div class="pf-hero">
      <img class="pf-av" id="pfAvPrev" src="${esc(prof.avatar||fallbackAv)}" alt="">
      <div class="pf-id-name"><span id="pfHeadName">${esc(prof.name)}</span><span class="pf-role ${isAdm?'adm':''}">${isAdm?'管理員':'會員'}</span></div>
      <div class="pf-id-mail" id="pfHeadMail">${esc(prof.email)}</div>
    </div>
    <p class="pf-sec-t">個人資料</p>
    <div class="pf-card">
      <div class="pf-row"><label for="pfName">顯示名稱</label><input id="pfName" class="pf-in" value="${esc(prof.name)}" placeholder="輸入顯示名稱"></div>
      <div class="pf-row" style="align-items:start"><label for="pfEmail" style="padding-top:10px">Email</label><div><input id="pfEmail" type="email" class="pf-in" value="${esc(prof.email)}" placeholder="name@example.com"><div id="pfEmailVerify" hidden style="margin-top:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span id="pfVerifyMsg" class="pf-tip" style="margin:0">變更 Email 需先透過新信箱的 Google 帳號驗證</span><button type="button" class="cap btn-google pf-verify-btn" id="pfVerifyBtn"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.2 14.2c-.2-.7-.4-1.4-.4-2.2s.1-1.5.4-2.2V6.7H1.2C.4 8.3 0 10.1 0 12s.4 3.7 1.2 5.3l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.7l4 3.1c1-2.9 3.7-5 6.8-5z"/></svg><span>使用 Google 驗證</span></button></div></div></div>
      <div class="pf-row" style="align-items:start"><label style="padding-top:8px">大頭貼</label><div><div class="seg has-thumb" id="pfAvSeg" style="margin-bottom:10px;touch-action:pan-y;user-select:none"><span class="seg-thumb" aria-hidden="true"></span><button type="button" data-m="google" aria-pressed="${avMode0==='google'}">同步 Google</button><button type="button" data-m="gravatar" aria-pressed="${avMode0==='gravatar'}">同步 Gravatar</button><button type="button" data-m="custom" aria-pressed="${avMode0==='custom'}">自訂網址</button></div><input id="pfAvatar" type="url" class="pf-in" value="${esc(prof.custom_avatar??'')}" placeholder="貼上公開圖片網址" ${avMode0==='custom'?'':'hidden'}><p class="pf-tip" id="pfAvTip"></p></div></div>
      <div class="pf-foot"><button type="button" class="cap cap-accent" id="pfSave" disabled>儲存變更</button></div>
    </div>
    <p class="pf-sec-t">帳號安全</p>
    <div class="pf-card">
      <div class="pf-danger">
        <div><strong style="display:block;font-size:14px;margin-bottom:2px">刪除帳號</strong><p>${isAdm?'管理員帳號受系統保護，無法在此自行刪除。':'永久刪除您的 KaiNotes 帳號與個人資料，此操作無法復原。'}</p></div>
        ${isAdm?'':`<button type="button" class="cap cap-danger" id="pfDelete">刪除帳號</button>`}
      </div>
    </div>
  </div>`;
  const nameIn=app.querySelector('#pfName'), mailIn=app.querySelector('#pfEmail'), avIn=app.querySelector('#pfAvatar'), avImg=app.querySelector('#pfAvPrev'), saveBtn=app.querySelector('#pfSave');
  const vBox=app.querySelector('#pfEmailVerify'), vMsg=app.querySelector('#pfVerifyMsg'), vBtn=app.querySelector('#pfVerifyBtn');
  const avTip=app.querySelector('#pfAvTip');
  let origName=prof.name||'', origEmail=prof.email||'', origAv=prof.custom_avatar??'', origMode=avMode0, avMode=avMode0, verifiedCred='', verifiedFor='';
  const AV_TIPS={
    google:'將使用您 Google 帳號的大頭貼（每次透過 Google 登入時同步更新）。<a href="https://myaccount.google.com/personal-info" target="_blank" rel="noopener noreferrer">前往更換 Google 頭貼</a>',
    gravatar:'將依您的 Email 自動顯示 Gravatar 頭貼。<a href="https://gravatar.com/" target="_blank" rel="noopener noreferrer">前往設定 Gravatar</a>',
    custom:'請貼上公開圖片網址（為節省系統空間，不開放上傳圖片檔案）。'
  };
  const syncAvUI=()=>{
    avIn.hidden=avMode!=='custom';
    avTip.innerHTML=AV_TIPS[avMode]||AV_TIPS.gravatar;
    avImg.src=avMode==='custom'?(avIn.value.trim()||prof.avatar||fallbackAv):(avMode==='google'?(prof.google_avatar||prof.avatar||fallbackAv):(prof.gravatar_avatar||prof.avatar||fallbackAv));
  };
  const syncSave=()=>{
    const n=nameIn.value.trim(), m=mailIn.value.trim(), a=avIn.value.trim();
    const mailChanged=m.toLowerCase()!==origEmail.toLowerCase();
    vBox.hidden=!mailChanged;
    if(mailChanged){
      const ok=verifiedCred&&verifiedFor.toLowerCase()===m.toLowerCase();
      vMsg.textContent=ok?'✓ 已通過 Google 驗證':'變更 Email 需先透過新信箱的 Google 帳號驗證';
      vMsg.style.color=ok?'var(--accent)':'';
      vBtn.hidden=ok;
    }
    const dirty=(n!==origName||mailChanged||avMode!==origMode||(avMode==='custom'&&a!==origAv));
    saveBtn.disabled=!dirty||(mailChanged&&!(verifiedCred&&verifiedFor.toLowerCase()===m.toLowerCase()));
  };
  bindSeg(app.querySelector('#pfAvSeg'),b=>{avMode=b.dataset.m;syncAvUI();syncSave();});
  syncAvUI();
  nameIn.oninput=syncSave;
  mailIn.oninput=()=>{if(mailIn.value.trim().toLowerCase()!==verifiedFor.toLowerCase()){verifiedCred='';verifiedFor='';}syncSave();};
  avIn.oninput=()=>{syncAvUI();syncSave();};
  avImg.onerror=()=>{avImg.src=fallbackAv;};
  vBtn.onclick=()=>{
    const targetMail=mailIn.value.trim();
    if(!targetMail||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(targetMail)){toast('請先輸入有效的 Email');return;}
    const cid=KN_API.google_client_id||'873820390185-0e63kcff6jbmjbe8te3o6novh9c1o3gn.apps.googleusercontent.com';
    if(!cid){toast('尚未設定 Google 用戶端 ID');return;}
    const runVerify=()=>{
      google.accounts.id.initialize({client_id:cid,callback:resp=>{
        if(!resp||!resp.credential){toast('Google 驗證失敗');return;}
        try{
          const pl=JSON.parse(atob(resp.credential.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));
          if((pl.email||'').toLowerCase()!==targetMail.toLowerCase()){toast(`請使用 ${targetMail} 的 Google 帳號驗證（目前登入為 ${pl.email||''}）`);return;}
          verifiedCred=resp.credential; verifiedFor=targetMail; syncSave(); toast('已完成 Google 驗證，請點擊儲存變更');
        }catch(_){toast('無法解析驗證資訊');}
      }});
      google.accounts.id.prompt(n=>{if(n.isNotDisplayed()||n.isSkippedMoment())toast('請允許瀏覽器彈出 Google 驗證視窗');});
    };
    if(window.google&&google.accounts&&google.accounts.id) runVerify();
    else{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=runVerify;s.onerror=()=>toast('無法載入 Google 驗證');document.head.appendChild(s);}
  };
  avImg.onclick=()=>{
    let scale=1, pinchD=0;
    const lb=document.createElement('div'); lb.className='pf-lb';
    lb.innerHTML=`<button type="button" class="pf-lb-close" aria-label="關閉">✕</button><img src="${esc(avImg.src)}" alt=""><div class="pf-lb-bar"><span>縮放</span><input type="range" min="0.5" max="4" step="0.05" value="1"><span class="pf-lb-pct">100%</span></div>`;
    const img=lb.querySelector('img'), rng=lb.querySelector('input'), pct=lb.querySelector('.pf-lb-pct');
    const setScale=v=>{scale=Math.min(4,Math.max(0.5,v));img.style.transform=`scale(${scale})`;rng.value=String(scale);pct.textContent=Math.round(scale*100)+'%';};
    const close=()=>{lb.remove();document.removeEventListener('keydown',onEsc);};
    const onEsc=e=>{if(e.key==='Escape')close();};
    lb.querySelector('.pf-lb-close').onclick=close;
    lb.onclick=e=>{if(e.target===lb)close();};
    rng.oninput=e=>setScale(parseFloat(e.target.value));
    lb.addEventListener('wheel',e=>{e.preventDefault();setScale(scale*(e.deltaY<0?1.1:0.9));},{passive:false});
    lb.addEventListener('touchstart',e=>{if(e.touches.length===2){pinchD=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);}},{passive:true});
    lb.addEventListener('touchmove',e=>{if(e.touches.length===2&&pinchD>0){e.preventDefault();const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);setScale(scale*(d/pinchD));pinchD=d;}},{passive:false});
    document.addEventListener('keydown',onEsc);
    document.body.append(lb);
  };
  saveBtn.onclick=async()=>{
    saveBtn.disabled=true;
    try{
      const payload={name:nameIn.value.trim(),avatar_mode:avMode};
      if(avMode==='custom') payload.avatar=avIn.value.trim();
      if(mailIn.value.trim().toLowerCase()!==origEmail.toLowerCase()){payload.email=mailIn.value.trim();payload.google_credential=verifiedCred;}
      const r=await fetch(KN_API.base+'/profile',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json','X-WP-Nonce':KN_API.nonce},body:JSON.stringify(payload)});
      const res=await r.json().catch(()=>({}));
      if(r.ok){
        origName=res.name||nameIn.value.trim(); origEmail=res.email||origEmail; origMode=res.avatar_mode||avMode; if(avMode==='custom') origAv=avIn.value.trim();
        verifiedCred=''; verifiedFor='';
        app.querySelector('#pfHeadName').textContent=origName;
        app.querySelector('#pfHeadMail').textContent=origEmail;
        if(res.avatar) avImg.src=res.avatar;
        if(S.me){S.me.name=origName;S.me.avatar=res.avatar||S.me.avatar;if(typeof renderAcct==='function')renderAcct();}
        toast('已更新個人資料');
      }else toast(res.message||'更新失敗，請先登入');
    }finally{syncSave();}
  };
  app.querySelector('#pfDelete')?.addEventListener('click',async()=>{
    if(!confirm('確定要永久刪除您的 KaiNotes 帳號嗎？此操作無法復原。')) return;
    if(!confirm('請再次確認：刪除後將立即登出並移除所有個人資料，是否繼續？')) return;
    const r=await fetch(KN_API.base+'/profile',{method:'DELETE',credentials:'include',headers:{'X-WP-Nonce':KN_API.nonce}});
    if(r.ok){
      S.member='guest';S.admin=false;S.me=null;
      if(typeof renderAcct==='function')renderAcct();
      toast('帳號已刪除');navTo('/');
    }else{
      const res=await r.json().catch(()=>({}));
      toast(res.message||'刪除失敗');
    }
  });
  navTitle.textContent='';
}
function viewTerms(kind){
  const isP=kind==='privacy';
  document.title=(isP?'隱私權條款':'使用條款')+'｜KaiNotes';
  app.innerHTML=`<div class="article"><article class="col"><h1 class="a-title">${isP?'隱私權條款 Privacy Policy':'使用條款 Terms of Service'}</h1><div class="body"><div class="card">
    ${isP?(S.lang==='en'?`<p><strong>Last Updated: December 18, 2026</strong></p>
    <p>KaiNotes (https://kainotes.app) is a public financial and knowledge notes platform that organizes Podcast episodes, social finance digests, and weekly market reports. This Privacy Policy explains how KaiNotes collects, uses, stores, and protects your information, in full compliance with the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
    <h3>1. Information We Collect</h3>
    <ul>
      <li><strong>Google Account Information (OAuth 2.0)</strong>: When you choose to sign in with Google, KaiNotes requests only minimal identity scopes (<code>openid</code>, <code>email</code>, <code>profile</code>) to obtain your email address, display name, and profile picture URL. We <strong>do not</strong> access your Google Drive, Gmail, contacts, or any other Google services.</li>
      <li><strong>User Preferences & Bookmarks</strong>: Theme preferences and saved article bookmarks created by you inside KaiNotes.</li>
      <li><strong>Security, Device & Technical Logs</strong>: One-way hashed IP addresses (MD5), one-way hashed device identifiers (browser fingerprint &amp; <code>localStorage</code> key <code>kn_did</code>), and essential authentication cookies (WordPress Session Cookie) used strictly for DDoS protection, rate limiting, and permanent free-tier guest reading limits.</li>
    </ul>
    <h3>2. How We Use Information & Analytics</h3>
    <ul>
      <li>To authenticate your KaiNotes account, maintain your login session, and sync your personal bookmarks.</li>
      <li>To prevent abuse, mitigate DDoS/CSRF attacks, enforce free-tier reading quotas, and maintain service security.</li>
      <li>To measure aggregated site traffic and improve content quality using our self-hosted, cookie-free analytics tool (<strong>Umami</strong>) and <strong>Google Analytics 4 (GA4)</strong>, which may set analytics cookies (such as <code>_ga</code>).</li>
    </ul>
    <h3>3. Google User Data & Limited Use</h3>
    <ul>
      <li>KaiNotes never sells, rents, or shares your personal data or Google user data with third parties, data brokers, or advertisers.</li>
      <li>Google user data is used solely for authentication and displaying your profile inside KaiNotes, and is never used to train third-party AI models or generate any imagery (including strict prohibition of NCII).</li>
    </ul>
    <h3>4. Data Retention & Deletion</h3>
    <p>You may update your profile at any time or request complete deletion of your account and associated data by contacting <a href="mailto:contact@kainotes.app">contact@kainotes.app</a>.</p>
    <h3>5. Changes to This Policy</h3>
    <p>Updates to this Privacy Policy will be published on this page (https://kainotes.app/privacy).</p>`
    :`<p><strong>最後更新日期：2026 年 12 月 18 日</strong></p>
    <p>KaiNotes（網址：https://kainotes.app，以下簡稱「本服務」）是一個公開的財經與知識筆記平台，整理 Podcast 節目、社群財經焦點與財經週報。本《隱私權條款》說明本服務如何蒐集、使用、保存與保護您的資料，並完全遵循 <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener">Google API Services User Data Policy</a>（含 Limited Use 限制使用規範）。</p>
    <h3>1. 我們蒐集的資料</h3>
    <ul>
      <li><strong>Google 帳號資訊（OAuth 2.0）</strong>：當您選擇使用 Google 登入時，本服務僅請求最精簡的身分授權範圍（<code>openid</code>、<code>email</code>、<code>profile</code>），以取得您的電子郵件地址、顯示名稱與大頭貼網址。我們<strong>不會</strong>存取您的 Google Drive、Gmail、聯絡人或任何其他 Google 服務資料。</li>
      <li><strong>個人偏好與書籤</strong>：您於本服務內設定的介面主題偏好與收藏的文章書籤。</li>
      <li><strong>安全性、裝置識別與技術紀錄</strong>：為防範 DDoS 攻擊、進行流量限制及落實未登入訪客免費閱讀額度控管，系統會紀錄單向雜湊後的 IP 位址（MD5）、單向雜湊後的裝置識別碼（結合瀏覽器指紋與 <code>localStorage</code> 鍵值 <code>kn_did</code>），以及維持登入狀態所需的必要 Cookie（WordPress Session Cookie）。</li>
    </ul>
    <h3>2. 資料使用目的與流量分析</h3>
    <ul>
      <li>驗證您的 KaiNotes 帳號、維持登入狀態並同步您的個人文章收藏。</li>
      <li>防止濫用、防禦 DDoS／CSRF 攻擊、執行免費閱讀額度控管並維持服務安全。</li>
      <li>為衡量整體網站流量並持續改善內容品質，本服務使用無 Cookie 的自架流量分析工具（<strong>Umami</strong>），以及 <strong>Google Analytics 4（GA4）</strong> 進行統計分析（GA4 可能會寫入 <code>_ga</code> 等分析用 Cookie）。</li>
    </ul>
    <h3>3. Google 使用者資料保護與限制使用</h3>
    <ul>
      <li>KaiNotes 絕不會將您的個人資料或 Google 使用者資料出售、出租或分享給任何第三方、資料仲介或廣告商。</li>
      <li>Google 使用者資料僅用於本服務之身分驗證與個人檔案顯示，絕不會用於訓練第三方 AI 模型或生成任何影像內容。</li>
    </ul>
    <h3>4. 資料保存與刪除</h3>
    <p>您隨時可以更新個人資料，或來信至 <a href="mailto:contact@kainotes.app">contact@kainotes.app</a> 申請完整刪除您的帳號與相關資料。</p>
    <h3>5. 條款修訂</h3>
    <p>本《隱私權條款》如有修訂，將公布於本頁面（https://kainotes.app/privacy）。</p>`)
    :`<p><strong>最後更新日期：2026 年 12 月 10 日</strong></p>
    <p>歡迎使用 KaiNotes（網址：https://kainotes.app，以下簡稱「本服務」）。本服務提供 AI 輔助整理之公開 Podcast 節目筆記、社群財經焦點與財經週報閱讀服務。當您瀏覽或登入使用本服務時，即表示您已閱讀、瞭解並同意遵守以下使用條款。</p>
    <h3>1. 服務內容與非投資建議聲明</h3>
    <ul>
      <li>KaiNotes 所呈現之所有筆記、摘要、關鍵數據與觀點整理，均由自動化與 AI 流程依公開影音與貼文彙整而成，僅供資訊參考與學習研究使用，<strong>不構成任何形式之投資買賣建議、財務規劃或法律意見</strong>。</li>
      <li>投資人應自行判斷市場風險並獨立查證原始資訊來源，本服務不對任何依據本站內容所為之投資決策承擔損益責任。</li>
    </ul>
    <h3>2. 帳號與登入規範</h3>
    <ul>
      <li>未登入訪客可於免登入狀態下完整瀏覽免費額度內之筆記內容；登入會員可解鎖完整筆記閱讀與個人收藏功能。</li>
      <li>您不得以自動化爬蟲、大量註冊帳號、規避存取限制或干擾伺服器正常運作之方式使用本服務。</li>
    </ul>
    <h3>3. 禁止不當使用與安全規範</h3>
    <ul>
      <li>嚴禁利用本服務進行任何違法行為、DDoS 攻擊、CSRF、注入攻擊，或散播任何未經同意的私密影像（NCII）與侵權內容。</li>
      <li>本服務不使用任何 Google API 生成影像或從事違反《Google API 服務條款》之行為。</li>
    </ul>
    <h3>4. 智慧財產權</h3>
    <p>本站之結構化筆記排版、整理內容與網站介面設計之智慧財產權歸 KaiNotes 所有；原始節目與貼文之著作權歸原創作者所有。未經授權禁止大量複製、轉載、爬蟲擷取或用於商業訓練。</p>
    <h3>5. 聯絡方式</h3>
    <p>如對本條款有任何疑問，請聯繫：<a href="mailto:contact@kainotes.app">contact@kainotes.app</a>。</p>`}
  </div></div></article></div>`;
  navTitle.textContent='';
}
async function viewAdminAnalytics(){
  if(!S.admin) return view404();
  document.title='流量統計｜KaiNotes';
  app.innerHTML=`<div class="home"><div class="an-head"><h1 class="large-title">流量統計</h1></div><p class="sub">載入中…</p></div>`;
  try{
    const r=await fetch(KN_API.base+'/analytics',{credentials:'include',headers:{'X-WP-Nonce':KN_API.nonce}});
    if(!r.ok) throw new Error('HTTP '+r.status);
    const d=await r.json();
    const days=Object.keys(d.days||{}).sort().slice(-14);
    const sum=k=>days.reduce((a,x)=>a+(d.days[x]?.[k]||0),0);
    const noteById=Object.fromEntries(LIST.map(x=>[x.id,x]));
    const top=Object.entries(d.notes||{}).sort((a,b)=>b[1].pv-a[1].pv);
    const totalNotePv=top.reduce((a,[,s])=>a+(s.pv||0),0)||1;
    const typeAgg={}, topicAgg={};
    for(const [id,s] of top){
      const it=noteById[id];
      const tp=it?(L().kinds[it.type]||it.type):'未分類';
      if(!typeAgg[tp]) typeAgg[tp]={pv:0,uv:0,share:0,bookmark:0,count:0};
      typeAgg[tp].pv+=s.pv||0; typeAgg[tp].uv+=s.uv||0; typeAgg[tp].share+=s.share||0; typeAgg[tp].bookmark+=s.bookmark||0; typeAgg[tp].count++;
      const tk=it&&it.topic?(TOPICS[it.topic]?.zh||it.topic):'未分類';
      if(!topicAgg[tk]) topicAgg[tk]={pv:0,uv:0,share:0,bookmark:0,count:0};
      topicAgg[tk].pv+=s.pv||0; topicAgg[tk].uv+=s.uv||0; topicAgg[tk].share+=s.share||0; topicAgg[tk].bookmark+=s.bookmark||0; topicAgg[tk].count++;
    }
    let dim='notes';
    const umamiUrl=KN_API.umami_url||'https://analytics.kainotes.app';
    app.innerHTML=`<div class="home">
      <div class="an-head"><h1 class="large-title">流量統計</h1><a class="cap" href="${esc(umamiUrl)}" target="_blank" rel="noopener noreferrer">開啟 Umami ↗</a></div>
      <div class="an-kpis">
        <div class="an-kpi"><span>今日不重複 (DAU)</span><strong>${d.dau||0}</strong></div>
        <div class="an-kpi"><span>30 日訪客 (MAU)</span><strong>${d.mau||0}</strong></div>
        <div class="an-kpi"><span>14 日造訪 (PV)</span><strong>${sum('pv')}</strong></div>
        <div class="an-kpi"><span>14 日不重複 (UV)</span><strong>${sum('uv')}</strong></div>
      </div>
      <div class="an-sub-kpis">
        <span class="an-pill">分享次數<b>${sum('share')}</b></span>
        <span class="an-pill">收藏次數<b>${sum('bookmark')}</b></span>
        <span class="an-pill">登入次數<b>${sum('login')}</b></span>
      </div>
      <div class="an-panel"><p class="an-panel-h">近 14 日全站趨勢</p><div id="anChart" style="height:260px"></div></div>
      <div class="seg has-thumb" id="anDimSeg" style="margin-bottom:14px;touch-action:pan-y;user-select:none"><span class="seg-thumb" aria-hidden="true"></span><button type="button" data-d="notes" aria-pressed="true">個別文章</button><button type="button" data-d="types" aria-pressed="false">類別統計</button><button type="button" data-d="topics" aria-pressed="false">主題統計</button></div>
      <div class="an-panel" id="anDimBody"></div>
    </div>`;
    const renderDim=()=>{
      const box=app.querySelector('#anDimBody'); if(!box) return;
      if(dim==='notes'){
        const rows=top.slice(0,25), maxPv=rows[0]?.[1]?.pv||1;
        box.innerHTML=rows.length?`<div class="an-list">${rows.map(([id,s])=>{
          const it=noteById[id], tLbl=it?(L().kinds[it.type]||it.type):'', tpLbl=it&&it.topic?(TOPICS[it.topic]?.zh||it.topic):'';
          return `<div class="an-item"><div><a class="an-item-t" href="/article/${esc(id)}" target="_blank" rel="noopener noreferrer">${esc(it?it.title:id)} ↗</a><div class="an-item-m">${[tLbl,tpLbl,it?.series,id].filter(Boolean).map(esc).join(' · ')}</div></div><div class="an-item-v"><b>${s.pv}</b> PV · ${s.uv} UV · 分享 ${s.share||0} · 收藏 ${s.bookmark||0}</div><div class="an-bar"><i style="width:${Math.max(4,Math.round((s.pv||0)/maxPv*100))}%"></i></div></div>`;
        }).join('')}</div>`:'<p class="sub" style="margin:0">尚無文章流量數據（管理員瀏覽不計入）</p>';
      }else{
        const agg=dim==='types'?typeAgg:topicAgg;
        const rows=Object.entries(agg).sort((a,b)=>b[1].pv-a[1].pv), maxPv=rows[0]?.[1]?.pv||1;
        box.innerHTML=rows.length?`<div class="an-list">${rows.map(([lbl,s])=>`<div class="an-item"><div><div class="an-item-t" style="cursor:default">${esc(lbl)}</div><div class="an-item-m">${s.count} 篇有流量 · 佔比 ${Math.round((s.pv/totalNotePv)*100)}%</div></div><div class="an-item-v"><b>${s.pv}</b> PV · ${s.uv} UV · 分享 ${s.share} · 收藏 ${s.bookmark}</div><div class="an-bar"><i style="width:${Math.max(4,Math.round((s.pv||0)/maxPv*100))}%"></i></div></div>`).join('')}</div>`:'<p class="sub" style="margin:0">尚無數據</p>';
      }
    };
    bindSeg(app.querySelector('#anDimSeg'),b=>{dim=b.dataset.d;renderDim();});
    renderDim();
    if(window.echarts){
      const ec=echarts.init(document.getElementById('anChart'));
      ec.setOption({tooltip:{trigger:'axis'},legend:{data:['造訪 (PV)','不重複 (UV)']},grid:{left:36,right:16,top:32,bottom:24},xAxis:{type:'category',data:days},yAxis:{type:'value'},series:[{name:'造訪 (PV)',type:'line',smooth:true,areaStyle:{opacity:.14},data:days.map(x=>d.days[x]?.pv||0)},{name:'不重複 (UV)',type:'line',smooth:true,data:days.map(x=>d.days[x]?.uv||0)}]});
    }
  }catch(err){ app.innerHTML=`<div class="home"><h1 class="large-title">流量統計</h1><p class="sub">載入失敗：${esc(err.message)}</p></div>`; }
}
document.getElementById('openAnalyticsFromAdmin')?.addEventListener('click',()=>{hideSheet();navTo('/admin/analytics');});
function view404(){
  document.title='404｜KaiNotes';
  app.innerHTML=`<div class="page-404" style="background-image:url('${api.on()?'/wp-content/plugins/kainotes-core/frontend/brand/hero-bg.jpg':'brand/hero-bg.jpg'}')"><div class="box-404"><h1>404</h1><p>找不到這個頁面</p><a class="focus-more-btn" href="/">回到首頁</a></div></div>`;
  navTitle.textContent='';
}
async function viewAdminTerms(){
  if(!S.admin) return view404();
  document.title='名詞管理｜KaiNotes';
  app.innerHTML=`<div class="home"><h1 class="large-title">名詞管理</h1><p class="sub">載入中…</p></div>`;
  try{
    const r=await fetch(KN_API.base+'/terms',{credentials:'include',headers:{'X-WP-Nonce':KN_API.nonce}});
    if(!r.ok) throw new Error('HTTP '+r.status);
    const data=await r.json();
    const sp=new URLSearchParams(location.search);
    let tab=sp.get('tab')==='glossary'?'glossary':'stocks', q=sp.get('q')||'', limit=100;
    let fMkt='', fEx='', fKind='', mobField='native';
    data.stocks={...NAMES.zh,...(data.stocks||{})};
    const stocksEn={...NAMES.en,...(data.stocks_en||{})};
    const stocksNative={...NAMES.native,...(data.stocks_native||{})};
    const stocksMeta=data.stocks_meta||{};
    const byMkt={TW:{},US:{},JP:{},KR:{},CN:{},HK:{},EU:{}};
    try{
      const base=api.on()?'/wp-content/plugins/kainotes-core/frontend/':'';
      const mkts=['TW','US','JP','KR','CN','HK','EU'];
      const res=await Promise.all(mkts.map(m=>fetch(`${base}${m.toLowerCase()}-stocks.json?v=20261218`).then(r=>r.ok?r.json():{}).catch(()=>({}))));
      const ovZh=data.stocks||{}, ovEn=data.stocks_en||{}, ovNat=data.stocks_native||{};
      mkts.forEach((m,i)=>{
        const rawM=res[i]||{};
        if(m==='TW'||m==='US'){
          for(const[k,v]of Object.entries(rawM)) byMkt[m][k]={ex:v.ex||(m==='TW'?'TWSE':''),k:v.k||'stock',nat:(k in ovNat)?ovNat[k]:(v.nat||''),zh:(k in ovZh)?ovZh[k]:(v.zh||''),en:(k in ovEn)?ovEn[k]:(v.en||'')};
        }else{
          byMkt[m]=rawM;
        }
      });
    }catch(_){}
    const inferMeta=k=>{
      if(stocksMeta[k]) return stocksMeta[k];
      if(/^\d{4,6}$/.test(k)) return {market:'TW',exchange:'TWSE',kind:'stock'};
      if(/\.TWO$/i.test(k)) return {market:'TW',exchange:'TPEX',kind:'stock'};
      if(/\.(KS|KQ)$/i.test(k)) return {market:'KR',exchange:k.endsWith('.KQ')?'KOSDAQ':'KRX',kind:'stock'};
      if(/\.T$/i.test(k)) return {market:'JP',exchange:'TSE',kind:'stock'};
      if(/\.(SS|SZ)$/i.test(k)) return {market:'CN',exchange:k.endsWith('.SZ')?'SZSE':'SSE',kind:'stock'};
      if(/\.HK$/i.test(k)) return {market:'HK',exchange:'HKEX',kind:'stock'};
      return {market:'US',exchange:'',kind:'stock'};
    };
    const TRASH='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>';
    for(const k of Object.keys(data.stocks)){
      if(stocksNative[k]&&String(data.stocks[k]).trim().toLowerCase()===String(stocksNative[k]).trim().toLowerCase()&&!/[\u4e00-\u9fff]/.test(data.stocks[k])) delete data.stocks[k];
    }
    for(const k of Object.keys(data.stocks)){
      if(/^\d{4}/.test(k)&&!stocksNative[k]) stocksNative[k]=data.stocks[k];
    }
    for(const k of Object.keys(stocksEn)){
      if(/^[A-Z]/.test(k)&&(!stocksNative[k]||/[\u4e00-\u9fff]/.test(stocksNative[k]))) stocksNative[k]=stocksEn[k];
    }
    const rawGloss=(data.glossary&&data.glossary.terms)?data.glossary.terms:(data.glossary||{});
    const gloss={};
    for(const[k,v]of Object.entries(rawGloss)){
      if(typeof v==='object'&&v) gloss[k]={native:v.native||v.en||v.alias||k,zh:v.zh||'',en:v.en||v.alias||'',desc:v.desc||''};
      else gloss[k]={native:k,zh:String(v||''),en:'',desc:''};
    }
    const stockKeys=()=>[...new Set([...Object.keys(stocksNative),...Object.keys(data.stocks),...Object.keys(stocksEn)])];
    const isSubseq=(s,ql)=>{let i=0;for(const ch of s){if(ch===ql[i]){i++;if(i===ql.length)return true;}}return false;};
    const scoreField=(val,ql)=>{const s=String(val||'').toLowerCase();if(!s)return 9;if(s===ql)return 0;if(s.startsWith(ql))return 1;if(isSubseq(s,ql))return 2;if(s.includes(ql))return 3;return 9;};
    const renderRows=()=>{
      const rawQ=q.trim(), qm=rawQ.match(/^"(.+)"$/), exactOnly=!!qm, ql=(qm?qm[1]:rawQ).toLowerCase();
      let allKeys;
      if(tab==='stocks'){
        const mkts=fMkt?[fMkt]:['TW','US','JP','KR','CN','HK','EU'];
        allKeys=[];
        for(const m of mkts){
          for(const[k,v]of Object.entries(byMkt[m]||{})){
            if((!fEx||v.ex===fEx)&&(!fKind||v.k===fKind)) allKeys.push({k,mkt:m,mr:v});
          }
        }
      }else{
        allKeys=Object.keys(gloss).map(k=>({k,mkt:'',mr:null}));
      }
      if(ql){
        const scored=[];
        for(const row of allKeys){
          const {k,mr}=row;
          const fields=tab==='stocks'?(mr?[k,mr.nat,mr.zh,mr.en]:[k,stocksNative[k],data.stocks[k],stocksEn[k]]):[k,gloss[k].native,gloss[k].zh,gloss[k].en,gloss[k].desc];
          if(exactOnly){
            if(fields.some(f=>String(f||'').toLowerCase()===ql)) scored.push([row,0]);
          }else{
            const best=Math.min(...fields.map(f=>scoreField(f,ql)));
            if(best<9) scored.push([row,best]);
          }
        }
        scored.sort((a,b)=>a[1]-b[1]);
        allKeys=scored.map(x=>x[0]);
      }
      const keys=allKeys.slice(0,limit);
      const list=app.querySelector('#termsList');
      if(!list) return;
      list.className='terms-list-wrap';
      list.dataset.mf=mobField;
      list.innerHTML=keys.map(({k,mkt,mr})=>{
        if(tab!=='stocks') return `<div class="terms-row is-gloss"><input value="${esc(k)}" disabled><input class="gnat" data-k="${esc(k)}" value="${esc(gloss[k].native||'')}" placeholder="原文名稱（必填）" required><input class="gzh" data-k="${esc(k)}" value="${esc(gloss[k].zh)}" placeholder="中文名稱"><input class="gen" data-k="${esc(k)}" value="${esc(gloss[k].en)}" placeholder="英文名稱"><input class="gdesc" data-k="${esc(k)}" value="${esc(gloss[k].desc)}" placeholder="說明文字"><button type="button" class="icon-del" data-del="${esc(k)}" aria-label="刪除" title="刪除">${TRASH}</button></div>`;
        const isEu=mkt==='EU';
        const vNat=mr?(mr.nat||''):(stocksNative[k]||'');
        const vZh=mr?(mr.zh||''):String(data.stocks[k]||'');
        const vEn=mr?(mr.en||''):(stocksEn[k]||'');
        return `<div class="terms-row"><input value="${esc(k)}" disabled><input class="tmkt" data-k="${esc(k)}" value="${esc(mkt)}" ${isEu?'':'disabled'} placeholder="市場"><input class="tnat" data-k="${esc(k)}" value="${esc(vNat)}" placeholder="原文名稱（必填）" required><input class="tv" data-k="${esc(k)}" value="${esc(vZh)}" placeholder="中文名稱"><input class="ten" data-k="${esc(k)}" value="${esc(vEn)}" placeholder="英文名稱"><button type="button" class="icon-del" data-del="${esc(k)}" aria-label="刪除" title="刪除">${TRASH}</button></div>`;
      }).join('')+(allKeys.length>limit?`<div style="text-align:center;margin-top:16px"><button type="button" class="cap" id="termsMoreBtn">顯示更多（已顯示 ${keys.length} / ${allKeys.length} 筆）</button></div>`:`<p class="sub" style="text-align:center;margin-top:12px">共 ${allKeys.length} 筆</p>`);
      if(tab==='stocks'){
        list.querySelectorAll('.tmkt').forEach(inp=>inp.oninput=e=>{const mt=inferMeta(inp.dataset.k);stocksMeta[inp.dataset.k]={...mt,market:e.target.value.trim().toUpperCase()||'EU'};});
        list.querySelectorAll('.tnat').forEach(inp=>inp.oninput=e=>{stocksNative[inp.dataset.k]=e.target.value;NAMES.native[inp.dataset.k]=e.target.value;for(const m of Object.values(byMkt))if(m[inp.dataset.k])m[inp.dataset.k].nat=e.target.value;});
        list.querySelectorAll('.tv').forEach(inp=>inp.oninput=e=>{data.stocks[inp.dataset.k]=e.target.value.trim();if(e.target.value.trim())NAMES.zh[inp.dataset.k]=e.target.value.trim();else delete NAMES.zh[inp.dataset.k];for(const m of Object.values(byMkt))if(m[inp.dataset.k])m[inp.dataset.k].zh=e.target.value.trim();});
        list.querySelectorAll('.ten').forEach(inp=>inp.oninput=e=>{stocksEn[inp.dataset.k]=e.target.value;NAMES.en[inp.dataset.k]=e.target.value;for(const m of Object.values(byMkt))if(m[inp.dataset.k])m[inp.dataset.k].en=e.target.value;});
      }else{
        list.querySelectorAll('.gnat').forEach(inp=>inp.oninput=e=>{gloss[inp.dataset.k].native=e.target.value});
        list.querySelectorAll('.gzh').forEach(inp=>inp.oninput=e=>{gloss[inp.dataset.k].zh=e.target.value});
        list.querySelectorAll('.gen').forEach(inp=>inp.oninput=e=>{gloss[inp.dataset.k].en=e.target.value});
        list.querySelectorAll('.gdesc').forEach(inp=>inp.oninput=e=>{gloss[inp.dataset.k].desc=e.target.value});
      }
      list.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(!confirm(`確定要刪除「${b.dataset.del}」嗎？`))return;if(tab==='stocks'){delete data.stocks[b.dataset.del];delete stocksEn[b.dataset.del];delete stocksNative[b.dataset.del];}else delete gloss[b.dataset.del];renderRows()});
      const mb=list.querySelector('#termsMoreBtn'); if(mb) mb.onclick=()=>{limit+=100;renderRows();};
    };
    const mkDd=(el,opts,val,onChange)=>{
      if(!el) return;
      const chev='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
      const cur=opts.find(o=>o[0]===val)||opts[0];
      el.innerHTML=`<button type="button" class="dd-btn" aria-haspopup="listbox" aria-expanded="false"><span>${esc(cur[1])}</span>${chev}</button><div class="dd-menu" role="listbox">${opts.map(([v,l])=>`<button type="button" class="dd-item" role="option" data-v="${esc(v)}" aria-selected="${v===cur[0]}">${esc(l)}</button>`).join('')}</div>`;
      const btn=el.querySelector('.dd-btn'), menu=el.querySelector('.dd-menu');
      btn.addEventListener('click',e=>{e.stopPropagation();const o=el.classList.toggle('open');btn.setAttribute('aria-expanded',String(o));app.querySelectorAll('.dd.open').forEach(x=>{if(x!==el){x.classList.remove('open');x.querySelector('.dd-btn').setAttribute('aria-expanded','false');}});});
      menu.addEventListener('click',e=>{const it=e.target.closest('.dd-item');if(!it)return;const v=it.dataset.v;btn.querySelector('span').textContent=it.textContent;menu.querySelectorAll('.dd-item').forEach(x=>x.setAttribute('aria-selected',String(x===it)));el.classList.remove('open');btn.setAttribute('aria-expanded','false');onChange(v);});
    };
    const render=()=>{
      const exSet=new Set();
      for(const m of (fMkt?[fMkt]:['TW','US','JP','KR','CN','HK','EU'])){
        for(const v of Object.values(byMkt[m]||{})) if(v.ex) exSet.add(v.ex);
      }
      const exList=[...exSet].sort();
      const thCols=tab==='stocks'?['代號','市場','原文名稱','中文名稱','英文名稱']:['代號','原文名稱','中文名稱','英文名稱','說明文字'];
      app.innerHTML=`<div class="home"><div class="terms-bar"><button type="button" class="cap cap-grey" id="closeTermsBtn">關閉</button><h1>名詞管理</h1><button type="button" class="cap cap-accent" id="saveTermsBtn">儲存變更</button></div>
      <div class="seg has-thumb" id="termsSeg" style="margin-bottom:14px"><span class="seg-thumb" aria-hidden="true"></span><button type="button" data-t="stocks" aria-pressed="${tab==='stocks'}">股票 (${stockKeys().length})</button><button type="button" data-t="glossary" aria-pressed="${tab==='glossary'}">專有名詞 (${Object.keys(gloss).length})</button></div>
      <div class="bm-search-wrap"><input type="text" class="bm-search" id="tSearch" value="${esc(q)}" placeholder="搜尋代號、原文或中英文名稱（加雙引號 &quot;&quot; 完全比對）…"><button type="button" class="bm-clear" id="tClear" ${q?'':'hidden'} aria-label="清除搜尋">✕</button></div>
      <div class="filter-row" style="margin-bottom:14px;align-items:center">
        ${tab==='stocks'?'<div class="dd" id="fMktDd"></div><div class="dd" id="fExDd"></div><div class="dd" id="fKindDd"></div>':''}
        <div class="dd terms-mob-only" id="termsMobFieldDd"></div>
        <button type="button" class="cap cap-accent" id="openAddTermBtn" style="margin-left:auto">+ 新增</button>
      </div>
      <div class="terms-scroll">
        <div class="terms-row terms-head ${tab==='glossary'?'is-gloss':''}" id="termsHead">${thCols.map((t,i)=>`<div class="terms-th" data-ci="${i}"><span>${t}</span><span class="col-resizer" data-ri="${i}"></span></div>`).join('')}<div></div></div>
        <div id="termsList"></div>
      </div></div>
      <div class="sheet" id="termsAddModal" role="dialog" aria-modal="true" aria-label="${tab==='stocks'?'新增股票':'新增專有名詞'}">
        <div class="grabber"></div>
        <div class="sheet-head"><h3>${tab==='stocks'?'新增股票':'新增專有名詞'}</h3><button class="x-btn" type="button" id="closeAddTermBtn" aria-label="關閉"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m4 4 8 8M12 4l-8 8"/></svg></button></div>
        <div class="sheet-body">
          <div class="set-group">
            <p class="glbl">單筆新增</p>
            <div style="display:grid;gap:10px">
              <input class="pf-in" id="newK" placeholder="${tab==='stocks'?'代號 (必填，如 NVDA)':'縮寫 / 關鍵字 (必填)'}">
              <input class="pf-in" id="newNative" placeholder="原文名稱（必填）">
              <input class="pf-in" id="newZh" placeholder="中文名稱">
              <input class="pf-in" id="newEn" placeholder="英文名稱">
              ${tab==='stocks'?'<input class="pf-in" id="newMkt" placeholder="市場代號（如 TW, US, EU, JP）">':'<input class="pf-in" id="newExtra" placeholder="說明文字">'}
            </div>
          </div>
          <div class="set-group">
            <p class="glbl">或批次新增（每行一筆，逗號或 Tab 分隔）</p>
            <textarea class="pf-in" id="batchTermsTa" rows="4" style="resize:vertical" placeholder="AAPL, Apple Inc., 蘋果, Apple Inc.&#10;2330, 台積電, 台積電, TSMC"></textarea>
          </div>
          <div class="set-group">
            <button type="button" class="cap cap-accent" id="addTermBtn" disabled style="width:100%;min-height:44px">確認新增</button>
          </div>
        </div>
      </div>`;
      app.querySelector('#closeTermsBtn').onclick=()=>history.length>1?history.back():navTo('/');
      bindSeg(app.querySelector('#termsSeg'),b=>{if(b.dataset.t!==tab){tab=b.dataset.t;mobField='native';limit=100;render();}});
      const tSearch=app.querySelector('#tSearch'), tClear=app.querySelector('#tClear');
      tSearch.oninput=e=>{q=e.target.value;tClear.hidden=!q;limit=100;renderRows()};
      tClear.onclick=()=>{q='';tSearch.value='';tClear.hidden=true;limit=100;renderRows();tSearch.focus()};
      mkDd(app.querySelector('#fMktDd'),[['','全部市場'],['TW','臺灣'],['US','美國'],['JP','日本'],['KR','南韓'],['CN','中國大陸'],['HK','香港'],['EU','歐洲']],fMkt,v=>{fMkt=v;fEx='';limit=100;render();});
      mkDd(app.querySelector('#fExDd'),[['','全部交易所'],...exList.map(x=>[x,x])],fEx,v=>{fEx=v;limit=100;renderRows();});
      mkDd(app.querySelector('#fKindDd'),[['','全部類別'],['stock','個股'],['etf','ETF'],['index','指數']],fKind,v=>{fKind=v;limit=100;renderRows();});
      mkDd(app.querySelector('#termsMobFieldDd'),[['native','欄位：原文名稱'],['zh','欄位：中文名稱'],['en','欄位：英文名稱'],...(tab==='glossary'?[['desc','欄位：說明文字']]:[])],mobField,v=>{mobField=v;const l=app.querySelector('#termsList');if(l)l.dataset.mf=mobField;});
      const addModal=app.querySelector('#termsAddModal');
      app.querySelector('#openAddTermBtn').onclick=()=>showSheet('termsAddModal');
      app.querySelector('#closeAddTermBtn').onclick=()=>hideSheet();
      const head=app.querySelector('#termsHead');
      head?.querySelectorAll('.col-resizer').forEach(rz=>rz.addEventListener('pointerdown',e=>{
        e.preventDefault();const ci=+rz.dataset.ri;const ths=[...head.querySelectorAll('.terms-th')];
        const widths=ths.map(el=>Math.max(70,el.getBoundingClientRect().width));const startX=e.clientX, startW=widths[ci];
        const onMove=ev=>{widths[ci]=Math.max(70,startW+(ev.clientX-startX));const val=widths.map(w=>Math.round(w)+'px').join(' ')+' 36px';app.querySelector('.home')?.style.setProperty(tab==='glossary'?'--terms-cols-gloss':'--terms-cols',val);};
        const onUp=()=>{removeEventListener('pointermove',onMove);removeEventListener('pointerup',onUp);};
        addEventListener('pointermove',onMove);addEventListener('pointerup',onUp);
      }));
      const newK=app.querySelector('#newK'), newNat=app.querySelector('#newNative'), batchTa=app.querySelector('#batchTermsTa'), addBtn=app.querySelector('#addTermBtn');
      const syncAddBtn=()=>{addBtn.disabled=!((newK.value.trim()&&newNat.value.trim())||batchTa.value.trim());};
      newK.oninput=syncAddBtn; newNat.oninput=syncAddBtn; batchTa.oninput=syncAddBtn;
      const doAdd=()=>{
        const bTxt=batchTa.value.trim();
        if(bTxt){
          let added=0;
          for(const line of bTxt.split(/\r?\n/)){
            const parts=line.split(/\t|,/).map(x=>x.trim());
            const k=parts[0], nat=parts[1], zh=parts[2]||'', en=parts[3]||'', ex=parts[4]||'';
            if(!k||!nat) continue;
            if(tab==='stocks'){stocksNative[k]=nat;if(zh)data.stocks[k]=zh;else delete data.stocks[k];if(en)stocksEn[k]=en;}
            else{gloss[k]={native:nat,zh,en,desc:ex};}
            added++;
          }
          if(added){hideSheet();render();toast(`已批次新增 ${added} 筆`);}
          return;
        }
        const k=newK.value.trim(),nat=newNat.value.trim(),zh=app.querySelector('#newZh').value.trim(),en=app.querySelector('#newEn').value.trim(),mkt=(app.querySelector('#newMkt')||{}).value?.trim().toUpperCase()||'',ex=(app.querySelector('#newExtra')||{}).value?.trim()||'';
        if(!k||!nat) return;
        if(tab==='stocks'){stocksNative[k]=nat;if(zh)data.stocks[k]=zh;else delete data.stocks[k];if(en)stocksEn[k]=en;if(mkt)stocksMeta[k]={market:mkt,exchange:'',kind:'stock'};}
        else{gloss[k]={native:nat,zh,en,desc:ex};}
        hideSheet();render();
      };
      addBtn.onclick=doAdd;
      addModal.querySelectorAll('input').forEach(inp=>inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();doAdd();}});
      app.querySelector('#saveTermsBtn').onclick=async()=>{const sr=await fetch(KN_API.base+'/terms',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json','X-WP-Nonce':KN_API.nonce},body:JSON.stringify({replace:true,stocks:data.stocks,stocks_en:stocksEn,stocks_native:stocksNative,glossary:gloss})});if(sr.ok){for(const k of Object.keys(NAMES.zh))if(!(k in data.stocks))delete NAMES.zh[k];Object.assign(NAMES.zh,data.stocks);Object.assign(NAMES.en,stocksEn);Object.assign(NAMES.native,stocksNative);GLOSSARY=gloss;}toast(sr.ok?'已儲存':'儲存失敗');};
      renderRows();
    };
    render();
  }catch(err){ app.innerHTML=`<div class="home"><h1 class="large-title">名詞管理</h1><p class="sub">載入失敗：${esc(err.message)}</p></div>`; }
}
document.getElementById('openTermsFromAdmin')?.addEventListener('click',()=>{hideSheet();navTo('/admin/terms');});
document.getElementById('adminCopyChk')?.addEventListener('change',async e=>{
  if(!S.admin) return;
  const r=await fetch(KN_API.base+'/terms',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json','X-WP-Nonce':KN_API.nonce},body:JSON.stringify({copy_enabled:e.target.checked})});
  toast(r.ok?(e.target.checked?'已開放訪客複製':'已關閉訪客複製'):'更新失敗');
});
document.getElementById('adminBtn')?.addEventListener('click',async()=>{
  if(!S.admin) return;
  const h=curRoute();
  const cg=document.getElementById('adminCutGroup'), cl=document.getElementById('adminCutLbl');
  let scope='', key='';
  if(h.startsWith('note-')&&curArtId){ scope='articles'; key=curArtId; if(cl)cl.textContent='本篇付費切點（文章）'; }
  else if(h.startsWith('show-')){ const sn=showNameFromSlug(h.slice(5)); if(sn){ scope='series'; key=sn; if(cl)cl.textContent=`本節目付費切點（${sn}）`; } }
  else if(h==='notes'){ const st=(()=>{try{return JSON.parse(sessionStorage.getItem('kn_notes_state')||'null')}catch(_){return null}})(); if(st&&st.topic&&TOPICS[st.topic]){ scope='topics'; key=st.topic; if(cl)cl.textContent=`本主題付費切點（${TOPICS[st.topic].zh}）`; } }
  if(cg){ cg.hidden=!scope; cg.dataset.scope=scope; cg.dataset.key=key; }
  if(scope&&api.on()){
    try{
      const pr=await fetch(KN_API.base+'/admin/paywall',{credentials:'include',headers:{'X-WP-Nonce':KN_API.nonce}});
      if(pr.ok){ const rules=await pr.json(); const curVal=(rules[scope]&&rules[scope][key])||(scope==='articles'?(LIST.find(x=>x.id===key)||{}).free_until:'')||rules.global||'key-data'; S.cut=curVal; syncControls(); }
    }catch(_){}
  }
  try{const r=await fetch(KN_API.base+'/terms',{credentials:'include',headers:{'X-WP-Nonce':KN_API.nonce}});if(r.ok){const d=await r.json();const c=document.getElementById('adminCopyChk');if(c)c.checked=!!d.copy_enabled;}}catch(_){}
});
document.querySelector('#adminCutGroup .seg')?.addEventListener('click',async e=>{
  const b=e.target.closest('button[data-v]'); if(!b||!api.on()||!S.admin) return;
  const cg=document.getElementById('adminCutGroup'); const scope=cg?.dataset.scope, key=cg?.dataset.key;
  if(!scope||!key) return;
  const val=b.dataset.v;
  const r=await fetch(KN_API.base+'/admin/paywall',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json','X-WP-Nonce':KN_API.nonce},body:JSON.stringify({scope,key,value:val})});
  if(r.ok){
    LIST.forEach(x=>{ if((scope==='articles'&&x.id===key)||(scope==='series'&&x.series===key)||(scope==='topics'&&x.topic===key)) x.free_until=val; });
    toast('已儲存付費切點設定');
  }
});
function syncNavChrome(h){
  const nav=document.getElementById('nav'), backBtn=document.getElementById('navBackBtn'), tabbar=document.getElementById('tabbar');
  const isTop=(h==='home'||h==='notes'||h==='bookmarks');
  if(backBtn) backBtn.hidden=isTop;
  if(nav){ nav.classList.toggle('has-back',!isTop); nav.classList.remove('nav-hide'); }
  if(tabbar) tabbar.hidden=!isTop;
  document.body.classList.toggle('has-tabbar',isTop);
  document.querySelectorAll('[data-tab]').forEach(a=>{
    if(a.dataset.tab===h) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
}
document.getElementById('navBackBtn')?.addEventListener('click',()=>{
  const h=curRoute();
  let prev=_navStack.pop();
  if(h.startsWith('note-')&&prev==='/') prev='/articles';
  if(prev&&prev!==(location.pathname+location.search)){ navTo(prev,true); return; }
  if(h.startsWith('note-')||h.startsWith('show-')||h.startsWith('stock-')||h.startsWith('type-')) navTo('/articles',true);
  else navTo('/',true);
});
function route(){
  const h=curRoute();
  syncNavChrome(h);
 spyIds=[]; spyTitles={}; navTitle.dataset.cur=''; curArtId=null; syncEditBadges();
  if(h.startsWith('note-')&&api.on()&&!MD_CACHE[h.slice(5)]){ renderNoteSkeleton(h.slice(5)); api.note(h.slice(5)).then(route,err=>{console.warn(err);const it=LIST.find(x=>x.id===h.slice(5));if(it)viewStub(loc(it));else app.innerHTML=`<p class="sub" style="padding-top:24px">${L().loadFail}${esc(err.message)}</p>`}); return; }
  try{
    if(h.startsWith('note-')) viewArticle(h.slice(5));
    else if(h.startsWith('stock-')) viewStock(unslugTk(h.slice(6)));
    else if(h.startsWith('show-')) viewShow(h.slice(5));
    else if(h==='notes') viewNotes(new URLSearchParams(location.search).get('type')||homeFilter,false);
    else if(h==='bookmarks') viewNotes('all',true);
    else if(h==='profile') viewProfile();
    else if(h==='login') viewLogin();
    else if(h==='terms') viewTerms('terms');
    else if(h==='privacy') viewTerms('privacy');
    else if(h==='404') view404();
    else if(h==='admin-terms') viewAdminTerms();
    else if(h==='admin-analytics') viewAdminAnalytics();
    else if(h==='type-podcast'||h==='type-podcast-notes') viewPodcasts();
    else if(h==='type-social'||h==='type-social-notes'||h==='type-social-digest') viewSocials();
    else if(h==='type-weekly'||h==='type-weekly-report') viewWeeklies();
    else if(h.startsWith('type-')) { homeFilter=h.slice(5); viewNotes(homeFilter,false); }
    else viewHome();
  }catch(err){ console.error(err); app.innerHTML=`<p class="sub" style="padding-top:24px">${L().loadFail}${esc(err.message)}</p>`; }
  onScroll();
  if(window.KN_PLAYER?.sync) KN_PLAYER.sync();
  const sy=location.pathname==='/'?null:sessionStorage.getItem('kn_scroll:'+location.pathname);
  if(sy!==null&&+sy>0) requestAnimationFrame(()=>scrollTo(0,+sy));
  else scrollTo(0,0);
}
if('scrollRestoration' in history) history.scrollRestoration='manual';
document.body.classList.add('nocopy');
const _blockCopy=e=>{if(S.admin)return;if(e.target.closest&&e.target.closest('.article .body')){e.preventDefault();return false;}};
['copy','cut','contextmenu','selectstart','dragstart'].forEach(ev=>document.addEventListener(ev,_blockCopy));
document.addEventListener('keydown',e=>{if(S.admin)return;if((e.ctrlKey||e.metaKey)&&/^[cxu]$/i.test(e.key)&&document.querySelector('.article .body')){e.preventDefault();}});
let _restoring=false;
const bt=document.createElement('button');bt.className='admin-fab';bt.type='button';bt.setAttribute('aria-label','回到頂端');bt.style.cssText='left:auto;right:20px;display:none';bt.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>';bt.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));document.body.append(bt);
const isMobileOS=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const updateBt=()=>{
  const f=document.getElementById('siteFoot');
  const hasTab=document.body.classList.contains('has-tabbar')&&innerWidth<760;
  const baseB=hasTab?68:12;
  const v=f?Math.max(0,Math.ceil(innerHeight-baseB-f.getBoundingClientRect().top)+12):0;
  const pl=document.getElementById('knPlayer'), admFab=document.getElementById('adminBtn');
  const plExp=(pl&&!pl.hidden&&!pl.classList.contains('is-min'));
  const plW=Math.min(640,innerWidth-24), plL=(innerWidth-plW)/2, plR=plL+plW;
  const plH=plExp?(pl.offsetHeight||112):0;
  const plLift=(xL,xR)=>plExp&&(xR>plL-8&&xL<plR+8)?(plH+8):0;
  bt.style.display=(!isMobileOS&&scrollY>360)?'grid':'none';
  if(bt.style.display!=='none'){
    const d=Math.max(v,plLift(innerWidth-64,innerWidth-20));
    bt.style.transform=d?`translateY(-${d}px)`:'';
  }
  if(admFab&&!admFab.hidden){
    const d=Math.max(v,plLift(20,64));
    admFab.style.transform=d?`translateY(-${d}px)`:'';
  }
  if(window._knAvoidFab)window._knAvoidFab();
};
window.syncFabObstacles=updateBt;
addEventListener('scroll',()=>{updateBt();if(!_restoring&&location.pathname!=='/')try{sessionStorage.setItem('kn_scroll:'+location.pathname,String(Math.round(scrollY)))}catch(_){}},{passive:true});
addEventListener('resize',updateBt);new ResizeObserver(updateBt).observe(document.body);
addEventListener('popstate',()=>{ hideSheet(); _restoring=true; route(); const hasSy=sessionStorage.getItem('kn_scroll:'+location.pathname)!==null; if(!hasSy) scrollTo(0,0); setTimeout(()=>{_restoring=false;},120); });
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');
  if(!a||a.target==='_blank'||a.hasAttribute('download')||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
  if(a.origin!==location.origin){ a.target='_blank'; a.rel='noopener noreferrer'; return; }
  if(a.pathname.startsWith('/wp-')) return;
  const href=a.getAttribute('href')||'';
  if(a.classList.contains('brand')&&curRoute()==='home'){e.preventDefault();scrollTo({top:0,behavior:'smooth'});return;}
  if(href.startsWith('#')) return;
  e.preventDefault();
  navTo(a.pathname+a.search+a.hash);
});
const trackUmami=(ev,data)=>{try{if(!S.admin&&window.umami&&typeof window.umami.track==='function')window.umami.track(ev,data);}catch(_){}};
function initUmami(){
  if(S.admin||!KN_API.umami_website_id||document.getElementById('kn-umami')) return;
  const s=document.createElement('script'); s.id='kn-umami'; s.defer=true;
  s.src=(KN_API.umami_url||'https://analytics.kainotes.app')+'/script.js';
  s.dataset.websiteId=KN_API.umami_website_id;
  document.head.appendChild(s);
}
applyPalette(); applyTheme();
if(!api.on()) route();
api.boot().catch(e=>console.warn('api.boot',e)).finally(()=>{if(api.on()){document.getElementById('adminBtn').hidden=!S.admin;document.body.classList.toggle('nocopy',!S.admin);initUmami();}applyTheme();route()});
}
