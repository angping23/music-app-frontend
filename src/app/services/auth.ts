import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  role: string = '';

  login(username: string, password: string): boolean {

    if(username === 'admin' && password === 'admin123') {
      this.role = 'ADMIN';
      return true;
    }

    if(username === 'user' && password === 'user123') {
      this.role = 'USER';
      return true;
    }

    return false;
  }

  getRole() {
    return this.role;
  }
  logout() {
  this.role = '';
  }
}