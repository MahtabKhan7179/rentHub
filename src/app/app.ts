import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet, RouterModule, Router } from '@angular/router';
import { Master } from './master';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterModule, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(private master: Master, private router: Router) {}

    get loggedUser() {
    return this.master.user();
  }

  logOut() {
    this.master.logout();
    this.router.navigate(['/home']);
  }
  protected readonly title = signal('renthub');
}