import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials = {
    username: '',
    password: ''
  };
  errorMessage: string = '';

  constructor(private userService: UserService, private router: Router) { }

  onLogin() {
    console.log('Login attempt:', this.credentials);
    const success = this.userService.login(this.credentials.username, this.credentials.password);
    if (success) {
      alert('Login successful!');
      this.router.navigate(['/profile']);
    } else {
      this.errorMessage = 'Invalid username or password.';
    }
  }
}
