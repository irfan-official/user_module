import {CustomerRepository} from './customer.repository';import {CustomerService} from './customer.service';
export function createCustomerService(){return new CustomerService(new CustomerRepository());}
