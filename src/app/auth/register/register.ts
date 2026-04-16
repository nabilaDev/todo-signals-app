import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthStore } from '../auth-store';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  registerForm = new FormGroup({
  username: new FormControl('', [Validators.required]),
  email: new FormControl('', [Validators.required, Validators.email]),
  password: new FormControl('', [Validators.required])
});
constructor(private authStore: AuthStore, private router: Router) {}
   onSubmit() {
    if (this.registerForm.invalid) return;
    const { username, email, password } = this.registerForm.value;
    // Here you would typically send the registration data to your backend API
    console.log('Registering user:', { username, email, password });
    this.authStore.register(username!, email!, password!);

  }
  goToLogin() {
  this.router.navigate(['/login']);
}
   }

