const projects = [
  {
    "id": "daykosh",
    "name": "DayKosh",
    "category": "Independent project",
    "intro": "I’m building a free daily planner for Android and iOS. It works offline without asking you to sign up, and your records stay on the device.",
    "detail": "The Today view brings reminders, habits and bills together. You can also log a work shift, export a timesheet or split a dinner bill with friends. These screens show the demo with sample data.",
    "tools": "Flutter · Local storage · Notifications",
    "platforms": [
      "Android",
      "iOS"
    ],
    "links": {
      "Visit DayKosh": "https://daykosh-website.vercel.app/"
    }
  },
  {
    "id": "welvors",
    "name": "Welvors",
    "links": {
      "Google Play": "https://play.google.com/store/apps/details?id=com.infynod.welvors"
    },
    "category": "Dating & events",
    "intro": "I led mobile development for Welvors at Infynod Tech. The app helps people check who they’re meeting before they make plans.",
    "detail": "I worked on matching, real-time conversations, date invitations and events. I also integrated subscriptions and in-app purchases through Google Play Billing.",
    "tools": "Flutter · GetX · WebSockets · FCM · Google Play Billing",
    "platforms": [
      "Android"
    ],
    "study": {
      "title": "Keeping conversations in sync",
      "body": "I cached conversations on the device and added automatic WebSocket reconnection for chat, typing indicators and read receipts. Push notifications cover messages that arrive in the background.",
      "result": "I connected selfie and ID checks to onboarding and added photo privacy and reporting controls. The app launched on Google Play."
    }
  },
  {
    "id": "crashpilot",
    "name": "CrashPilot",
    "category": "Developer tools",
    "intro": "I built a Dart tool that takes a Flutter crash report from Sentry or Firebase Crashlytics and locates the affected code.",
    "detail": "CrashPilot proposes a small patch, runs static analysis and tests, and can open a GitHub pull request for review. Teams can also configure a Shorebird patch workflow.",
    "tools": "Dart · Crashlytics · Sentry · Shorebird",
    "platforms": [
      "Packages"
    ],
    "links": {
      "pub.dev": "https://pub.dev/packages/crash_pilot",
      "GitHub": "https://github.com/vaibhavbadhe712/crash_pilot"
    }
  },
  {
    "id": "simplify-vms",
    "name": "Simplify VMS",
    "links": {
      "Google Play": "https://play.google.com/store/apps/details?id=com.simplifyvmsapp.mobile&hl=en_IN",
      "App Store": "https://apps.apple.com/us/app/simplifyvms/id6759705043"
    },
    "category": "Workforce management",
    "intro": "I worked on the mobile app for a US workforce management platform. A manager can follow a candidate from an open role to an active assignment.",
    "detail": "I built flows for jobs, candidate profiles, assignments and timesheets, and added localization for teams in different regions.",
    "tools": "Flutter · REST APIs · Localization",
    "platforms": [
      "Android",
      "iOS"
    ],
    "study": {
      "title": "One workflow across regions",
      "body": "I grouped Flutter code by feature and shared UI components across hiring and timesheet screens. A common REST layer and localized strings let the team support different regions.",
      "result": "I worked with the US product, backend and QA teams on the builds released through Google Play and the App Store."
    }
  },
  {
    "id": "baap-crm",
    "name": "BAAP CRM",
    "links": {
      "Google Play": "https://play.google.com/store/apps/details?id=com.baap.crm.app",
      "App Store": "https://apps.apple.com/us/app/baap-crm/id6746981287"
    },
    "category": "Field sales",
    "intro": "Field teams need customer information both on the road and back in the office. I built mobile workflows for managing leads, campaigns and invoices.",
    "detail": "The app combines location-based attendance, field tracking and offline synchronization with WhatsApp, SMS and email follow-ups.",
    "tools": "Flutter · Firebase · GPS · REST APIs",
    "platforms": [
      "Android",
      "iOS"
    ],
    "study": {
      "title": "Working without a reliable connection",
      "body": "I stored field updates locally and synchronized them when the network returned. Shared session handling kept sign-in and API errors consistent across screens.",
      "result": "Sales teams could update a lead, log calls and follow up from the field. Managers could track campaigns, assignments, invoices and reports."
    }
  },
  {
    "id": "school-book",
    "name": "School Book",
    "links": {
      "Google Play": "https://play.google.com/store/apps/details?id=com.school.book.app",
      "App Store": "https://apps.apple.com/us/app/school-book/id6791931446"
    },
    "category": "Education",
    "intro": "I built mobile workflows for students, teachers and administrators. Each role has access to the parts of the school day it manages.",
    "detail": "I worked on attendance, leave approvals, school fees and certificates. Payment integrations let families pay fees directly through the app.",
    "tools": "Flutter · Firebase · Geofencing · Payments",
    "platforms": [
      "Android",
      "iOS"
    ],
    "study": {
      "title": "One school app, different permissions",
      "body": "I used role-based navigation so families, teachers and administrators could share the app. I added geofencing for attendance and handled both successful and failed fee payments.",
      "result": "Families could check a fee payment or certificate on their phones. Teachers could review attendance and leave requests in the same app."
    }
  },
  {
    "id": "officebook-hrms",
    "name": "OfficeBook HRMS",
    "links": {
      "Google Play": "https://play.google.com/store/apps/details?id=com.baapcompany.officebook.hrms",
      "App Store": "https://apps.apple.com/us/app/officebook-hrms/id6757068529"
    },
    "category": "Human resources",
    "intro": "I worked on attendance, shift tracking and leave approvals for OfficeBook. Employees can log their hours and check remaining leave in the app.",
    "detail": "I integrated an AI chat assistant that answers questions about company policies, shifts and leave balances.",
    "tools": "Flutter · GPS · Firebase · LLM APIs · Streaming responses",
    "platforms": [
      "Android",
      "iOS"
    ],
    "study": {
      "title": "From check-in to leave approval",
      "body": "I validated GPS check-ins and calculated working hours across shifts. I used Firebase Cloud Messaging for approval updates and added fallback replies to the assistant.",
      "result": "Employees could review attendance and request leave. Managers could approve those requests and the app notified employees of the decision."
    }
  },
  {
    "id": "strawberry-ems",
    "name": "Strawberry EMS",
    "links": {
      "Google Play": "https://play.google.com/store/apps/details?id=com.strawberry.ems",
      "App Store": "https://apps.apple.com/us/app/strawberry-ems/id6779705728"
    },
    "category": "Employee management",
    "intro": "I worked on a mobile staff management app for educational institutions.",
    "detail": "I connected attendance, payroll and document management to the staff workflows through REST APIs.",
    "tools": "Flutter · Firebase · REST APIs",
    "platforms": [
      "Android",
      "iOS"
    ]
  },
  {
    "id": "goyant",
    "name": "Goyant",
    "links": {
      "Google Play": "https://play.google.com/store/apps/details?id=com.goyant.travel",
      "App Store": "https://apps.apple.com/us/app/goyant/id6774471324"
    },
    "category": "Travel & bookings",
    "intro": "Goyant helps visitors find and book local experiences and transport in Goa.",
    "detail": "I worked on discovery and booking flows for taxis, rentals, cafés and events. Recommendations use travel preferences, live vendor availability and location.",
    "tools": "Flutter · REST APIs · Location",
    "platforms": [
      "Android",
      "iOS"
    ]
  },
  {
    "id": "goyant-business",
    "name": "Goyant Business",
    "links": {
      "Google Play": "https://play.google.com/store/apps/details?id=com.goyant.business.app",
      "App Store": "https://apps.apple.com/us/app/goyant-business/id6774471933"
    },
    "category": "Vendor operations",
    "intro": "I worked on the provider side of Goyant so local businesses in Goa can manage their own services.",
    "detail": "The app connects listing management and booking requests with an earnings dashboard for service providers.",
    "tools": "Flutter · REST APIs · Booking management",
    "platforms": [
      "Android",
      "iOS"
    ]
  },
  {
    "id": "treecoin",
    "name": "Treecoin",
    "links": {
      "Google Play": "https://play.google.com/store/apps/details?id=com.treecoin.app"
    },
    "category": "Finance",
    "intro": "I built workflows for a loan management app used by customers and agents.",
    "detail": "The app connects customer onboarding and loan applications with repayment schedules. Agents can manage loan products, review summaries and track performance on a dashboard.",
    "tools": "Flutter · REST APIs · Secure storage",
    "platforms": [
      "Android"
    ]
  },
  {
    "id": "janhit",
    "name": "Janhit",
    "links": {
      "Google Play": "https://play.google.com/store/apps/details?id=com.government.janhit",
      "App Store": "https://apps.apple.com/us/app/%E0%A4%9C%E0%A4%A8%E0%A4%B9-%E0%A4%A4/id6763272223"
    },
    "category": "Civic services",
    "intro": "I worked on an app that lets residents report local problems such as damaged roads, water outages and waste collection issues.",
    "detail": "A resident can submit a photo and a location, then follow the status of the complaint in the app.",
    "tools": "Flutter · Location · Photo uploads",
    "platforms": [
      "Android",
      "iOS"
    ]
  },
  {
    "id": "marathi-shala",
    "name": "Marathi Shala",
    "links": {},
    "category": "Language learning",
    "intro": "Marathi Shala helps learners practise Marathi on Android.",
    "detail": "I worked on the mobile experience for structured lessons and interactive exercises.",
    "tools": "Flutter · Android",
    "platforms": [
      "Android"
    ]
  },
  {
    "id": "rm-drip-dealer",
    "name": "RM Drip Dealer",
    "links": {
      "Google Play": "https://play.google.com/store/apps/details?id=com.rmdrip.dealer"
    },
    "category": "Agriculture",
    "intro": "I built Android workflows for dealers who manage agricultural product orders and invoices.",
    "detail": "The mobile app connects ordering and invoicing with business records through a REST API.",
    "tools": "Flutter · REST APIs · Android",
    "platforms": [
      "Android"
    ]
  },
  {
    "id": "toast",
    "name": "toast_service",
    "category": "Flutter package",
    "intro": "I published toast_service to make short, consistent status messages easier to add to Flutter apps.",
    "detail": "Developers can change the colors, icons, duration and entry animation to match their app. Messages can dismiss automatically.",
    "tools": "Dart · Flutter · Animation",
    "platforms": [
      "Packages"
    ],
    "links": {
      "pub.dev": "https://pub.dev/packages/toast_service",
      "GitHub": "https://github.com/vaibhavbadhe712/toast_service"
    }
  }
];

const get = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu = get('#menu'), toggle = get('#toggle-menu');
function openMenu(on) {
  menu.classList.toggle('is-open',on);
  toggle.setAttribute('aria-expanded',String(on));
  toggle.setAttribute('aria-label',on ? 'Close navigation' : 'Open navigation');
}
toggle.addEventListener('click',()=>openMenu(!menu.classList.contains('is-open')));
document.addEventListener('click',e => { if (!toggle.contains(e.target)) openMenu(false); });
document.addEventListener('keydown',e => {
  if(e.key==='Escape' && menu.classList.contains('is-open')) { openMenu(false); toggle.focus(); }
});
const sections=all('main > section');
const navLinks=all('#menu a, .talk');
let current;
function markSection() {
  const id=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-5 ? 'contact'
    : sections.filter(s=>s.getBoundingClientRect().top<window.innerHeight*.28).pop()?.id || 'home';
  if(current===id) return;
  current=id;
  for(const a of navLinks){
    if(a.hash==='#'+id) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
addEventListener('scroll',markSection,{passive:true});
addEventListener('resize',markSection);
markSection();

const detail=get('#detail');
const icon=id=>'<svg class="ico" aria-hidden="true"><use href="#i-'+id+'"/></svg>';
const isTool = p => p.platforms.includes('Packages');
function thumbnail(p) {
  if(isTool(p)) return '<span class="thumbnail">'+icon(p.id==='toast'?'toast':'terminal')+'</span>';
  const file=p.id==='daykosh'?'daykosh.svg':p.id+'-icon.webp';
  return '<img class="thumbnail" src="/assets/work/'+file+'" alt="">';
}
let filter='All', selected=[];
const cards=all('.project');
const counter=get('#matches');
const portfolioRows=all('.entry');
let previewItem;
function selectProjects(value) {
  filter=value;
  selected=projects.filter(p=>filter==='All'||p.platforms.includes(filter));
  const ids=new Set(selected.map(p=>p.id));
  cards.forEach(card=>{
    const show=ids.has(card.querySelector('[data-project]').dataset.project);
    card.hidden=!show;
  });
  all('[data-filter]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.filter===filter)));
  counter.textContent=selected.length+' projects shown';
  updateHeading();
  const first=portfolioRows.find(row=>!row.hidden);
  get('.work-index').hidden=!first;
  previewWork(first);

}
function updateHeading(){
  get('.index-title').hidden=get('#project-list').dataset.layout==='list'||!cards.some(card=>card.matches('.spotlight')&&!card.hidden);
}
// One preview follows pointer, keyboard focus and scroll.
function previewWork(row){
  if(!row||previewItem===row)return;
  previewItem?.classList.remove('previewing');
  previewItem=row;
  row.classList.add('previewing');
  const view=get('#index-art');
  view.className=row.querySelector('button').dataset.project;
  view.replaceChildren(row.querySelector('template').content.cloneNode(true));
  view.querySelectorAll('img').forEach(image=>image.loading='eager');
  get('#peek-name').textContent=row.querySelector('h3').textContent;
  get('#peek-copy').textContent=row.querySelector('p').textContent;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    view.animate([{opacity:.55,transform:'translateY(8px) scale(.975)'},{opacity:1,transform:'none'}],
      {duration:330,easing:'cubic-bezier(.22,.68,.3,1)'});
  }
}
portfolioRows.forEach(row=>{
  row.addEventListener('pointerenter',()=>previewWork(row));
  row.addEventListener('focusin',()=>previewWork(row));
});
let pendingPreview=false;
function followWork(){
  pendingPreview=false;
  if(get('#project-list').dataset.layout==='list'||innerWidth<=790)return;
  const list=get('.index-rows');
  const bounds=list.getBoundingClientRect();
  if(bounds.top>innerHeight||bounds.bottom<0||list.matches(':hover,:focus-within'))return;
  const rows=portfolioRows.filter(row=>!row.hidden);
  previewWork(rows.find(row=>row.getBoundingClientRect().bottom>innerHeight*.47)||rows.at(-1));
}
addEventListener('scroll',()=>{
  if(pendingPreview)return;
  pendingPreview=true;
  requestAnimationFrame(followWork);
},{passive:true});
function enterCards(){
  if(reduced.matches)return;
  cards.filter(card=>!card.hidden).forEach((card,index)=>{
    const bounds=card.getBoundingClientRect();
    if(bounds.top>innerHeight || bounds.bottom<0)return;
    card.animate([{opacity:.35,transform:'translateY(9px)'},{opacity:1,transform:'none'}],
      {duration:320,delay:Math.min(index*43,200),fill:'backwards',easing:'ease-out'});
  });
}
selectProjects('All');
all('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
  if(filter===btn.dataset.filter)return;
  selectProjects(btn.dataset.filter);
  enterCards();
  markSection();
}));
all('[data-view]').forEach(btn=>btn.addEventListener('click',()=>{
  if(btn.getAttribute('aria-pressed')==='true')return;
  get('#project-list').dataset.layout=btn.dataset.view;
  updateHeading();
  all('[data-view]').forEach(choice=>choice.setAttribute('aria-pressed',String(choice===btn)));
  enterCards();
}));
let active=0;
function step(amount){
  const index=(active+amount+selected.length)%selected.length;
  openDetail(selected[index].id);
}
get('#prev').addEventListener('click',()=>step(-1));
get('#next').addEventListener('click',()=>step(1));
detail.addEventListener('keydown',e=>{
  if(e.target.closest('.screens') || e.altKey || e.metaKey || e.ctrlKey)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();
    step(e.key==='ArrowRight'?1:-1);
  }
});
function openDetail(id) {
  const p=projects.find(project=>project.id===id);
  if(!p) return;
  const links=Object.entries(p.links).map(([key,href],i)=>
    '<a class="btn small '+(i===0?'primary':'')+'" href="'+href+'" target="_blank" rel="noopener">'+key+'</a>'
  ).join('');
  let media='';
  if(!isTool(p)){
    const files=id==='daykosh'?['home.webp','live.webp','money.webp']:
      id==='welvors'?['welvors-6.webp','welvors-1.webp','welvors-3.webp']:
      [id+'-graphic.'+(['treecoin','marathi-shala'].includes(id)?'jpg':'png')];
    const captions=id==='daykosh'?['Today','Timesheets','Expenses']:['Trust Score','Date plans','Events'];
    media='<div class="screens" tabindex="0" role="group" aria-label="Project gallery">'+files.map((f,i)=>'<img src="/assets/work/'+f+'" alt="'+p.name+' '+(files.length===1?'project preview':captions[i])+'">').join('')+'</div>';
  }
  const study=p.study?'<section class="case-study"><h3>'+p.study.title+'</h3><p>'+p.study.body+
    '</p><p>'+p.study.result+'</p></section>':'';
  get('#project-name').textContent=p.name;
  get('#project-detail').innerHTML='<div class="detail-copy"><div class="project-tag">'+thumbnail(p)+
    '<span>'+p.category+(isTool(p)?'':' · '+p.platforms.join(' & '))+'</span></div><p>'+p.intro+'</p><p>'+p.detail+
    '</p><div class="tools">'+p.tools+'</div><div class="links">'+links+'</div></div>'+media+study;
  active=selected.indexOf(p);
  get('#position').textContent=(active+1)+' / '+selected.length;
  if(!detail.open) detail.showModal();
  else if(!reduced.matches)get('#project-detail').animate([{opacity:.45},{opacity:1}],{duration:220});
  detail.scrollTop=0;
}
document.addEventListener('click',e=>{
  const card=e.target.closest('[data-project]');
  if(card)openDetail(card.dataset.project);
});
all('dialog').forEach(d=>{
  d.querySelector('.close').addEventListener('click',()=>d.close());
  d.addEventListener('click',e=>{
    if(e.target!==d)return;
    const r=d.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)d.close();
  });
});

let noticeTimer;
function notify(message) {
  const el=get('#notice');
  clearTimeout(noticeTimer);
  el.textContent=message;
  el.classList.add('show');
  noticeTimer=setTimeout(()=>el.classList.remove('show'),3100);
}
get('#copy').addEventListener('click',async()=>{
  const address=get('.email a');
  try{
    await navigator.clipboard.writeText(address.textContent);
    notify('Email address copied');
  }catch{
    const range=document.createRange();
    range.selectNodeContents(address);
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    let copied=false;
    try{copied=document.execCommand('copy');}catch{}
    if(copied)selection.removeAllRanges();
    notify(copied?'Email address copied':'Email selected. Use Copy to save it.');
  }
});
const toastExamples=['Payment successful','Unable to sync. Try again.','Location updated','Invoice saved'];
let toastIndex=0;
get('#preview-toast').addEventListener('click',()=>{
  notify(toastExamples[toastIndex]+' · Demo');
  toastIndex=(toastIndex+1)%toastExamples.length;
});
get('#compose').addEventListener('click',()=>get('#inquiry').showModal());
get('#contact-form').addEventListener('submit',event=>{
  event.preventDefault();
  const form=new FormData(event.currentTarget);
  const message=form.get('message').trim()+'\n\n'+form.get('name').trim()+'\n'+form.get('email').trim();
  location.href=get('.email a').href+'?subject='+encodeURIComponent(form.get('subject').trim())+'&body='+encodeURIComponent(message);
});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
get('#replay').addEventListener('click',()=>{
  if(reduced.matches){notify('Example patch ready for review');return;}
  const output=get('#output');
  output.classList.remove('running');
  void output.offsetWidth;
  all('#output p').forEach((line,index)=>line.style.setProperty('--delay',(index*385+160)+'ms'));
  output.classList.add('running');
});
const art=get('.artboard');
get('.hero').addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||reduced.matches)return;
  const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  art.style.setProperty('--x',x*12+'px');
  art.style.setProperty('--y',y*10+'px');
});
get('.hero').addEventListener('pointerleave',()=>{art.style.removeProperty('--x');art.style.removeProperty('--y')});
get('#year').textContent=new Date().getFullYear();

const puneTime=new Intl.DateTimeFormat('en-IN',{hour:'numeric',minute:'2-digit',hour12:true,timeZone:'Asia/Kolkata'});
function updateClock(){
  get('#pune-time').textContent=puneTime.format(new Date()).toUpperCase()+' IST';
}
updateClock();
setInterval(updateClock,30000);

// Filter by skills, proficiency or discipline without hiding other skills in a matching group.
const skillGroups=all('.skill-group');
const findSkill=get('#find-skill');
const levels=get('#levels');
levels.addEventListener('click',()=>{
  const on=levels.getAttribute('aria-pressed')!=='true';
  levels.setAttribute('aria-pressed',on);
  get('#skill-grid').classList.toggle('with-levels',on);
});
const normalizeSkill=value=>value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
function filterSkills(){
  const query=normalizeSkill(findSkill.value);
  get('#skill-grid').classList.toggle('level-result',!!query && all('.skill-group dt').some(label=>normalizeSkill(label.textContent).includes(query)));
  let shown=0;
  for(const group of skillGroups){
    const match=!query || Array.from(group.querySelectorAll("h3, dt, dd span")).some(el=>normalizeSkill(el.textContent).includes(query));
    group.hidden=!match;
    if(match)shown++;
    group.querySelectorAll('dd span').forEach(el=>{
      el.classList.toggle('match',!!query && normalizeSkill(el.textContent).includes(query));
    });
  }
  get('#skill-result').textContent=shown+' skill '+(shown===1?'group':'groups')+' shown';
  get('#no-skills').hidden=shown!==0;
  markSection();
}
findSkill.addEventListener('input',filterSkills);
get('#clear-skill').addEventListener('click',()=>{
  findSkill.value='';
  filterSkills();
  findSkill.focus();
});

// Prewritten product examples.
all('[data-case]').forEach(choice=>choice.addEventListener('click',()=>{
  if(choice.getAttribute('aria-pressed')==='true')return;
  all('[data-case]').forEach(btn=>btn.setAttribute('aria-pressed',btn===choice));
  all('[data-demo]').forEach(panel=>{
    panel.hidden=choice.dataset.case!==panel.dataset.demo;
    if(panel.hidden||reduced.matches)return;
    panel.querySelectorAll('h4,.prompt,.reply,.case-notes').forEach((line,i)=>{
      line.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],
        {duration:320,delay:i*92,easing:'ease-out',fill:'backwards'});
    });
  });
}));

// Keep each original certificate address usable with JavaScript disabled.
const credentials=all('.credential');
const certViewer=get('#credential');
const zoom=get('#zoom');
const certScreen=get('.cert-view');
let certIndex=0;
const principal=all('.cert-gallery .credential');
const papers=get('.papers');
const sheets=principal.map((item,i)=>{
  const paper=item.querySelector('.paper');
  papers.appendChild(paper);
  paper.dataset.place=i;
  return paper;
});
function frontSheet(index){
  const order=[index,...sheets.map((_,i)=>i).filter(i=>i!==index)];
  principal.forEach((item,i)=>{
    sheets[i].dataset.place=order.indexOf(i);
    item.classList.toggle('current-sheet',i===index);
  });
}
principal.forEach((item,i)=>{
  item.addEventListener('pointerenter',()=>frontSheet(i));
  item.addEventListener('focus',()=>frontSheet(i));
});
frontSheet(0);
papers.addEventListener('click',()=>principal.find(item=>item.classList.contains('current-sheet')).click());
function resetZoom(){
  zoom.setAttribute('aria-pressed','false');
  certScreen.scrollTo(0,0);
}
function showCertificate(index){
  certIndex=(index+credentials.length)%credentials.length;
  const item=credentials[certIndex];
  if(certIndex<principal.length)frontSheet(certIndex);
  const info=item.dataset;
  const title=item.querySelector('strong').textContent;
  const image=get('#cert-image');
  const issuer=get('#cert-verify');
  get('#credential-title').textContent=title;
  get('#cert-meta').textContent=info.issued;
  get('#cert-topics').textContent=info.topics;
  get('#cert-code').textContent=(info.code==='WOW-AI-FLUTTER-FDP'?'Program reference · ':'Credential ID · ')+info.code;
  get('#cert-open').href=item.href;
  issuer.href=info.ref;
  issuer.textContent=info.ref.includes('linkedin.com/')?'View on LinkedIn':
    info.ref.includes('coursera.org')?'Verify on Coursera':'Verify on Claude Academy';
  get('#cert-pos').textContent=(certIndex+1)+' of '+credentials.length;
  resetZoom();
  image.alt=title+' · Vaibhav Badhe';
  image.src=item.href;
  if(!certViewer.open)certViewer.showModal();
  certViewer.scrollTop=0;
}
credentials.forEach((item,i)=>item.addEventListener('click',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||!certViewer.showModal)return;
  e.preventDefault();
  showCertificate(i);
}));
get('#cert-image').addEventListener('load',e=>{
  if(!reduced.matches && certViewer.open)e.target.animate(
    [{opacity:.4,transform:'scale(.985)'},{opacity:1,transform:'none'}],{duration:250,easing:'ease-out'});
});
zoom.addEventListener('click',e=>{
  if(zoom.getAttribute('aria-pressed')==='true'){resetZoom();return;}
  const bounds=get('#cert-image').getBoundingClientRect();
  const x=e.detail?(e.clientX-bounds.left)/bounds.width:.5;
  const y=e.detail?(e.clientY-bounds.top)/bounds.height:.5;
  zoom.setAttribute('aria-pressed','true');
  certScreen.scrollTo(zoom.offsetWidth*x-certScreen.clientWidth/2,zoom.offsetHeight*y-certScreen.clientHeight/2);
});
get('#cert-prev').addEventListener('click',()=>showCertificate(certIndex-1));
get('#cert-next').addEventListener('click',()=>showCertificate(certIndex+1));
certViewer.addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||zoom.getAttribute('aria-pressed')==='true')return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();
    showCertificate(certIndex+(e.key==='ArrowRight'?1:-1));
  }
});

function countStats(){
  const numbers=all('.numbers dd').map(dd=>({node:dd.firstChild,max:Number(dd.firstChild.data)}));
  const started=performance.now();
  function paint(now){
    const t=reduced.matches?1:Math.min(1,Math.max(0,(now-started)/850));
    numbers.forEach(({node,max})=>node.data=Math.round(max*(1-(1-t)**3)));
    if(t<1)requestAnimationFrame(paint);
  }
  requestAnimationFrame(paint);
}

if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    let order=0;
    for(const {target,isIntersecting} of entries){
      if(!isIntersecting)continue;
      observer.unobserve(target);
      if(reduced.matches)continue;
      if(target.matches('.numbers'))countStats();
      const delay=Math.min(order++,4)*56;
      const isPaper=target.matches('.cert-gallery .credential');
      target.animate([
        {opacity:.35,transform:'translateY('+(isPaper?24:15)+'px)'},{opacity:1,transform:'none'}
      ],{duration:isPaper?620:490,delay,fill:'backwards',easing:'cubic-bezier(.2,.7,.25,1)'});
      if(target.matches('.process')){
        target.querySelectorAll('li').forEach((step,i)=>step.animate(
          [{opacity:.15,transform:'translateX(-9px)'},{opacity:1,transform:'none'}],
          {duration:340,delay:i*76+100,fill:'backwards',easing:'ease-out'}));
      }
    }
  },{threshold:.05});
  all('.project,.crash,.toast-service,.about-top,.numbers,.process,.skill-group,.applied,.papers,.credential,.milestones article,.timeline article,.contact-text,.foot-grid').forEach(el=>observer.observe(el));
}
