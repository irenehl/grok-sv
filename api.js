async function api(action,data={}){
 const res=await fetch('https://grok-bot-entrada-sv.snug-frost-0511.chatgpt.site/',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify({action,...data}),signal:AbortSignal.timeout(12000)})
 if(!res.ok)throw Error(res.status===403?'Clave incorrecta o sesión vencida':'No se pudo conectar')
 return res.json()
}
