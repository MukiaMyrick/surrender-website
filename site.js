
// Keep the newsletter reachable throughout existing SURRENDER pages, including older devotional pages.
document.querySelectorAll('nav.links').forEach(nav=>{
  if(nav.querySelector('a[href^="newsletter.html"]'))return;
  const link=document.createElement('a');link.href='newsletter.html';link.textContent='Newsletter';
  const devotionals=[...nav.querySelectorAll('a')].find(a=>a.getAttribute('href')?.startsWith('devotionals.html'));
  if(devotionals)devotionals.insertAdjacentElement('afterend',link);else nav.append(link);
});
document.querySelectorAll('.footer-grid').forEach(footer=>{
  const explore=[...footer.querySelectorAll('h3')].find(h=>h.textContent.trim()==='Explore')?.parentElement;
  if(explore && !explore.querySelector('a[href="newsletter.html"]')){
    const a=document.createElement('a');a.href='newsletter.html';a.textContent='Newsletter';
    const devotional=[...explore.querySelectorAll('a')].find(x=>x.getAttribute('href')?.startsWith('devotionals.html'));
    if(devotional)devotional.insertAdjacentElement('afterend',a);else explore.append(a);
  }
});
document.querySelector('.menu-btn')?.addEventListener('click',()=>{const m=document.querySelector('.links');m.classList.toggle('open');document.querySelector('.menu-btn').setAttribute('aria-expanded',m.classList.contains('open'))});
const path=window.location.pathname.split('/').pop()||'index.html';document.querySelectorAll('.links a').forEach(a=>{const target=new URL(a.getAttribute('href'),location.href).pathname.split('/').pop();if(target===path||(path.startsWith('devotional-')&&target==='devotionals.html'))a.classList.add('active');if(a.textContent.trim().toLowerCase()==='courses')a.remove()});
document.querySelectorAll('[data-journal]').forEach(el=>{const k='surrender-journal-'+el.dataset.journal;el.value=localStorage.getItem(k)||'';el.addEventListener('input',()=>localStorage.setItem(k,el.value))});
document.querySelectorAll('[data-complete]').forEach(el=>{const k='surrender-complete-'+el.dataset.complete;el.checked=localStorage.getItem(k)==='yes';el.addEventListener('change',()=>{localStorage.setItem(k,el.checked?'yes':'no');updateProgress()})});function updateProgress(){let boxes=[...document.querySelectorAll('[data-complete]')];let done=boxes.filter(b=>b.checked).length;let n=document.querySelector('#progress');if(n)n.textContent=done+' of '+boxes.length+' introductory lessons completed'}updateProgress();
document.querySelectorAll('[data-demo-form]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const msg=f.querySelector('.notice');msg.textContent='This is a website preview. Email subscriptions and form delivery need to be connected to an email service before launch. No information was submitted.';msg.classList.add('show')}));

/* Private journal email: opens the visitor's own email app; no entry is sent or stored by this site. */
document.querySelectorAll('textarea[data-journal]').forEach(()=>{}); 
if(document.querySelector('textarea[data-journal]')) {
  const journalFields=[...document.querySelectorAll('textarea[data-journal]')];
  const last=journalFields[journalFields.length-1];
  const panel=document.createElement('section');
  panel.setAttribute('aria-label','Email my reflections');
  panel.style.cssText='margin:25px 0;padding:24px;border:1px solid #c49c60;border-radius:15px;background:#fffaf3;color:#432516';
  panel.innerHTML='<h3 style="margin:0 0 9px">Keep Your Reflection</h3><p style="margin:0 0 15px">Email your journal responses to yourself to revisit later.</p><label for="reflection-email"><strong>Your email address</strong></label><input id="reflection-email" type="email" autocomplete="email" placeholder="you@example.com" style="display:block;width:100%;max-width:420px;padding:12px;margin:8px 0 14px;border:1px solid #a6886e;border-radius:7px"><button type="button" class="btn" id="email-reflection">Email My Reflection →</button><p class="small" style="margin-top:14px">This opens your own email app with your reflections pre-filled. Review the email and press Send there; nothing is automatically emailed or uploaded to SURRENDER. Avoid including sensitive information if your email is shared.</p><p class="small" id="email-reflection-status" role="status"></p>';
  const note=last.nextElementSibling;
  (note && note.tagName==='DIV' ? note : last).insertAdjacentElement('afterend',panel);
  panel.querySelector('#email-reflection').addEventListener('click',()=>{
    const email=panel.querySelector('#reflection-email');
    const status=panel.querySelector('#email-reflection-status');
    if(!email.value.trim() || !email.checkValidity()){email.reportValidity();status.textContent='Enter a valid email address first.';return;}
    const title=document.querySelector('main h1')?.textContent.trim()||'SURRENDER Devotional';
    const reflections=journalFields.map((field,i)=>{
      const label=document.querySelector('label[for="'+field.id+'"]')?.textContent.trim()||('Question '+(i+1));
      return label+'\n'+(field.value.trim()||'(No response written)');
    }).join('\n\n');
    const body='SURRENDER — To Become. To Walk in Purpose. To Impact.\n'+title+'\n\n'+reflections+'\n\nSaved from '+location.href;
    const mailto='mailto:'+encodeURIComponent(email.value.trim())+'?subject='+encodeURIComponent('My SURRENDER Reflection — '+title)+'&body='+encodeURIComponent(body);
    if(mailto.length>8000){status.textContent='Your reflection is too long for an email link. Copy your responses into your email app instead.';return;}
    status.textContent='Opening your email app. Review the draft and press Send to email it to yourself.';
    window.location.href=mailto;
  });
}


function getSurrenderFeaturedDay(){
  const fmt=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'});
  const p=Object.fromEntries(fmt.formatToParts(new Date()).filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));
  const day=Math.floor((Date.UTC(+p.year,+p.month-1,+p.day)-Date.UTC(2027,0,1))/86400000)-(Number(p.hour)<7?1:0);
  return day; // no repeat of Day 4's worship video on later unpublished days
}
/* SURRENDER worship video: official YouTube embed; browsers generally mute autoplay. */
document.querySelectorAll('[data-worship-player]').forEach((panel)=>{
  // First four daily assignments follow the worship list in the uploaded
  // SURRENDER: 21 Days of Surrender & Transformation devotional journal.
  // Exact YouTube links are published artist lyric/music videos.
  const songs=[
    {id:'9UHVqjSJ13g',name:'Know You',artist:'Koryn Hawthorne feat. Steffany Gretzinger',reason:'Day 1 — Worship from your devotional journal: Know You.'},
    {id:'9E_OO5HpGPk',name:'Slow Me Down',artist:'Charles Weems',reason:'Day 2 — Worship from your devotional journal: Slow Down (official song title: Slow Me Down).'},
    {id:'DfY2y6AeDn0',name:'Another Surrender',artist:'Naomi Raine / Woman Evolve Worship',reason:'Day 3 — Worship from your devotional journal: Another Surrender.'},
    {id:'ulFGXnASE4Q',name:'Fear Is Not My Future',artist:'Maverick City Music & Kirk Franklin',reason:'Day 4 — Worship from your devotional journal: Fear Is Not My Future.'}
  ];
  const selected=panel.dataset.worshipIndex;
  const dayIndex=selected!==undefined ? Math.max(0,Math.min(songs.length-1,Number(selected))) : getSurrenderFeaturedDay();
  const song=songs[dayIndex];
  if(!song){
    // An unpublished day must not accidentally reuse the last published song.
    const section=panel.closest('.worship-section');
    if(section)section.hidden=true;
    else panel.hidden=true;
    return;
  }
  const set=(selector,value)=>{const el=panel.querySelector(selector);if(el)el.textContent=value;};
  set('[data-worship-theme]','Featured worship for your devotional');
  set('[data-worship-title]',song.name);
  set('[data-worship-artist]',song.artist);
  set('[data-worship-reason]',song.reason);
  const link=panel.querySelector('[data-worship-link]');
  if(link)link.href='https://www.youtube.com/watch?v='+song.id;
  const slot=panel.querySelector('[data-worship-video]');
  const btn=panel.querySelector('[data-worship-play]');
  if(!slot||!btn)return;
  const frame=document.createElement('iframe');
  frame.title=song.name+' — '+song.artist+' (worship music video)';
  frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen=true;
  frame.loading='eager';
  frame.referrerPolicy='strict-origin-when-cross-origin';
  frame.src='https://www.youtube-nocookie.com/embed/'+song.id+'?autoplay=1&mute=1&playsinline=1&rel=0';
  slot.replaceChildren(frame);
  btn.textContent='🔊 Play with sound';
  btn.addEventListener('click',()=>{
    frame.src='https://www.youtube-nocookie.com/embed/'+song.id+'?autoplay=1&mute=0&playsinline=1&rel=0';
    btn.textContent='↻ Restart with sound';
  });
  const note=panel.querySelector('.worship-note');
  if(note)note.textContent='The video starts muted when your browser permits autoplay. Choose “Play with sound” to hear worship music. Some browsers may require pressing Play within YouTube.';
});


/* SURRENDER devotional release schedule — display only on/after 7 AM Eastern.
   Actual devotional HTML pages are published separately by GitHub Actions.
   Never rely on hiding links to protect unreleased page content. */
(function(){
  // Days 1–4 have approved pages in the scheduled release workflow.
  // Days 5–13 are calendar placeholders until the user's original EmailOctopus
  // content is recovered and approved. Do not announce them as published.
  const days=[
    {t:'The Power of Surrender',scripture:'Proverbs 3:5–6',desc:'Place your trust in God, even when you cannot see how everything will unfold.',cls:'sunset',approved:true},
    {t:'Letting Go of What You Cannot Control',scripture:'1 Peter 5:7',desc:"Release worry and allow God's peace to guide your next step.",cls:'warm',approved:true},
    {t:'Becoming Who God Created You to Be',scripture:'2 Corinthians 5:17',desc:'Embrace renewal and the identity you are growing into.',cls:'garden',approved:true},
    {t:'Walking in Purpose',scripture:'Ephesians 2:10',desc:'Take the next faithful step toward meaningful impact.',cls:'walk',approved:true},
    {t:'Faith in the Waiting',scripture:'Isaiah 40:31',desc:'Devotional is being prepared from the original email.',cls:'warm',approved:false},
    {t:"Trusting God When It Doesn't Make Sense",scripture:'',desc:'Awaiting original email content.',cls:'garden',approved:false},
    {t:'Renewing Your Mind',scripture:'',desc:'Awaiting original email content.',cls:'sunset',approved:false},
    {t:'Healing From What Hurt You',scripture:'',desc:'Awaiting original email content.',cls:'warm',approved:false},
    {t:'The Freedom of Forgiveness',scripture:'',desc:'Awaiting original email content.',cls:'garden',approved:false},
    {t:'Breaking Unhealthy Cycles',scripture:'',desc:'Awaiting original email content.',cls:'walk',approved:false},
    {t:'Releasing the Spirit of Fear',scripture:'',desc:'Awaiting original email content.',cls:'sunset',approved:false},
    {t:'Learning to Trust Again',scripture:'',desc:'Awaiting original email content.',cls:'warm',approved:false},
    {t:'Guarding Your Heart Without Hardening It',scripture:'',desc:'Awaiting original email content.',cls:'garden',approved:false}
  ];
  const format=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'});
  const parts=Object.fromEntries(format.formatToParts(new Date()).filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));
  const start=Date.UTC(2027,0,1);
  const today=Date.UTC(Number(parts.year),Number(parts.month)-1,Number(parts.day));
  const offset=Math.floor((today-start)/86400000);
  const due=Math.max(0,Math.min(days.length,offset+(Number(parts.hour)>=7?1:0)));
  const published=days.map((d,i)=>Boolean(d.approved&&i<due));
  const current=[...published].lastIndexOf(true);
  const released=current+1;
  const write=(q,v)=>document.querySelectorAll(q).forEach(el=>el.textContent=v);
  if(!released){
    write('[data-todays-day]','Devotional launch · January 1, 2027');
    write('[data-todays-title]','Your Daily Surrender Begins Soon');
    write('[data-todays-scripture]','A new Scripture focus each morning');
    write('[data-todays-desc]','The first devotional opens January 1, 2027 at 7:00 AM Eastern. Future devotionals stay locked until their release.');
    write('[data-todays-art-title]','Coming January 1');
    document.querySelectorAll('[data-todays-link]').forEach(link=>{link.hidden=true;link.removeAttribute('href')});
    write('[data-todays-note]','Day 1 unlocks January 1, 2027 at 7:00 AM Eastern.');
    const worship=document.querySelector('.worship-section');
    if(worship)worship.hidden=true;
  }else{
    const n=current,d=days[n];
    write('[data-todays-day]','Featured devotional · Day '+(n+1));
    write('[data-todays-title]',d.t);
    write('[data-todays-scripture]',d.scripture);
    write('[data-todays-desc]',d.desc);
    write('[data-todays-art-title]',d.t);
    document.querySelectorAll('[data-todays-art]').forEach(el=>{el.classList.remove('sunset','warm','garden','walk');el.classList.add(d.cls)});
    document.querySelectorAll('[data-todays-link]').forEach(el=>{el.hidden=false;el.href='devotional-'+(n+1)+'.html'});
    write('[data-todays-note]','Published devotionals remain available. Later days stay locked until their approved content is released.');
  }
  const library=document.getElementById('devotional-release-library');
  if(library){
    library.replaceChildren();
    days.forEach((d,i)=>{
      const open=published[i];
      const card=document.createElement('article');card.className='card';card.style.padding='22px';
      const meta=document.createElement('div');meta.className='meta';
      const date=new Intl.DateTimeFormat('en-US',{timeZone:'UTC',month:'long',day:'numeric',year:'numeric'}).format(new Date(Date.UTC(2027,0,1+i)));
      meta.textContent='DAY '+(i+1)+' · '+(open?'AVAILABLE':(d.approved?'LOCKED UNTIL '+date.toUpperCase()+' · 7 AM ET':'COMING SOON · PLANNED '+date.toUpperCase()));
      const title=document.createElement('h3');title.textContent='Day '+(i+1)+' — '+d.t+(open?'':' · Coming Soon');
      const p=document.createElement('p');p.textContent=open?d.desc:(d.approved?'Scheduled for '+date+' at 7:00 AM Eastern.':'Original devotional content is being prepared. Planned date: '+date+' at 7:00 AM Eastern.');
      card.append(meta,title,p);
      if(open){const link=document.createElement('a');link.href='devotional-'+(i+1)+'.html';link.className='text-link';link.textContent='Read devotional →';card.append(link)}
      else{const link=document.createElement('a');link.href='devotional-'+(i+1)+'.html?v=coming-soon-20261128';link.className='text-link';link.textContent='🔒 Coming Soon — View Release Date →';card.append(link)}
      library.append(card);
    });
  }
})();