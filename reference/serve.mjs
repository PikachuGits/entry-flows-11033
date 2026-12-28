import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
const doc=readFileSync(new URL('../dist/index.html',import.meta.url))
const server=createServer((req,res)=>{
 if(!['GET','HEAD'].includes(req.method)||!['/','/index.html'].includes(req.url.split('?')[0]))return res.writeHead(404).end()
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'})
 res.end(doc)
})
server.listen(Number(process.env.PORT||0),'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port+'/'))
