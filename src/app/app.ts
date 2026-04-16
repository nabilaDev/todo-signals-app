import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthStore } from './auth/auth-store';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('musto-do-app');
  constructor(private authStore: AuthStore) {
    this.authStore.loadSession();
  }
}
