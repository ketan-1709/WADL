import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { User } from '../models/user.model';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: User | null = null;

  constructor(private userService: UserService, private router: Router) { }

  ngOnInit(): void {
    if (!this.userService.isLoggedIn()) {
      alert('You must be logged in to view this page.');
      this.router.navigate(['/login']);
    } else {
      this.user = this.userService.getCurrentUser();
    }
  }

  onLogout(): void {
    this.userService.logout();
    this.router.navigate(['/login']);
  }
}
