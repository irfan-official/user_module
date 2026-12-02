import { UserModel } from './user.model';
export class UserRepository {
  create(data:{name:string;email:string;passwordHash:string}) { return UserModel.create(data); }
  findByEmail(email:string, includePassword=false) { const query=UserModel.findOne({email:email.toLowerCase()}); return includePassword ? query.select('+passwordHash').exec() : query.exec(); }
  findById(id:string) { return UserModel.findById(id).exec(); }
}
