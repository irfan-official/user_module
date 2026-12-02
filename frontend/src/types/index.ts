export interface User { id: string; name: string; email: string; }
export interface Customer {
  _id: string; fullName: string; email: string; phone: string; address: string;
  company?: string; notes?: string; createdAt: string;
}
export interface CustomerInput {
  fullName: string; email: string; phone: string; address: string; company: string; notes: string;
}
