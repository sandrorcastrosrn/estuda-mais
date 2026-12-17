'use strict';
(async()=>{
 const panel=document.getElementById('protected'),status=document.getElementById('status'),out=document.getElementById('out');
 let busy=false,closed=false;
 async function exit(){if(closed)return;closed=true;panel.hidden=true;out.disabled=true;const ok=await window.EstudaSession?.leave();if(ok)location.replace('login.html');else{status.textContent='Sessão local removida. Encerramento remoto não confirmado. Feche esta aba.';}}
 async function check(){if(busy||closed)return;busy=true;panel.hidden=true;try{const p=await window.EstudaSession.profile();if(closed)return;const target=p.tipo==='estudante'?'estudante.html':'responsavel.html';if(location.pathname.split('/').pop()!==target){location.replace(target);return;}document.getElementById('role').textContent=p.tipo==='estudante'?'Estudante':'Responsável';panel.hidden=false;status.textContent='Sessão verificada.';}catch(e){await exit();}finally{busy=false;}}
 out.addEventListener('click',exit);
 window.addEventListener('pageshow',check);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)panel.hidden=true;else check();});
 setInterval(check,60000);
 await check();
})();
