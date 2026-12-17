'use strict';
(() => {
 const form=document.getElementById('login'), email=document.getElementById('email'), password=document.getElementById('password'), toggle=document.getElementById('toggle'), status=document.getElementById('status'), submit=form.querySelector('[type=submit]');
 let busy=false, client=null;
 function message(s){status.textContent=s;}
 function requireReload(s){client=null;message(s+' Recarregue a página para tentar novamente.');}
 function hide(){password.type='password';toggle.textContent='Mostrar';toggle.setAttribute('aria-pressed','false');}
 toggle.addEventListener('click',()=>{const visible=password.type==='password';password.type=visible?'text':'password';toggle.textContent=visible?'Ocultar':'Mostrar';toggle.setAttribute('aria-pressed',String(visible));});
 document.getElementById('recover').addEventListener('click',()=>{if(!busy)location.assign('recuperar-senha.html');});
 function explain(e){
 const code=e?.code;
 if(code==='invalid_credentials'||code==='email_not_confirmed'||code==='user_banned')return 'Não foi possível entrar. Confira o e-mail e a senha ou procure o administrador.';
 if(code==='over_request_rate_limit'||e?.status===429)return 'Muitas tentativas. Aguarde alguns minutos antes de tentar novamente.';
 if(e?.name==='AuthRetryableFetchError'||e instanceof TypeError)return 'Não foi possível comunicar com o serviço. Confira sua conexão e tente novamente.';
 return 'Não foi possível concluir a autenticação. Tente novamente mais tarde.';
 }
 form.addEventListener('submit',async event=>{
 event.preventDefault();if(busy)return;
 if(!client){message('Serviço de autenticação indisponível. Confira a conexão e recarregue a página.');return;}
 busy=true;submit.disabled=true;submit.textContent='Verificando...';form.setAttribute('aria-busy','true');message('Verificando credenciais...');
 const credentials={email:email.value.trim(),password:password.value};password.value='';hide();
 try{
 const {data,error}=await client.auth.signInWithPassword(credentials);
 if(error){message(explain(error));return;}
 if(!data?.session){message('Autenticação incompleta. Procure o administrador.');return;}
 try{const p=await window.EstudaSession.profile();location.replace(p.tipo==='estudante'?'estudante.html':'responsavel.html');}
 catch(e){const ok=await window.EstudaSession.leave();requireReload('Acesso bloqueado: '+e.message+(ok?' Sessão encerrada.':' Sessão local removida; encerramento remoto não confirmado.'));}
 }catch(e){message(explain(e));}
 finally{credentials.password='';busy=false;submit.disabled=!client;submit.textContent='Entrar na plataforma';form.removeAttribute('aria-busy');}
 });
 try{
 client=window.EstudaSession.client;
 submit.disabled=true;
 (async()=>{try{const {data,error}=await client.auth.getSession();if(error)throw error;if(data.session){const p=await window.EstudaSession.profile();location.replace(p.tipo==='estudante'?'estudante.html':'responsavel.html');}}catch(e){await window.EstudaSession.leave();requireReload('Sessão inválida.');}finally{submit.disabled=!client;}})();
 }catch(e){client=null;submit.disabled=true;message('Não foi possível carregar o serviço de autenticação. Confira a internet e recarregue a página.');}
})();
