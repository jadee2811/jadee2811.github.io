(function(){
'use strict';
const siteUrl='https://jadeshare.space';
const view=document.getElementById('view');
const langOf=p=>/^\/vi(\/|$)/.test(p)?'vi':'en';
const baseOf=p=>p.replace(/^\/vi(?=\/|$)/,'')||'/';
const pre=l=>l==='vi'?'/vi':'';
const T={en:{client:'Client',role:'Role',year:'Year',project:'PROJECT',personal:'PERSONAL PROJECT',back:'← Back to work',related:'RELATED PROJECTS',hidden:'Not published',hiddenD:'This project is not published yet.',home:'Home',preview:'Preview only · your message was not sent.',
  field:'FIELD NOTE',by:'By Jade · Jade Share',toc:'TABLE OF CONTENTS',t1:'01 Start with the decision',t2:'02 Map the handoff',t3:'03 Scale the system',stand:'These notes are a framework for discussing product and AI delivery. They do not represent a claim about a single client outcome.',
  h1:'Start with the recurring decision',p1:'Look first at the repeated decision a team makes, the context it requires and the consequence of getting it wrong. This reveals the useful unit of work before a feature or tool enters the discussion.',h2:'Map the handoffs',p2:'Document where information changes hands, where it is lost and where someone must review it. Clear handoffs make a workflow easier to evaluate and improve.',q:'Useful systems are defined by the workflow around a decision, not only by the quality of a single response.',h3:'Scale the system, not the demo',p3:'Scaling changes ownership, data, training and exception handling. A sustainable plan keeps those conditions visible from the start.',backblog:'Back to Jade Share',nfT:'Page not found (404) | Jade',nfD:'This page does not exist or has moved. Head back to the Jade Share home page or browse the selected work.'},
 vi:{client:'Khách hàng',role:'Vai trò',year:'Năm',project:'DỰ ÁN',personal:'DỰ ÁN CÁ NHÂN',back:'← Quay lại dự án',related:'DỰ ÁN LIÊN QUAN',hidden:'Chưa công bố',hiddenD:'Dự án này chưa được công bố.',home:'Trang chủ',preview:'Chỉ là bản xem thử · tin nhắn của bạn chưa được gửi.',
  field:'GHI CHÉP',by:'Bởi Jade · Jade Share',toc:'MỤC LỤC',t1:'01 Bắt đầu từ quyết định',t2:'02 Vẽ bản đồ bàn giao',t3:'03 Mở rộng hệ thống',stand:'Những ghi chép này là một khung để trao đổi về sản phẩm và triển khai AI. Chúng không nhằm khẳng định kết quả của một khách hàng cụ thể.',
  h1:'Bắt đầu từ quyết định lặp lại',p1:'Hãy nhìn trước hết vào quyết định mà một đội ngũ phải lặp lại, bối cảnh cần có và hậu quả khi quyết định sai. Điều này cho thấy đơn vị công việc hữu ích, trước khi một tính năng hay công cụ xuất hiện trong cuộc trao đổi.',h2:'Vẽ bản đồ các điểm bàn giao',p2:'Ghi lại nơi thông tin đổi tay, nơi nó thất lạc và nơi ai đó phải kiểm tra. Bàn giao rõ ràng giúp quy trình dễ đánh giá và cải thiện hơn.',q:'Hệ thống hữu ích được định nghĩa bằng quy trình xoay quanh một quyết định, không chỉ bằng chất lượng của một câu trả lời.',h3:'Mở rộng hệ thống, không phải bản demo',p3:'Mở rộng làm thay đổi quyền sở hữu, dữ liệu, đào tạo và cách xử lý ngoại lệ. Một kế hoạch bền vững giữ những điều kiện đó hiện rõ ngay từ đầu.',backblog:'Quay lại Jade Share',nfT:'Không tìm thấy trang (404) | Jade',nfD:'Trang này không tồn tại hoặc đã được chuyển. Hãy quay lại trang chủ Jade Share hoặc xem các dự án tiêu biểu.'}};
const REL_VI={umc:'UMC: Nền tảng y tế số','money-forward':'Money Forward Vietnam: trải nghiệm số','jungle-boss':'Jungle Boss: trải nghiệm du lịch mạo hiểm','truong-son':'Trường Sơn: nền tảng đấu giá trực tuyến','viettel-store':'Viettel Store: trợ lý tư vấn bán hàng AI','rang-dong':'Rạng Đông: thương mại đại lý có AI hỗ trợ','media-mart':'MediaMart: AI bán hàng và chăm sóc khách hàng'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cache={};
const getJSON=u=>cache[u]||(cache[u]=fetch(u).then(r=>{if(!r.ok)throw new Error(u);return r.json()}));
const getText=u=>cache[u]||(cache[u]=fetch(u).then(r=>{if(!r.ok)throw new Error(u);return r.text()}));

/* ---------- SEO ---------- */
function meta(sel,attr,val){let e=document.querySelector(sel);if(!e){e=document.createElement('meta');const m=sel.match(/\[(name|property)="([^"]+)"\]/);if(m)e.setAttribute(m[1],m[2]);document.head.append(e)}e.setAttribute(attr,val)}
function canonical(url){let l=document.querySelector('link[rel="canonical"]');if(!l){l=document.createElement('link');l.rel='canonical';document.head.append(l)}l.href=url}
function ld(data){let s=document.querySelector('script[type="application/ld+json"]');if(!s){s=document.createElement('script');s.type='application/ld+json';document.head.append(s)}s.textContent=JSON.stringify(data)}
const person={'@type':'Person','@id':siteUrl+'/#jade',name:'Jade',url:siteUrl+'/',jobTitle:'AI Product Owner and AI Growth Advisor',sameAs:['https://www.linkedin.com/in/jadeshare/','https://www.facebook.com/jadeshare.space/']};
function seo(fullPath,r,R){
  if(!r)return;const L=langOf(fullPath),path=baseOf(fullPath),px=pre(L),url=siteUrl+(fullPath==='/vi'?'/vi/':fullPath),img=siteUrl+'/'+(r.image||'assets/og/default.jpg'),label=r.label||r.title,alt=label+' | Jade Share';
  document.title=r.title;meta('meta[name="description"]','content',r.description);
  meta('meta[name="robots"]','content',r.noindex?'noindex,follow':'index,follow,max-image-preview:large,max-snippet:-1');
  [['og:title',r.title],['og:description',r.description],['og:type',path.startsWith('/blog/')?'article':'website'],['og:url',url],['og:image',img],['og:image:alt',alt],['og:site_name','Jade Share'],['og:locale',L==='vi'?'vi_VN':'en_US']].forEach(([k,v])=>meta('meta[property="'+k+'"]','content',v));
  [['twitter:card','summary_large_image'],['twitter:title',r.title],['twitter:description',r.description],['twitter:image',img],['twitter:image:alt',alt]].forEach(([k,v])=>meta('meta[name="'+k+'"]','content',v));
  canonical(url);
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(x=>x.remove());
  if(!r.noindex){[['en',siteUrl+path],['vi',siteUrl+'/vi'+path],['x-default',siteUrl+path]].forEach(([h,u])=>{const l=document.createElement('link');l.rel='alternate';l.hreflang=h;l.href=u;document.head.append(l)})}
  const type=path==='/'?'WebPage':path==='/about'?'AboutPage':path==='/cv'?'ProfilePage':path==='/blog'?'Blog':path==='/contact'?'ContactPage':(path==='/work'||path==='/sitemap')?'CollectionPage':path.startsWith('/blog/')?'BlogPosting':'CreativeWork';
  const node={'@type':type,'@id':url+'#page',name:r.title,url,description:r.description,image:img,inLanguage:L,author:{'@id':person['@id']},isPartOf:{'@id':siteUrl+'/#website'}};
  if(type==='BlogPosting'){node.headline=label;node.mainEntityOfPage=url;node.publisher={'@type':'Organization',name:'Jade Share',url:siteUrl+'/'}}
  const g=[person,{'@type':'WebSite','@id':siteUrl+'/#website',name:'Jade Share',url:siteUrl+'/',publisher:{'@id':person['@id']}},node];
  if(path!=='/'&&!r.noindex){const parts=path.split('/').filter(Boolean),c=[[T[L].home,siteUrl+px+'/']];if(parts.length>1){const par='/'+parts[0];c.push([(R&&R[par]&&R[par].label)||parts[0],siteUrl+px+par])}c.push([label,url]);g.push({'@type':'BreadcrumbList',itemListElement:c.map((x,i)=>({'@type':'ListItem',position:i+1,name:x[0],item:x[1]}))})}
  if(r.noindex){document.querySelectorAll('link[rel="canonical"]').forEach(l=>l.remove());const s=document.querySelector('script[type="application/ld+json"]');if(s)s.remove()}else ld({'@context':'https://schema.org','@graph':g});
}

/* ---------- language, menu ---------- */
let lang=langOf(location.pathname);
let lb=document.querySelector('.lang'),nav=document.querySelector('header nav');
function setLang(){document.documentElement.lang=lang}
let menu=document.querySelector('.menu');if(menu&&nav)menu.onclick=()=>nav.classList.toggle('open');
async function shellFor(L){
  if(document.documentElement.lang===L)return;
  try{const h=await (await fetch(L==='vi'?'/vi/':'/',{cache:'no-cache'})).text(),d=new DOMParser().parseFromString(h,'text/html');
    ['header','footer'].forEach(t=>{const a=document.querySelector(t),b=d.querySelector(t);if(a&&b)a.replaceWith(b)});
    document.documentElement.lang=L;lb=document.querySelector('.lang');nav=document.querySelector('header nav');menu=document.querySelector('.menu');if(menu&&nav)menu.onclick=()=>nav.classList.toggle('open')}catch(e){}
}

/* ---------- renderers ---------- */
const BLOCKS={
heading:b=>'<h2>'+esc(b.text)+'</h2>',
paragraph:b=>'<p>'+esc(b.text)+'</p>',
quote:b=>'<blockquote>'+esc(b.text)+'</blockquote>',
list:b=>'<ul>'+b.items.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul>',
steps:b=>'<ol class="sc-steps">'+b.items.map((i,n)=>'<li><b>'+String(n+1).padStart(2,'0')+'</b><div><strong>'+esc(i[0])+'</strong>'+(i[1]?'<span>'+esc(i[1])+'</span>':'')+'</div></li>').join('')+'</ol>',
stats:b=>'<div class="sc-stats">'+b.items.map(i=>'<div><em>'+esc(i[0])+'</em><span>'+esc(i[1])+'</span></div>').join('')+'</div>',
image:b=>'<figure>'+(b.src?'<img src="'+esc(b.src)+'" alt="'+esc(b.alt||b.caption||'')+'" loading="lazy">':'<div class="sc-ph">'+esc(b.caption||'Hình minh hoạ')+'</div>')+(b.src&&b.caption?'<figcaption>'+esc(b.caption)+'</figcaption>':'')+'</figure>',
embed:b=>'<div class="sc-embed"><iframe src="'+esc(b.src)+'" loading="lazy" allowfullscreen></iframe></div>',
link:b=>'<p><a class="more" href="'+esc(b.href)+'">'+esc(b.text)+'</a></p>',
button:b=>'<p><a class="button" href="'+esc(b.href)+'" target="_blank" rel="noopener">'+esc(b.text)+' ↗︎</a></p>'};
const REL={umc:['UMC Digital Health Platform','umc-web','health','web'],'money-forward':['Money Forward Vietnam Digital Experience','money-forward','tech','web'],'jungle-boss':['Jungle Boss Adventure Travel Experience','jungle-boss','travel','web'],'truong-son':['Trường Sơn Online Auction Platform','truong-son','auction','web'],'viettel-store':['Viettel Store AI Sales Advisor','viettel-store','viettel','ai'],'rang-dong':['Rạng Đông AI-Assisted Dealer Commerce','rang-dong','rangdong','ai'],'media-mart':['MediaMart AI Sales & Customer Service','media-mart','media','ai']};
const LOGO={umc:'logo-umc.webp','money-forward':'logo-money-forward.svg','viettel-store':'logo-viettel-store.png','rang-dong':'logo-rang-dong.png','media-mart':'logo-media-mart.png'},WM={'jungle-boss':'Jungle Boss','truong-son':'Đấu giá Trường Sơn'};
function related(slug,L){
  const me=REL[slug];if(!me)return'';const keys=Object.keys(REL),same=keys.filter(k=>k!==slug&&REL[k][3]===me[3]);
  const i=keys.indexOf(slug),order=same.slice().sort((a,b)=>((keys.indexOf(a)-i+keys.length)%keys.length)-((keys.indexOf(b)-i+keys.length)%keys.length));
  const pick=order.slice(0,2);if(!pick.length)return'';
  return '<section class="sc-related"><label>'+T[L].related+'</label><div class="cards">'+pick.map(k=>{const r=REL[k],nm=L==='vi'?REL_VI[k]:r[0];return '<a class="card" href="/work/'+k+'"><div class="art '+r[2]+'">'+(LOGO[k]?'<img class="logo-thumb" src="/assets/'+LOGO[k]+'" alt="" loading="lazy">':'<span class="wm">'+esc(WM[k])+'</span>')+'<i><span class="ar" aria-hidden="true"></span></i></div><h2>'+esc(nm)+'</h2></a>'}).join('')+'</div></section>';
}
async function showcase(slug,L){
  const d=await getJSON('/data/showcase/'+(L==='en'?'en/':'')+encodeURIComponent(slug)+'.json');
  if(d.status!=='published')return{html:'<section class="sc-hero"><h1>'+T[L].hidden+'</h1></section>',seo:{title:T[L].hidden+' | Jade',description:T[L].hiddenD,noindex:true}};
  return{html:'<div id="showcase">'+(d.cover?'<div class="sc-cover"><img src="'+esc(d.cover)+'" alt="'+esc(d.title)+'"></div>':'')+'<section class="sc-hero">'+'<label>'+esc(d.sector)+' · '+(d.kind==='personal'?T[L].personal:T[L].project)+'</label><h1>'+esc(d.title)+'</h1><p>'+esc(d.summary)+'</p>'
  +'<dl><div><dt>'+T[L].client+'</dt><dd>'+esc(d.client||'—')+'</dd></div><div><dt>'+T[L].role+'</dt><dd>'+esc(d.role)+'</dd></div><div><dt>'+T[L].year+'</dt><dd>'+esc(d.year)+'</dd></div></dl></section>'
  +'<section class="sc-body">'+d.blocks.map(b=>(BLOCKS[b.type]||(()=>''))(b)).join('')+'<p><a class="more" href="/work">'+T[L].back+'</a></p></section>'+related(slug,L)+'</div>',
  seo:{title:d.seoTitle||(d.title+' | Jade'),description:d.seoDescription||d.summary,label:d.client||d.title,image:/\.(png|jpe?g|webp)$/i.test(d.cover||'')?d.cover.replace(/^\//,''):'assets/og/default.jpg',fallback:true}};
}
async function caseStudy(slug,L){
  const d=(await getJSON(L==='vi'?'/data/content.vi.json':'/data/content.json')).cases[slug];if(!d)throw 0;
  return{html:'<section class="casehero"><label>'+d[0]+'</label><h1>'+d[2]+'</h1><div><span>CASE STUDY</span><span>PUBLIC-READY SUMMARY</span></div></section><section class="casebody"><aside>IN THIS CASE<br>Context<br>Experience focus<br>Delivery lens</aside><article><p class="lead">'+d[4]+'</p><figure class="case-image"><img src="assets/'+d[1]+'" alt="'+esc(d[2])+'" loading="eager"><figcaption>Project visual used for portfolio context.</figcaption></figure><label>01 / CONTEXT</label><h2>A system is only useful when its next step is clear.</h2><p>This portfolio case presents the experience and delivery lens. Client-specific data, individual responsibilities and outcome metrics are only included when approved and supported by an original source.</p><label>02 / EXPERIENCE FOCUS</label><h2>Design for context, control and recovery.</h2><p>The interface should make key information easy to scan, enable a clear action and provide a visible path when a person needs to step in.</p><label>03 / DELIVERY LENS</label><h2>Move from a convincing moment to an operating workflow.</h2><p>In practice, that means designing the handoffs, information structure and review points alongside the interaction itself.</p><p><a class="more" href="/work">Back to selected work</a></p></article></section>'};
}
async function article(slug,L){
  const d=(await getJSON(L==='vi'?'/data/content.vi.json':'/data/content.json')).articles[slug];if(!d)throw 0;const t=T[L];
  return{html:'<section class="article-hero"><div class="article-heading"><nav class="crumbs" aria-label="Breadcrumb"><a href="'+(L==='vi'?'/vi/blog':'/blog')+'">← Blog</a></nav><label>'+d[0]+' · '+t.field+'</label><h1>'+d[1]+'</h1><p>'+d[2]+'</p><div class="article-by">'+t.by+'</div></div><img src="/assets/blog/'+slug+'.svg" alt="'+esc(d[1])+'" loading="eager"></section><section class="article-body"><aside><b>'+t.toc+'</b><a href="#start">'+t.t1+'</a><a href="#handoff">'+t.t2+'</a><a href="#scale">'+t.t3+'</a></aside><article><p class="standfirst">'+t.stand+'</p><h2 id="start">'+t.h1+'</h2><p>'+t.p1+'</p><h2 id="handoff">'+t.h2+'</h2><p>'+t.p2+'</p><blockquote>'+t.q+'</blockquote><figure class="article-image"><img src="/assets/blog/'+slug+'-2.svg" alt="" loading="lazy"></figure><h2 id="scale">'+t.h3+'</h2><p>'+t.p3+'</p><p><a class="more" href="/blog">'+t.backblog+'</a></p></article></section>'};
}
const PAGES={'/':'home','/about':'about','/cv':'cv','/work':'work','/blog':'blog','/contact':'contact','/sitemap':'sitemap','/blog/operating-model':'operating-model','/blog/ai-veterinary-clinics':'ai-veterinary-clinics','/blog/sme-ai-implementation-challenges':'sme-ai-implementation-challenges','/blog/sme-affordable-ai-chatbots':'sme-affordable-ai-chatbots','/blog/sme-ai-perception-gap':'sme-ai-perception-gap','/blog/ai-manufacturing-vietnam-sea':'ai-manufacturing-vietnam-sea','/blog/revenue-ai-os':'revenue-ai-os','/blog/retail-sales-vs-profit':'retail-sales-vs-profit','/blog/revenue-vs-profit-growth':'revenue-vs-profit-growth','/blog/ai-access-to-capability':'ai-access-to-capability','/blog/sea-retail-growth-scale':'sea-retail-growth-scale','/blog/ai-consumer-electronics':'ai-consumer-electronics','/blog/ai-beauty-retail':'ai-beauty-retail','/blog/ai-automotive-retail':'ai-automotive-retail','/blog/ai-travel-hospitality':'ai-travel-hospitality'};
const notFoundSeo=L=>({title:T[L].nfT,description:T[L].nfD,label:'404',noindex:true});
async function resolve(path,L){
  const dir=L==='vi'?'/pages/vi/':'/pages/';
  if(PAGES[path])return{html:await getText(dir+PAGES[path]+'.html')};
  let m;
  if(m=path.match(/^\/work\/([\w-]+)$/)){
    try{return await showcase(m[1],L)}catch(e){}
    try{return await caseStudy(m[1],L)}catch(e){}
  }
  if(m=path.match(/^\/blog\/([\w-]+)$/)){try{return await article(m[1],L)}catch(e){}}
  return{html:await getText(dir+'404.html'),seo:notFoundSeo(L)};
}

/* ---------- CV behind a passcode (sharp page + PDF): data/cv-lock.json is AES-GCM, key = PBKDF2("username:passcode"), see tools/build-cv-lock.py ---------- */
const CVK='jade-cv-key';
const b64u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function cvOpen(L,raw){
  const d=await getJSON('/data/cv-lock.json'),S=crypto.subtle;
  let key;
  if(raw)key=await S.importKey('raw',b64u(raw),'AES-GCM',true,['decrypt']);
  else{const [u,p]=L;const base=await S.importKey('raw',new TextEncoder().encode(u.trim().toLowerCase()+':'+p),'PBKDF2',false,['deriveKey']);
    key=await S.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:b64u(d.salt),iterations:d.iter},base,{name:'AES-GCM',length:256},true,['decrypt'])}
  const open=async x=>new Uint8Array(await S.decrypt({name:'AES-GCM',iv:b64u(x.iv)},key,b64u(x.ct)));
  await open(d.check);
  return{d,open,raw:btoa(String.fromCharCode(...new Uint8Array(await S.exportKey('raw',key))))};
}
function cvLock(L){
  const box=view.querySelector('[data-cv-lock]');if(!box)return;
  const dlg=box.querySelector('[data-cv-dialog]'),form=dlg.querySelector('form'),msg=dlg.querySelector('.cv-lock-msg'),btn=form.querySelector('button');
  const dl=view.querySelector('[data-cv-dl]'),pv=view.querySelector('[data-cv-pdf]');
  const M=L==='vi'?{wait:'Đang mở…',bad:'Tên đăng nhập hoặc mã chưa đúng, bạn kiểm tra lại nhé.',err:'Chưa mở được CV lúc này, bạn tải lại trang rồi thử lại nhé.'}
                  :{wait:'Opening…',bad:'That username or passcode does not match. Please check and try again.',err:'The CV could not open right now. Please reload the page and try again.'};
  let unlocked=false;
  const show=async c=>{
    const url=(k,type)=>c.open(c.d[k]).then(b=>URL.createObjectURL(new Blob([b],{type})));
    const [img,pdf]=await Promise.all([url('img','image/webp'),url('pdf','application/pdf')]);
    const pic=box.querySelector('.cv-paper img');pic.src=img;pic.alt=pic.dataset.altFull;box.classList.add('open');
    dl.href=pdf;if(pv){pv.href=pdf;pv.hidden=false}unlocked=true;
  };
  const ask=()=>{msg.textContent='';btn.disabled=false;if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');form.username.focus()};
  const shut=()=>{if(dlg.open)dlg.close?dlg.close():dlg.removeAttribute('open')};
  dl.onclick=e=>{if(!unlocked){e.preventDefault();ask()}};
  dlg.querySelector('[data-cv-close]').onclick=shut;
  dlg.onclick=e=>{if(e.target===dlg)shut()};
  const saved=sessionStorage.getItem(CVK);
  if(saved)cvOpen(null,saved).then(show,()=>sessionStorage.removeItem(CVK));
  form.onsubmit=async e=>{
    e.preventDefault();if(!crypto.subtle){msg.textContent=M.err;return}
    msg.textContent=M.wait;btn.disabled=true;
    try{const c=await cvOpen([form.username.value,form.password.value]);sessionStorage.setItem(CVK,c.raw);await show(c);shut();dl.click()}
    catch(x){msg.textContent=x&&x.name==='OperationError'?M.bad:M.err;btn.disabled=false;form.password.select()}
  };
}
/* ---------- per-view behaviour ---------- */
function bind(path){
  setLang();
  const L=lang,px=pre(L);
  const lg=document.querySelector('a.lang');if(lg){const alt=L==='en'?'/vi'+(path==='/'?'/':path):path;lg.setAttribute('href',alt);lg.hreflang=L==='en'?'vi':'en'}
  if(L==='vi')view.querySelectorAll('a[href^="/"]').forEach(a=>{const h=a.getAttribute('href');if(!/^\/(vi(\/|$)|\/|cms|tools|assets|data|pages)/.test(h)&&!/\.(png|jpe?g|webp|svg|pdf|xml|json|txt)$/i.test(h))a.setAttribute('href',h==='/'?'/vi/':'/vi'+h)});
  view.querySelectorAll('a[href^="http"]').forEach(a=>{if(new URL(a.href).origin!==location.origin){a.target='_blank';a.rel='noopener noreferrer'}});
  const fs=view.querySelectorAll('[data-filter]'),cs=view.querySelectorAll('[data-category]');
  /* blog */
  fs.forEach(f=>f.onclick=()=>{fs.forEach(x=>x.classList.remove('active'));f.classList.add('active');cs.forEach(c=>c.hidden=f.dataset.filter!=='all'&&f.dataset.filter!=='0'&&c.dataset.category!==f.dataset.filter)});
  const slugs={'UMC Digital Health Platform':'umc','Money Forward Vietnam Digital Experience':'money-forward','Jungle Boss Adventure Travel Experience':'jungle-boss','Trường Sơn Online Auction Platform':'truong-son','Viettel Store AI Sales Advisor':'viettel-store','UMC AI-Powered Health Knowledge System':'umc','Rạng Đông AI-Assisted Dealer Commerce':'rang-dong','MediaMart AI Sales & Customer Service':'media-mart'};
  if(L==='en')view.querySelectorAll('.card').forEach(c=>{const t=c.querySelector('h2')?.textContent.trim();if(slugs[t])c.setAttribute('href','/work/'+slugs[t])});
  const posts={'Designing the workflow before choosing the tool':'workflow','What makes an enterprise pilot worth scaling':'pilot','Lessons from shipping AI for real service teams':'service'};
  if(L==='en')view.querySelectorAll('.posts article').forEach(a=>{const k=posts[a.querySelector('h2')?.textContent.trim()];if(!k)return;let l=a.querySelector('a');if(!l){l=document.createElement('a');while(a.firstChild)l.append(a.firstChild);a.append(l)}l.setAttribute('href','/blog/'+k)});
  const form=view.querySelector('form');if(form)form.onsubmit=e=>{e.preventDefault();form.querySelector('.feedback').textContent='Preview only · your message was not sent.'};
  nav&&nav.querySelectorAll('a').forEach(a=>{const h=baseOf(a.getAttribute('href'));a.classList.toggle('current',h==='/'?path==='/':path===h||path.startsWith(h+'/'))});
  cvLock(L);
}

/* ---------- router ---------- */
const legacy={'/index.html':'/','/work.html':'/work','/blog.html':'/blog','/contact.html':'/contact','/case-umc-ai.html':'/work/umc','/work/umc-ai':'/work/umc','/work/umc-web':'/work/umc','/blog-detail.html':'/blog/operating-model'};
function clean(p){p=legacy[p]||p;if(p.length>1)p=p.replace(/\/+$/,'');return p||'/'}
let token=0,current=null;
async function render(url,{push=false,scroll=true}={}){
  const u=new URL(url,location.origin),full=clean(u.pathname),L=langOf(full),path=clean(baseOf(full)),my=++token;lang=L;
  const res=await resolve(path,L);if(my!==token)return;
  if(!current)await shellFor(L);
  const swap=()=>{
    view.innerHTML=res.html;
    getJSON(L==='vi'?'/data/routes.vi.json':'/data/routes.json').then(R=>seo(full,(res.seo&&!res.seo.fallback)?res.seo:(R[path]||res.seo),R),()=>{if(res.seo)seo(full,res.seo)});
    const shown=full==='/vi'?'/vi/':full;if(push)history.pushState({},'',shown+u.search+u.hash);else history.replaceState({},'',shown+u.search+u.hash);
    bind(path);current=full;nav&&nav.classList.remove('open');
    view.classList.remove('enter');void view.offsetWidth;view.classList.add('enter');
    if(u.hash&&document.querySelector(u.hash)){document.querySelector(u.hash).scrollIntoView()}else if(scroll)window.scrollTo(0,0);
  };
  if(current&&!matchMedia('(prefers-reduced-motion: reduce)').matches){view.classList.add('leave');await new Promise(r=>setTimeout(r,140));view.classList.remove('leave');if(my!==token)return}
  swap();
}
document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest('a');if(!a||a.target||a.hasAttribute('download')||a.classList.contains('lang'))return;
  const href=a.getAttribute('href');if(!href)return;
  const u=new URL(a.href,location.href);if(u.origin!==location.origin)return;
  if(/\.(png|jpe?g|webp|svg|pdf|xml|json|txt)$/i.test(u.pathname)||u.pathname.startsWith('/cms'))return;
  if(u.pathname===location.pathname&&u.hash){return}
  e.preventDefault();render(u.pathname+u.search+u.hash,{push:true});
});
addEventListener('popstate',()=>render(location.pathname+location.search+location.hash,{scroll:false}));
/* hero slider (3 slides, dots) + a random banner picture per section */
(()=>{let last=0;
 const show=(i)=>{const h=document.querySelector('.hero-slides');if(!h)return;const g=(s)=>[...document.querySelectorAll(s)];
  [['.hero-slides i'],['.hero-place span'],['.hero-dots button']].forEach(([s])=>g(s).forEach((e,n)=>e.classList.toggle('on',n===i)))};
 const idx=()=>{const a=[...document.querySelectorAll('.hero-slides i')];return a.findIndex(e=>e.classList.contains('on'))};
 document.addEventListener('click',e=>{const b=e.target.closest('.hero-dots button');if(!b)return;last=Date.now();show(+b.dataset.i)});
 setInterval(()=>{if(document.hidden||Date.now()-last<12000)return;const n=document.querySelectorAll('.hero-slides i').length;if(n>1)show((idx()+1)%n)},6500);
 const POOL={work:['hcmc','hanoi','hangzhou'],blog:['bao-loc','bhutan','da-nang'],about:['hawaii','egypt','bhutan'],cv:['hangzhou','da-nang'],contact:['hawaii','da-nang']},ALL=['bao-loc','hawaii','hanoi','hcmc','da-nang','hangzhou','bhutan','egypt'];
 window.__banner=()=>{const seg=location.pathname.replace(/^\/vi(?=\/|$)/,'').split('/').filter(Boolean)[0]||'',p=POOL[seg]||ALL,k=p[Math.floor(Math.random()*p.length)];
  document.querySelectorAll('.pagehero,.casehero,.sc-hero,.article-heading').forEach(e=>e.style.setProperty('--bn','url(/assets/hero-'+k+'.webp)'))};
 new MutationObserver(()=>{window.__banner()}).observe(document.querySelector('main')||document.body,{childList:true});
})();
render(location.pathname+location.search+location.hash);
})();

/* ---------- scroll to top ---------- */
(()=>{const b=document.createElement('button');b.className='to-top';b.type='button';b.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
const lab=()=>{const t=document.documentElement.lang==='vi'?'Lên đầu trang':'Back to top';b.setAttribute('aria-label',t);b.title=t};lab();
b.onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
const on=()=>{b.classList.toggle('show',scrollY>500);lab()};addEventListener('scroll',on,{passive:true});on();document.body.append(b)})();

/* chat widget: same 6px corners as the site's buttons */
(()=>{let n=0;const t=setInterval(()=>{const w=document.querySelector('jason-widget');if(w){w.style.setProperty('--button-radius','999px');w.style.setProperty('--icon-button-radius','999px');const r=w.shadowRoot;if(r&&!r.querySelector('#jade-corners')){const s=document.createElement('style');s.id='jade-corners';s.textContent='.tag,.suggestions>button{border-radius:999px!important}.card{border:1.5px solid #cfe0c8!important;box-shadow:none!important;border-radius:20px!important;background:#fff!important;transition:transform .2s,box-shadow .2s}.card:hover{transform:translateY(-3px);box-shadow:0 14px 30px rgba(18,58,34,.14)!important}.card img{height:112px!important}.card b{font-family:"Baloo 2",Figtree,Arial,sans-serif!important;font-weight:700!important;font-size:16px!important;line-height:1.2!important;color:#10281a!important}.card span{font-size:13px!important;line-height:1.45!important;color:#5d7566!important}.cards{align-items:flex-start!important}.card:not(:has(img)){width:auto!important;min-width:0!important;padding:0!important;flex-direction:row!important;align-items:center!important;border-radius:999px!important;background:#e0efd9!important;border-color:#cfe0c8!important}.card:not(:has(img))>:not(img){padding:11px 18px!important}.card:not(:has(img)) b{margin:0!important;white-space:nowrap}.card:not(:has(img)) b::after{content:" \2192";font-family:Figtree,Arial,sans-serif}.card:not(:has(img)) span{display:none!important}@media(max-width:760px){.ui-launcher-note .suggestions{display:none!important}}';r.append(s)}if(r&&r.querySelector('#jade-corners')){clearInterval(t)}}else if(++n>80)clearInterval(t)},250)})();

/* ---------- intro: night sky, falling star, star-shaped zoom into the home page ---------- */
(()=>{
  const p=location.pathname.replace(/\/+$/,'');
  if(p!==''&&p!=='/vi')return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,R=(a,b)=>a+rnd()*(b-a);
  const S4=(r)=>`M0-${r}L${r*.26}-${r*.26}L${r} 0L${r*.26} ${r*.26}L0 ${r}L-${r*.26} ${r*.26}L-${r} 0L-${r*.26}-${r*.26}Z`;
  let st='';
  for(let i=0;i<110;i++){const x=R(0,1440),y=R(0,420)*R(.5,1),r=R(.6,2.1);st+=`<circle class="i-st" style="animation-delay:${R(0,3).toFixed(2)}s;animation-duration:${R(1.6,3.4).toFixed(1)}s" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#fff"/>`}
  for(let i=0;i<14;i++){const x=R(30,1410),y=R(20,380),r=R(5,10);st+=`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><path class="i-tw4" style="animation-delay:${R(0,3).toFixed(2)}s" d="${S4(r)}" fill="#fff6d8"/></g>`}
  const d=document.createElement('div');d.id='intro';d.setAttribute('aria-hidden','true');
  d.innerHTML=`<svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="i-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#030811" stop-opacity=".98"/><stop offset=".6" stop-color="#061a1c" stop-opacity=".95"/><stop offset="1" stop-color="#0b2e27" stop-opacity=".9"/></linearGradient>
    <linearGradient id="i-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe3d6"/><stop offset="1" stop-color="#f6f4ed"/></linearGradient>
    <radialGradient id="i-moon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient>
    <mask id="i-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="800"><rect width="1440" height="800" fill="#fff"/><g transform="translate(720 400)"><path class="i-hole" d="${S4(1)}" fill="#000"/></g></mask>
  </defs>
  <g mask="url(#i-mask)">
    <image href="/assets/hero-dak-lak.webp" width="1440" height="800" preserveAspectRatio="xMidYMid slice"/>
    <rect class="i-night" width="1440" height="800" fill="url(#i-night)"/>
    <g class="i-sky">${st}</g>
    <g class="i-shoot"><g class="i-blink"><path d="${S4(15)}" fill="#f2c46d"/></g></g>
  </g>
  <g transform="translate(720 400)"><g class="i-corewrap"><path class="i-core" d="${S4(1)}" fill="#f2c46d"/></g></g>
  </svg>`;
  const css=document.createElement('style');css.textContent=`
#intro{position:fixed;inset:0;z-index:2147483600;background:transparent;cursor:pointer;animation:i-out .4s ease 4.3s forwards}
#intro svg{position:absolute;inset:0;width:100%;height:100%}
#intro .i-st{animation:i-tw 2.4s ease-in-out infinite}
#intro .i-tw4,#intro .i-blink,#intro .i-corewrap{transform-box:fill-box;transform-origin:center}
#intro .i-tw4{animation:i-blink 2.6s ease-in-out infinite}
#intro .i-blink{animation:i-blink 1.1s ease-in-out infinite;filter:drop-shadow(0 0 6px #f2c46d)}
#intro .i-corewrap{animation:i-blink 1.3s ease-in-out infinite}
#intro .i-glow{animation:i-gl 3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}
#intro .i-night{animation:i-nightout 1.4s ease-in 2.9s forwards}
#intro .i-sky,#intro .i-forest{animation:i-fade 1s ease-in 3.2s forwards}
#intro .i-shoot{animation:i-shoot 2.4s cubic-bezier(.35,0,.55,1) .4s both;transform:translate(1010px,-40px)}
#intro .i-hole{transform-box:fill-box;transform-origin:center;transform:scale(0);animation:i-zoom 1.3s cubic-bezier(.65,0,.35,1) 2.9s forwards}
#intro .i-core{transform-box:fill-box;transform-origin:center;transform:scale(0);filter:drop-shadow(0 0 12px #f2c46d);animation:i-core 1.1s ease-out 2.3s forwards,i-coreout .35s ease-in 3.1s forwards}
body.intro-lock{overflow:hidden}
@keyframes i-tw{0%,100%{opacity:1}50%{opacity:.2}}
@keyframes i-blink{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.7)}}
@keyframes i-gl{from{transform:scale(.94)}to{transform:scale(1.06)}}
@keyframes i-shoot{0%{transform:translate(1010px,-40px);opacity:0}12%{opacity:1}100%{transform:translate(720px,400px);opacity:1}}
@keyframes i-core{0%{transform:scale(0);opacity:0}100%{transform:scale(30);opacity:1}}
@keyframes i-zoom{0%{transform:scale(0)}100%{transform:scale(3000)}}
@keyframes i-dawn{to{opacity:1}}
@keyframes i-nightout{to{opacity:0}}
@keyframes i-fade{to{opacity:0}}
@keyframes i-coreout{to{opacity:0}}
@keyframes i-out{to{opacity:0;visibility:hidden}}
`;
  document.head.append(css);document.body.append(d);document.body.classList.add('intro-lock');
  const end=()=>{d.remove();css.remove();document.body.classList.remove('intro-lock')};
  d.addEventListener('click',end);setTimeout(end,4900);
})();

/* project accordion (home): click a folded card to open it; arrows and dots move through the eight */
(()=>{const set=(i)=>{const w=document.querySelector('.pa-wrap');if(!w)return;const a=[...w.querySelectorAll('.pa')];i=(i+a.length)%a.length;a.forEach((e,n)=>e.classList.toggle('on',n===i));w.querySelectorAll('.pa-dots button').forEach((e,n)=>e.classList.toggle('on',n===i))};
 const cur=()=>[...document.querySelectorAll('.pa')].findIndex(e=>e.classList.contains('on'));
 document.addEventListener('click',e=>{const pa=e.target.closest('.pa');if(pa&&!pa.classList.contains('on')){e.preventDefault();e.stopPropagation();set(+pa.dataset.i);return}
  const d=e.target.closest('.pa-dots button');if(d){set(+d.dataset.i);return}
  if(e.target.closest('.pa-prev')){set(cur()-1);return}if(e.target.closest('.pa-next')){set(cur()+1)}},true);
 document.addEventListener('keydown',e=>{const pa=e.target.closest&&e.target.closest('.pa');if(pa&&!pa.classList.contains('on')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();set(+pa.dataset.i)}});
})();

/* mobile: language switch lives inside the hamburger menu */
(()=>{const mq=matchMedia('(max-width:760px)');const place=()=>{const h=document.querySelector('header'),n=h&&h.querySelector('nav'),l=document.querySelector('.lang');if(!h||!n||!l)return;if(mq.matches){if(l.parentNode!==n)n.append(l)}else if(l.parentNode!==h)h.append(l)};place();mq.addEventListener('change',place);addEventListener('load',place);document.addEventListener('click',()=>setTimeout(place,50))})();
