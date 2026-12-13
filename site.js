const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],root=document.documentElement,look=root.dataset;
function setTime(t){
 look.time=t;
 q('#theme').title='Switch to '+(t==='day'?'night':'day');
 q('#theme').setAttribute('aria-label',q('#theme').title)
}
q('#theme').onclick=()=>setTime(look.time==='night'?'day':'night');
let napTimer;
q('.spot3').onclick=()=>{clearTimeout(napTimer);q('.spot3').classList.add('nap');napTimer=setTimeout(()=>q('.spot3').classList.remove('nap'),2200)}
const modal=q('#film'),agent=q('#agent'),video=q('#film video');
try{setTime(localStorage.getItem('studioTime')==='night'?'night':'day')}catch{setTime('day')}
q('#theme').addEventListener('click',()=>{
  try {localStorage.setItem('studioTime',look.time)}catch{}
  q('meta[name="theme-color"]').content=look.time==='night'?'#101323':'#fff9ef';
});
const descriptions={
  overtime:'Music plays as nine agents start work. Overtime shows remaining Claude Code and Codex usage, a plan for five-hour windows, waiting sessions and estimated API costs. A heatmap and search lead to a pixel office where agents move between desks. Yellow bubbles flag requests. The menu bar lists sessions that need a reply.',
  masthead:'Over electronic music, an agent asks for approval while another window is active. A card drops from the notch to show a file change. A higher-risk command prompts for Touch ID. The user answers a question and reviews a plan. Session status, plan limits and the Today panel appear in the notch.'
};
all('.movie').forEach(link=>link.addEventListener('click',event=>{
  if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !modal.showModal)return;
  event.preventDefault();
  const name=link.dataset.film;
  q('#film-title').textContent=name+' / 0:45';
  q('#direct').href=link.href;
  q('#description').textContent=descriptions[name];
  q('.filmrow details').open=false;
  video.poster=link.querySelector('img').src;
  video.src=link.href;
  modal.showModal();
  video.play().catch(()=>{ /* Native controls and the MP4 link remain available. */ });
}));
modal.addEventListener('close',()=>{
  video.pause();
  video.removeAttribute('src');
  video.load();
});
all('dialog').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close();
  d.onclick=e=>{
    if(e.target!==d)return;
    const r=d.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
  };
});


function panel(status,title,body,options){
 q('#status').textContent=status;q('#question').textContent=title;q('#detail').textContent=body;
 q('#answers').replaceChildren();
 for(const [text,action] of options){
 const b=document.createElement('button');b.textContent=text;b.onclick=action;q('#answers').append(b)
 }
 if(agent.open)agent.querySelector('.close').focus();
}
function simulate(){
 panel('API service · Waiting for you','Where should I cache the results?','This is a sample request. Your choice only changes the demo.',[
 ['Postgres · Use the existing database',()=>plan('Postgres')],['Redis · Use a separate cache',()=>plan('Redis')]]);
 if(!agent.open)agent.showModal()
}
function plan(choice){panel('API service · Plan ready','Review the plan','Cache search results in '+choice+' for 10 minutes, then refresh them on the next request.',[
 ['Approve plan',()=>done(choice,10)],['Send back · Make it 5 minutes',()=>done(choice,5)]])}
function done(choice,ttl){panel('API service · '+(ttl===5?'Plan revised':'Plan approved'),'Back to your editor.',choice+' was selected with a '+ttl+'-minute cache. In Masthead, your answer goes straight back to the waiting agent.',[
 ['Explore Masthead ↓',()=>{agent.close();location.hash='masthead';q('#masthead').scrollIntoView()}],['Try again',simulate]])}

q("#ask").onclick=simulate; q("#try").onclick=simulate;
