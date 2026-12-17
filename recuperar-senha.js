'use strict';
(async()=>{
const $=id=>document.getElementById(id), request=$('request'), reset=$('reset'), status=$('status');
const msg=s=>status.textContent=s;
const key='estuda-recovery-v3', verifier=key+'-code-verifier', mem=new Map();
let client, busy=false, authorized=false;
const storage={getItem:k=>k===verifier?localStorage.getItem(k):mem.get(k)??null,setItem:(k,v)=>{if(k===verifier)localStorage.setItem(k,v);else mem.set(k,v);},removeItem:k=>{if(k===verifier)localStorage.removeItem(k);else mem.delete(k);}};
const url=new URL(location.href), code=url.searchParams.get('code'), failed=url.searchParams.has('error')||new URLSearchParams(url.hash.slice(1)).has('error');
history.replaceState(null,'',location.pathname);
function explain(e){if(e?.status===429)return 'Limite de solicitações atingido. Aguarde antes de tentar novamente.';if(e?.name==='AuthRetryableFetchError'||e instanceof TypeError)return 'Falha de conexão. Confira a internet e tente novamente.';return 'Não foi possível concluir a operação. Solicite um novo link ou procure o administrador.';}
try{
if(!['http:','https:'].includes(location.protocol))throw Error('Servidor necessário');
const c=window.EstudaSupabase;
client=window.supabase.createClient(c.url,c.publishableKey,{auth:{storage,storageKey:key,flowType:'pkce',persistSession:true,autoRefreshToken:false,detectSessionInUrl:false}});
if(failed){localStorage.removeItem(verifier);request.hidden=false;msg('Link inválido ou expirado. Solicite outro.');}
else if(code){
if(!localStorage.getItem(verifier))throw Error('Verificador ausente');
const {data,error}=await client.auth.exchangeCodeForSession(code);
if(error||!data?.session)throw error||Error('Sessão ausente');
const assurance=await client.auth.mfa.getAuthenticatorAssuranceLevel();
if(assurance.error||assurance.data.nextLevel==='aal2'&&assurance.data.currentLevel!=='aal2'){await client.auth.signOut({scope:'local'});throw Error('Verificação adicional necessária');}
authorized=true;reset.hidden=false;msg('Informe sua nova senha.');
}else{request.hidden=false;msg('Informe o e-mail da sua conta.');}
}catch(e){
 authorized=false;reset.hidden=true;
 if(code||failed){
  try{if(client&&mem.size)await client.auth.signOut({scope:'local'});}catch{}
  mem.clear();try{localStorage.removeItem(verifier);}catch{}
 }
 request.hidden=!client;msg('Não foi possível validar o link ou carregar o serviço. Solicite outro link no mesmo navegador.');
}
request.addEventListener('submit',async e=>{
e.preventDefault();if(busy||!client)return;busy=true;const b=request.querySelector('button');b.disabled=true;msg('Solicitando recuperação...');
try{const {error}=await client.auth.resetPasswordForEmail($('email').value.trim(),{redirectTo:location.origin+location.pathname});if(error)throw error;msg('Se o endereço estiver cadastrado e autorizado, você receberá instruções de recuperação. Confira também o spam.');}catch(e){msg(explain(e));}finally{busy=false;b.disabled=false;}
});
reset.addEventListener('submit',async e=>{
e.preventDefault();if(busy||!authorized)return;
const p=$('newpass').value;if(p!==$('confirm').value){msg('As senhas não coincidem.');return;}
if(p.length<10||!/[A-Z]/.test(p)||!/[a-z]/.test(p)||!/[0-9]/.test(p)||! /[^A-Za-z0-9\s]/.test(p)){msg('A senha não atende aos requisitos indicados.');return;}
busy=true;const b=reset.querySelector('button');b.disabled=true;
try{const {error}=await client.auth.updateUser({password:p});if(error){msg(error.code==='same_password'?'Escolha uma senha diferente da anterior.':explain(error));return;}authorized=false;reset.hidden=true;$('newpass').value='';$('confirm').value='';let ended=false;try{const out=await client.auth.signOut({scope:'global'});ended=!out.error;}catch{}finally{mem.clear();localStorage.removeItem(verifier);sessionStorage.removeItem('estuda-auth-v3');sessionStorage.removeItem('estuda-auth-v3-code-verifier');}msg(ended?'Senha alterada. Entre novamente pelo login.':'Senha alterada. Encerramento remoto não confirmado; volte ao login.');}catch(e){msg(explain(e));}finally{busy=false;b.disabled=false;}
});
})();