import {Schema,model} from 'mongoose';
const schema=new Schema({ownerId:{type:String,required:true,index:true},fullName:{type:String,required:true,trim:true},email:{type:String,required:true,trim:true,lowercase:true},phone:{type:String,required:true,trim:true},address:{type:String,required:true,trim:true},company:{type:String,default:''},notes:{type:String,default:''}},{timestamps:true});
export const CustomerModel=model('CustomerInformation',schema);
