import bcrypt from 'bcryptjs';
import { UserRepository } from './user.repository';
export class UserService {
  constructor(private readonly users:UserRepository) {}
  async create(input:{name:string;email:string;password:string}) {
    const email=input.email.toLowerCase().trim();
    if(await this.users.findByEmail(email)) throw Object.assign(new Error('Email is already registered'),{statusCode:409});
    const user=await this.users.create({name:input.name.trim(),email,passwordHash:await bcrypt.hash(input.password,12)});
    return {id:user.id,name:user.name,email:user.email};
  }
  async getByEmailForAuth(email:string) {
    const user=await this.users.findByEmail(email,true);
    if(!user) return null;
    return {id:user.id,name:user.name,email:user.email,passwordHash:user.passwordHash};
  }
  async getPublicById(id:string) { const user=await this.users.findById(id); return user?{id:user.id,name:user.name,email:user.email}:null; }
}
