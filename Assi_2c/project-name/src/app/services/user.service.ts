import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users: User[] = [];
  private currentUser: User | null = null;

  constructor() { }

  register(user: User): boolean {
    const exists = this.users.find(u => u.username === user.username || u.email === user.email);
    if (exists) {
      return false; // User already exists
    }
    this.users.push(user);
    console.log('User registered:', user);
    return true;
  }

  login(username: string, password?: string): boolean {
    const user = this.users.find(u => u.username === username && u.password === password);
    if (user) {
      this.currentUser = { username: user.username, email: user.email }; // Exclude password in session
      console.log('User logged in:', this.currentUser);
      return true;
    }
    return false;
  }

  logout(): void {
    this.currentUser = null;
    console.log('User logged out');
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  isLoggedIn(): boolean {
    return this.currentUser !== null;
  }
}
