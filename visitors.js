(() => {
 'use strict';
 const site=document.currentScript?.dataset.visitorSite;
 if(!['qicheng','seraphina'].includes(site))return;
 const endpoint='https://reavixzead-starboard.workspace-533554.chatgpt.site/api/visits?site='+site;
 const key='daily-visitor-'+site;
 const idPattern=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
 function uuid(){if(crypto.randomUUID)return crypto.randomUUID();const bytes=crypto.getRandomValues(new Uint8Array(16));bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;const h=[...bytes].map(v=>v.toString(16).padStart(2,'0')).join('');return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20);}
 function save(value){try{localStorage.setItem(key,JSON.stringify(value));}catch{}}
 async function request(options={}){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);try{const response=await fetch(endpoint,{credentials:'omit',signal:controller.signal,...options});if(!response.ok)throw Error('unavailable');const data=await response.json();if(data.site!==site||!/^\d{4}-\d{2}-\d{2}$/.test(data.day)||!Number.isInteger(data.count)||data.count<0)throw Error('invalid');return data;}finally{clearTimeout(timer);}}
 async function update(){
  try{
   let data=await request(),visitor;
   try{visitor=JSON.parse(localStorage.getItem(key));}catch{}
   if(!visitor||visitor.day!==data.day||!idPattern.test(visitor.id))visitor={day:data.day,id:uuid(),recorded:false};
   save(visitor);
   if(!visitor.recorded){data=await request({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({visitorId:visitor.id})});visitor.day=data.day;visitor.recorded=true;save(visitor);}
   document.querySelectorAll('[data-daily-visitors]').forEach(el=>{el.textContent=String(data.count);});
   document.querySelectorAll('[data-visitor-day]').forEach(el=>{el.textContent=data.day+' · 台灣時間';});
  }catch{document.querySelectorAll('[data-daily-visitors]').forEach(el=>{el.textContent='暫無資料';});}
 }
 update();
})();
