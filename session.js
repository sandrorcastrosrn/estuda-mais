'use strict';
window.EstudaSession=(()=>{
 const key='estuda-auth-v3';
 const c=window.EstudaSupabase;
 if(!['http:','https:'].includes(location.protocol))throw Error('Abra pelo servidor HTTP local.');
 const storage=sessionStorage;
 const client=window.supabase.createClient(c.url,c.publishableKey,{auth:{storage,storageKey:key,persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
 async function profile(){
 const {data,error}=await client.auth.getUser();
 if(error||!data?.user)throw Error('Sessão inválida ou indisponível.');
 const uid=data.user.id;
 const assurance=await client.auth.mfa.getAuthenticatorAssuranceLevel();
 if(assurance.error||assurance.data.nextLevel==='aal2'&&assurance.data.currentLevel!=='aal2')throw Error('Verificação adicional necessária. Procure o administrador.');
 const p=await client.from('perfis').select('id,tipo').eq('id',uid).maybeSingle();
 if(p.error)throw Error('Não foi possível verificar o perfil autorizado.');
 if(!p.data||p.data.id!==uid||!['estudante','responsavel'].includes(p.data.tipo))throw Error('Conta sem perfil autorizado.');
 return p.data;
 }
 async function leave(){
 try{const {error}=await client.auth.signOut({scope:'local'});if(error)throw error;return true;}
 catch(e){return false;}
 finally{client.auth.stopAutoRefresh();storage.removeItem(key);storage.removeItem(key+'-code-verifier');}
 }
 return {client,profile,leave};
})();
