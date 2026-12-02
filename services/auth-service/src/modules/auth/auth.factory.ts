import {AuthRepository} from './auth.repository';import {AuthService} from './auth.service';
export function createAuthService(){return new AuthService(new AuthRepository());}
