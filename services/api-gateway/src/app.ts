import express from 'express';import {createProxyMiddleware} from 'http-proxy-middleware';
const app=express();
const proxy=(target:string)=>createProxyMiddleware({target,changeOrigin:true,proxyTimeout:10000,timeout:10000,pathRewrite:(path,req)=>((req as any).baseUrl+path).replace(/^\/api/,''),on:{error:(_err,_req,res)=>{if('writeHead' in res&&!res.headersSent){(res as any).writeHead(502,{'Content-Type':'application/json'});(res as any).end(JSON.stringify({message:'Upstream service unavailable'}));}}}});
app.get('/health',(_req,res)=>res.json({service:'api-gateway',status:'ok'}));
app.use('/api/users',proxy(process.env.USER_SERVICE_URL||'http://localhost:3001'));
app.use('/api/auth',proxy(process.env.AUTH_SERVICE_URL||'http://localhost:3002'));
app.use('/api/customers',proxy(process.env.CUSTOMER_SERVICE_URL||'http://localhost:3003'));
export default app;
