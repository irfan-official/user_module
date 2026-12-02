import express,{Request,Response,NextFunction} from 'express';
import { z } from 'zod';
import { createUserService } from './modules/user/user.factory';
const app=express(); app.use(express.json()); const users=createUserService();
const registerSchema=z.object({name:z.string().min(2).max(100),email:z.string().email(),password:z.string().min(8).max(72)});
function internal(req:Request,res:Response,next:NextFunction){if(req.header('x-internal-key')!==process.env.INTERNAL_SERVICE_KEY)return res.status(403).json({message:'Forbidden'});next();}
app.get('/health',(_req,res)=>res.json({service:'user-service',status:'ok'}));
app.post('/users',async(req,res,next)=>{try{const input=registerSchema.parse(req.body);const user=await users.create(input);res.status(201).json({user,message:'User created successfully'});}catch(e){next(e);}});
app.get('/internal/users/by-email/:email',internal,async(req,res,next)=>{try{const user=await users.getByEmailForAuth(decodeURIComponent(req.params.email));if(!user)return res.status(404).json({message:'User not found'});res.json({user});}catch(e){next(e);}});
app.get('/internal/users/:id',internal,async(req,res,next)=>{try{const user=await users.getPublicById(req.params.id);if(!user)return res.status(404).json({message:'User not found'});res.json({user});}catch(e){next(e);}});
app.use((err:any,_req:Request,res:Response,_next:NextFunction)=>{if(err instanceof z.ZodError)return res.status(400).json({message:err.issues[0]?.message||'Invalid input'});res.status(err.statusCode||500).json({message:err.message||'Internal server error'});});
export default app;
