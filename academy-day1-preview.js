(()=>{
'use strict';
const lesson={"title":"Who Are You? Examining Your Foundation","scripture":"Matthew 7:24–27","body":["Before we begin building something new, we must be willing to examine what already exists. The beginning of this journey is not about changing how your life looks on the outside. It is about taking an honest look within and asking yourself who you really are beneath your responsibilities, titles, and the expectations of others.","Think about the beliefs and values that guide your life. Consider the decisions you have made, the paths you have chosen, and the reasons behind those choices. Were you guided by faith, fear, love, the need for acceptance, or something you had never stopped to question? Reflect on what gives your life meaning and why those particular things matter so deeply to you.","Now, take your thoughts back to the beginning. Long before you were making decisions as an adult, seeds were being planted in you as a child. Words were spoken, behaviors were modeled, and experiences helped shape what you believed about yourself, about other people, and about the world. Some of those seeds may have helped you grow. Others may have shaped beliefs or habits that you still carry without realizing it. Before you decide what you want to build next, consider what has already taken root.","Every structure rests on a foundation. Every life is influenced by beliefs, values, experiences, and decisions. Some influences strengthen us. Others leave us vulnerable when life becomes difficult.","Jesus describes the difference between building on rock and building on sand. Storms come, but what we build on affects how we withstand them. What has become the foundation of your identity: God's Word, the approval of others, success, security, or circumstances?"],"questions":["What currently gives my life meaning and direction?","Which area of my life feels the most unstable?","What have I depended on for security besides God?"],"action":"Rate your spiritual life, emotional well-being, relationships, physical well-being, financial stewardship, discipline, and sense of purpose from 1–5. Identify one area that needs a stronger foundation and one practical way to strengthen it.","declaration":"I am willing to examine my foundation so that I can build with intention."};
const scripture={"reference":"Matthew 7:24–27","lines":["24 Therefore whosoever heareth these sayings of mine, and doeth them, I will liken him unto a wise man, which built his house upon a rock:","25 And the rain descended, and the floods came, and the winds blew, and beat upon that house; and it fell not: for it was founded upon a rock.","26 And every one that heareth these sayings of mine, and doeth them not, shall be likened unto a foolish man, which built his house upon the sand:","27 And the rain descended, and the floods came, and the winds blew, and beat upon that house; and it fell: and great was the fall of it."]};
const names=["Who Are You? Examining Your Foundation","Take Inventory of Your Life","Recognizing Repeated Patterns","The Stories You Believe About Yourself","Understanding Your Emotional Triggers","Identifying Selective Surrender","Your Foundation Assessment"];
const el=id=>document.getElementById(id);
const prefix='surrender-academy-preview-v1';
const completeKey=prefix+':completed';
const list=el('dash-lesson-list');
let completed=false;
try {const saved=JSON.parse(localStorage.getItem(completeKey)||'[]');completed=Array.isArray(saved)&&saved.includes(0)} catch (_) {}
function nav(){
  if(!list)return;
  list.replaceChildren();
  names.forEach((name,i)=>{
    const row=document.createElement('div');row.className='dash-lesson-choice'+(i===0?' chosen':'');row.style.cssText='display:flex;align-items:center;gap:9px;padding:10px 9px;border-bottom:1px solid #e6d4bc';
    const day=document.createElement('span');day.className='dash-choice-number';day.textContent=String(i+1).padStart(2,'0');
    const nameNode=document.createElement('span');nameNode.className='dash-choice-name';nameNode.textContent=name;nameNode.style.flex='1';
    const mark=document.createElement('span');mark.className='dash-choice-mark';mark.textContent=i===0?(completed?'✓':'FREE'):'🔒';
    row.append(day,nameNode,mark);
    if(i===0){const btn=document.createElement('button');btn.type='button';btn.className='dash-text-button';btn.textContent='Open';btn.addEventListener('click',()=>el('dash-lesson-panel').scrollIntoView({behavior:'smooth',block:'start'}));row.append(btn)}
    else{const link=document.createElement('a');link.href='academy-enroll.html';link.textContent='Enroll';link.style.cssText='font-weight:700;font-size:.8rem';link.setAttribute('aria-label','Enroll to access Day '+(i+1));row.append(link)}
    list.append(row)
  })
}
function progress(){
 const count=completed?1:0;
 el('dash-percent').textContent=Math.round(count/30*100)+'%';
 el('dash-count').textContent=count+' of 30 days marked complete (public preview)';
 el('dash-progressbar').setAttribute('aria-valuenow',String(count));
 el('dash-progressfill').style.width=count/30*100+'%';
 el('module-one-count').textContent=count+' of 1 preview lesson completed';
 el('module-one-percent').textContent=Math.round(count*100)+'% of preview';
 el('module-one-bar').style.width=count*100+'%';
 el('dash-next').textContent=completed?'Day 1 complete. Enroll to continue with Day 2.':'Begin with Day 1: Examine Your Foundation';
 el('dash-continue').textContent=completed?'Review Day 1 →':'Start Day 1 →';
 el('dash-completion-label').textContent=completed?'✓ Preview Completed':'Not completed';
 el('dash-completion-label').classList.toggle('is-complete',completed);
 el('dash-mark').textContent=completed?'✓ Completed — Mark Incomplete':'Mark Day 1 Complete';
 nav()
}
function present(){
 el('dash-day-label').textContent='Day 1 of 30 · Module 1 · Free Preview';
 el('dash-lesson-title').textContent=lesson.title;
 const panel=el('dash-scripture');panel.replaceChildren();
 const ref=document.createElement('div');ref.className='dash-scripture-reference';ref.textContent=scripture.reference+' · King James Version (KJV)';panel.append(ref);
 scripture.lines.forEach(line=>{const p=document.createElement('p');p.className='dash-scripture-verse';p.textContent=line;panel.append(p)});
 const b=el('dash-lesson-body');b.replaceChildren();
 lesson.body.forEach(t=>{const p=document.createElement('p');p.textContent=t;b.append(p)});
 const questions=el('dash-questions');questions.replaceChildren();
 lesson.questions.forEach((q,i)=>{const wrap=document.createElement('div');wrap.className='dash-question';const label=document.createElement('label');label.setAttribute('for','dash-response-'+i);label.textContent=(i+1)+'. '+q;const area=document.createElement('textarea');area.id='dash-response-'+i;area.rows=3;area.placeholder='Write your reflection here...';try{area.value=localStorage.getItem(prefix+':lesson:0:q:'+i)||''}catch(_){}
 area.addEventListener('input',()=>{try{localStorage.setItem(prefix+':lesson:0:q:'+i,area.value);el('dash-save-status').textContent='Saved on this device.'}catch(_){el('dash-save-status').textContent='Browser storage unavailable. Copy your reflections to keep them.'}});wrap.append(label,area);questions.append(wrap)});
 el('dash-action-text').textContent=lesson.action;el('dash-declaration').textContent=lesson.declaration;
 el('dash-prev').disabled=true;el('dash-next-button').disabled=true;
 el('dash-video').hidden=false;
 el('dash-video-title').textContent='Day 1 Video — '+lesson.title;
 el('dash-video-link').href='https://youtu.be/lEaAkoVOO8g';
 const frame=el('dash-video-frame');frame.replaceChildren();
 const iframe=document.createElement('iframe');iframe.src='https://www.youtube-nocookie.com/embed/lEaAkoVOO8g';iframe.title='Day 1 selected video';iframe.loading='lazy';iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.allowFullscreen=true;frame.append(iframe);
 progress()
}
el('dash-mark').addEventListener('click',()=>{completed=!completed;try{const old=JSON.parse(localStorage.getItem(completeKey)||'[]');const values=new Set(Array.isArray(old)?old.filter(x=>Number.isInteger(x)&&x>=0&&x<7):[]);completed?values.add(0):values.delete(0);localStorage.setItem(completeKey,JSON.stringify([...values]))}catch(_){}progress()});
el('dash-copy').addEventListener('click',()=>{const areas=[...el('dash-questions').querySelectorAll('textarea')],txt='SURRENDER Academy — Day 1: '+lesson.title+'\n\n'+areas.map((a,i)=>lesson.questions[i]+'\n'+a.value).join('\n\n');if(navigator.clipboard?.writeText)navigator.clipboard.writeText(txt).then(()=>el('dash-save-status').textContent='Reflections copied.',()=>el('dash-save-status').textContent='Unable to copy in this browser.');else el('dash-save-status').textContent='Clipboard unavailable in this browser.'});
const go=()=>el('module-one').scrollIntoView({behavior:'smooth',block:'start'});
el('view-module-one').addEventListener('click',go);el('dash-continue').addEventListener('click',go);
present();
})();