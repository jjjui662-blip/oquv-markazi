import {getStore} from '@netlify/blobs'
const H={'content-type':'application/json','cache-control':'no-store'}
export default async req=>{
  const store=getStore('markaz')
  if(req.method==='GET'){
    const json=await store.get('db')
    return new Response(JSON.stringify({json}),{headers:H})
  }
  if(req.method==='PUT'){
    const body=await req.text()
    try{JSON.parse(body)}catch{return new Response('Noto‘g‘ri ma’lumot',{status:400})}
    await store.set('db',body)
    return new Response('{"ok":true}',{headers:H})
  }
  return new Response('Method not allowed',{status:405})
}
