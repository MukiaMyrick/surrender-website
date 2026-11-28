(()=>{
'use strict';
const cfg=window.SURRENDER_MEMBERSHIP||{};
const app=(cfg.memberstackAppId||'').trim();
const status=document.getElementById('enrollment-status');
const readyPanel=document.getElementById('enrollment-ready');
const waitingPanel=document.getElementById('enrollment-waiting');
if(!/^app_[a-z0-9_-]+$/i.test(app)){if(status)status.textContent='Student account creation and online checkout are not connected yet. You can explore the course preview or request an enrollment update.';return}
const course=(cfg.coursePriceId||'').trim(),companion=(cfg.companionPriceId||'').trim();
const courseBtn=document.getElementById('buy-course'),companionBtn=document.getElementById('buy-companion');
if(/^prc_[a-z0-9_-]+$/i.test(course)){courseBtn.setAttribute('data-ms-price:add',course);courseBtn.setAttribute('data-ms-modal','signup');courseBtn.hidden=false}
if(/^prc_[a-z0-9_-]+$/i.test(companion)){companionBtn.setAttribute('data-ms-price:add',companion);companionBtn.setAttribute('data-ms-modal','signup');companionBtn.hidden=false}
const script=document.createElement('script');script.src='https://static.memberstack.com/scripts/v2/memberstack.js';script.setAttribute('data-memberstack-app',app);script.async=true;
script.onload=()=>{if(readyPanel)readyPanel.hidden=false;if(waitingPanel)waitingPanel.hidden=true;if(status)status.textContent='Account sign-up and login are connected. Paid enrollment appears when a tested plan has been configured.'};
script.onerror=()=>{if(status)status.textContent='The account service did not load. No registration or charge has been made. Please try again later.'};
document.head.appendChild(script);
})();