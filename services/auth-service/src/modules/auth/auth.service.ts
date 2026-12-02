import bcrypt from 'bcryptjs'; import jwt from 'jsonwebtoken'; import {AuthRepository} from './auth.repository';
export class AuthService {
 constructor(private readonly repository:AuthRepository){}
 async login(email:string,password:string){const user=await this.repository.findUserByEmail(email.toLowerCase());if(!user||!(await bcrypt.compare(password,user.passwordHash)))throw Object.assign(new Error('Invalid email or password'),{statusCode:401});const secret=process.env.JWT_SECRET;if(!secret)throw new Error('JWT_SECRET is not configured');const token=jwt.sign({sub:user.id},secret,{expiresIn:(process.env.JWT_EXPIRES_IN||'1d') as jwt.SignOptions['expiresIn']});return {token,user:{id:user.id,name:user.name,email:user.email}};}
 async me(id:string){const user=await this.repository.findPublicUserById(id);if(!user)throw Object.assign(new Error('User not found'),{statusCode:404});return user;}
}
