import 'dotenv/config'; import app from './app'; import {connectDatabase} from './config/database';
const port=Number(process.env.PORT||3001); connectDatabase(process.env.MONGODB_URI||'').then(()=>app.listen(port,()=>console.log(`user-service on ${port}`))).catch(err=>{console.error(err);process.exit(1);});
