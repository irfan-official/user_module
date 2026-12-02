import { useEffect, useState } from 'react';
import AuthScreen from './components/AuthScreen';
import Dashboard from './pages/Dashboard';
import { api, setToken } from './services/api';
import type { Customer, CustomerInput, User } from './types';
import './styles.css';

export default function App(){
 const [user,setUser]=useState<User|null>(null);const [checking,setChecking]=useState(true);
 useEffect(()=>{if(!localStorage.getItem('token')){setChecking(false);return;}api.me().then(({user})=>setUser(user)).catch(()=>setToken(null)).finally(()=>setChecking(false));},[]);
 async function login(email:string,password:string){const result=await api.login({email,password});setToken(result.token);setUser(result.user);}
 async function register(name:string,email:string,password:string){await api.register({name,email,password});await login(email,password);}
 function logout(){setToken(null);setUser(null);}
 if(checking)return <div className="loading-screen">Loading your workspace…</div>;
 if(!user)return <AuthScreen onLogin={login} onRegister={register}/>;
 return <Dashboard user={user} onLogout={logout} loadCustomers={async()=> (await api.customers()).customers} createCustomer={async(input:CustomerInput)=>{await api.createCustomer(input);}} updateCustomer={async(id:string,input:CustomerInput)=>{await api.updateCustomer(id,input);}} deleteCustomer={async(id:string)=>{await api.deleteCustomer(id);}}/>;
}
