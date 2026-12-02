import {CustomerModel} from './customer.model';
export class CustomerRepository {
 list(ownerId:string){return CustomerModel.find({ownerId}).sort({createdAt:-1}).lean().exec();}
 create(ownerId:string,data:Record<string,string>){return CustomerModel.create({...data,ownerId});}
 update(ownerId:string,id:string,data:object){return CustomerModel.findOneAndUpdate({_id:id,ownerId},{$set:data},{new:true,runValidators:true}).lean().exec();}
 delete(ownerId:string,id:string){return CustomerModel.findOneAndDelete({_id:id,ownerId}).exec();}
}
