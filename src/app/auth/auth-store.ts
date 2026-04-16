import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthStore {

    // 🔒 STATE
  private user = signal<User | null>(null);

  // 🔓 READONLY STATE
  user$ = this.user.asReadonly();

  // 🔥 derived state
  isAuthenticated = computed(() => !!this.user());
  constructor(private router: Router ) {}
 // 🟢 LOGIN
  login(email: string, password: string) {
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');

    const foundUser = users.find(
      u => u.email === email && u.password === password
    );

    if (!foundUser) {
      throw new Error('Invalid credentials');
    }

    // 🔥 set state
    this.user.set(foundUser);
     // 🔥 save session
    localStorage.setItem('session', JSON.stringify(foundUser));
      this.router.navigate(['/todo']);
}
register(username: string, email: string, password: string) {
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');  
    if (users.some(u => u.email === email)) {
      throw new Error('Email already in use');
    }
    const newUser: User = {
      id: users.length + 1,
      username,
      email,
      password
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
   // this.router.navigate(['/login']);
    this.login(email!, password!);

  this.router.navigate(['/todo']);
   

}
 // 🟢 AUTO LOGIN (refresh)
  loadSession() {
    const session = localStorage.getItem('session');

    if (session) {
      this.user.set(JSON.parse(session));
    }
  }

  // 🟢 LOGOUT
  logout() {
    this.user.set(null);
    localStorage.removeItem('session');
    this.router.navigate(['/login']);
  }
  toggleTodo(){
    
  }
}