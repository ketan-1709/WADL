import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { User } from '../models/user.model';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user: User = {
    username: '',
    email: '',
    password: ''
  };
  errorMessage: string = '';

  constructor(private userService: UserService, private router: Router) { }

  onRegister() {
    console.log('Register attempt:', this.user);
    const success = this.userService.register(this.user);
    if (success) {
      alert('Registration successful! Please login.');
      this.router.navigate(['/login']);
    } else {
      this.errorMessage = 'User with this username or email already exists.';
    }
  }
}
