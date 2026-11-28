(()=>{
'use strict';
const $=id=>document.getElementById(id);
const STORAGE='surrender-accountability-reminder-settings-v1';
let installEvent=null;
let data={};
try{data=JSON.parse(localStorage.getItem(STORAGE)||'{}')||{}}catch(e){}
const slots=[
{id:'morning',name:'Morning',defaultTime:'07:00',message:'Morning: Pray, set your intention, and choose your next faithful step.'},
{id:'afternoon',name:'Afternoon',defaultTime:'12:30',message:'Afternoon: Pause, reflect, and return to your commitment.'},
{id:'evening',name:'Evening',defaultTime:'20:00',message:'Evening: Reflect, give thanks, and prepare for tomorrow.'}
];
slots.forEach(s=>{
 const enabled=$('ap-'+s.id+'-enabled'), time=$('ap-'+s.id+'-time'),msg=$('ap-'+s.id+'-message');
 if(!enabled||!time||!msg)return;
 enabled.checked=data.reminders?.[s.id]?.enabled??true;
 time.value=data.reminders?.[s.id]?.time||s.defaultTime;
 msg.value=data.reminders?.[s.id]?.message||s.message;
});
function readSlots(){return slots.map(s=>({...s,enabled:$('ap-'+s.id+'-enabled').checked,time:$('ap-'+s.id+'-time').value,message:$('ap-'+s.id+'-message').value.trim()}))}
function persist(){data.reminders=Object.fromEntries(readSlots().map(s=>[s.id,{enabled:s.enabled,time:s.time,message:s.message}]));try{localStorage.setItem(STORAGE,JSON.stringify(data));return true}catch(e){return false}}
const st=$('ap-calendar-status'),validTime=/^([01]\d|2[0-3]):[0-5]\d$/;
const stamp=x=>[x.getFullYear(),String(x.getMonth()+1).padStart(2,'0'),String(x.getDate()).padStart(2,'0')].join('')+'T'+[String(x.getHours()).padStart(2,'0'),String(x.getMinutes()).padStart(2,'0'),'00'].join('');
const icsEscape=s=>String(s).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;').slice(0,450);
function prepareCalendar(){
 const selected=readSlots().filter(s=>s.enabled);
 if(selected.length===0){st.textContent='Choose at least one daily reminder.';return}
 if(selected.some(s=>!validTime.test(s.time))){st.textContent='Please choose a valid time for each selected reminder.';return}
 if(!persist()){st.textContent='Browser saving is unavailable; you can still import this calendar file.'}
 const now=new Date(), uidDate=Date.now(),dtstamp=now.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SURRENDER Academy//Accountability Partner//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:SURRENDER Daily Accountability'];
 selected.forEach((s,i)=>{
 const d=new Date(),[h,m]=s.time.split(':').map(Number);d.setHours(h,m,0,0);if(d<=now)d.setDate(d.getDate()+1);
 const message=s.message||s.messageDefault||('Your '+s.name.toLowerCase()+' accountability moment.');
 const goal=$('ap-goal')?.value.trim()||'Practice the next faithful step today.';
 lines.push('BEGIN:VEVENT','UID:ap-'+uidDate+'-'+i+'@surrender.local','DTSTAMP:'+dtstamp,'DTSTART:'+stamp(d),'DURATION:PT10M','RRULE:FREQ=DAILY;COUNT=90','SUMMARY:'+icsEscape('SURRENDER — '+s.name+' Check-In'),'DESCRIPTION:'+icsEscape(message+'\n'+goal),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsEscape(message),'TRIGGER:PT0M','END:VALARM','END:VEVENT');
 });
 lines.push('END:VCALENDAR');
 const blob=new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download='surrender-accountability-morning-afternoon-evening.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);
 st.textContent='Your '+selected.length+' daily reminders are ready. Open the downloaded calendar file on your phone, add all events, and allow calendar alerts. Future changes require importing a new file and removing old events to avoid duplicates.';
}
$('ap-calendar')?.addEventListener('click',prepareCalendar);
slots.forEach(s=>['enabled','time','message'].forEach(prop=>$('ap-'+s.id+'-'+prop)?.addEventListener('change',persist)));
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installEvent=event;const b=$('ap-install');if(b)b.hidden=false});
$('ap-install')?.addEventListener('click',async()=>{if(!installEvent)return;installEvent.prompt();const result=await installEvent.userChoice;installEvent=null;$('ap-install').hidden=true;$('ap-install-status').textContent=result.outcome==='accepted'?'Installation requested. Look for the app on your device.':'You can install later using your browser menu.'});
window.addEventListener('appinstalled',()=>{$('ap-install-status').textContent='Accountability Partner was installed on this device.';$('ap-install').hidden=true});
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./accountability-sw.js').catch(()=>{$('ap-install-status').textContent='Offline support could not be enabled in this browser.'}))}
})();