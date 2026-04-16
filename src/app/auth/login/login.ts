import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthStore } from '../auth-store';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginForm = new FormGroup({
  email: new FormControl('', [Validators.required, Validators.email]),
  password: new FormControl('', [Validators.required])
});
error='';
constructor(private authStore: AuthStore,private router: Router) {}
onSubmit(){
 
  if (this.loginForm.invalid) return;

  const { email, password } = this.loginForm.value;
try {
    this.authStore.login(email!, password!);
    
  } catch (e) {
    this.error = 'Email ou mot de passe incorrect';
  }

}
goToRegister(){
  // Navigate to the register page
  this.router.navigate(['/register']);
}
}
