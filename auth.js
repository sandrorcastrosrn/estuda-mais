'use strict';
(() => {
 const form=document.getElementById('login'), email=document.getElementById('email'), password=document.getElementById('password'), toggle=document.getElementById('toggle'), status=document.getElementById('status'), submit=form.querySelector('[type=submit]');
 let busy=false, client=null;
 function message(s){status.textContent=s;}
 function hide(){password.type='password';toggle.textContent='Mostrar';toggle.setAttribute('aria-pressed','false');}
 toggle.addEventListener('click',()=>{const visible=password.type==='password';password.type=visible?'text':'password';toggle.textContent=visible?'Ocultar':'Mostrar';toggle.setAttribute('aria-pressed',String(visible));});
 document.getElementById('recover').addEventListener('click',()=>message('A recuperação de senha será disponibilizada na etapa 9.3.7.'));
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
 let outcome='Acesso bloqueado: não foi possível verificar o perfil autorizado.';
 try {
 const uid=data.user?.id;
 if(uid){
 const {data:profile,error:profileError}=await client.from('perfis').select('id,tipo').eq('id',uid).maybeSingle();
 if(!profileError){
 if(!profile)outcome='Acesso bloqueado: conta autenticada sem perfil cadastrado.';
 else if(profile.id===uid && ['estudante','responsavel'].includes(profile.tipo))outcome='Perfil identificado: '+(profile.tipo==='estudante'?'Estudante':'Responsável')+'. Acesso ao portal ainda desabilitado.';
 else outcome='Acesso bloqueado: perfil não autorizado.';
 }
 }
 }catch(e){outcome='Acesso bloqueado: falha na consulta do perfil.';}
 finally{
 try{
 const result=await client.auth.signOut({scope:'local'});
 if(result.error)throw result.error;
 message(outcome+' Sessão de teste encerrada.');
 }catch(e){submit.disabled=true;client=null;message(outcome+' Não foi possível confirmar o encerramento da sessão. Feche ou recarregue a página.');}
 }
 }catch(e){message(explain(e));}
 finally{credentials.password='';busy=false;submit.disabled=false;submit.textContent='Entrar na plataforma';form.removeAttribute('aria-busy');}
 });
 try{
 const c=window.EstudaSupabase;
 if(!window.supabase?.createClient||!c)throw new Error('config');
 client=window.supabase.createClient(c.url,c.publishableKey,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
 }catch(e){message('Não foi possível carregar o serviço de autenticação. Confira a internet e recarregue a página.');}
})();
