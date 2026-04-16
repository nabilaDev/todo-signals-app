import { Injectable } from '@angular/core';
 interface User {
  id: number;
  email: string;
  password: string;
}
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private USERS_KEY = 'users';
  private SESSION_KEY = 'session';

  register(user: any) {
    const users = this.getUsers();
    users.push(user);
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  login(email: string, password: string) {
    const users = this.getUsers();

    const user = users.find(
      (u: User) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
      return true;
    }

    return false;
  }

  logout() {
    localStorage.removeItem(this.SESSION_KEY);
  }

  getSession() {
    return JSON.parse(localStorage.getItem(this.SESSION_KEY) || 'null');
  }

  private getUsers() {
    return JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');
  }
}