import axios from 'axios';
export interface AuthUser {id:string;name:string;email:string;passwordHash:string}
export class AuthRepository {
  async findUserByEmail(email:string):Promise<AuthUser|null>{try{const {data}=await axios.get(`${process.env.USER_SERVICE_URL}/internal/users/by-email/${encodeURIComponent(email)}`,{headers:{'x-internal-key':process.env.INTERNAL_SERVICE_KEY},timeout:5000});return data.user as AuthUser;}catch(error:any){if(error.response?.status===404)return null;throw new Error('User service is unavailable');}}
  async findPublicUserById(id:string){try{const {data}=await axios.get(`${process.env.USER_SERVICE_URL}/internal/users/${id}`,{headers:{'x-internal-key':process.env.INTERNAL_SERVICE_KEY},timeout:5000});return data.user;}catch{return null;}}
}
