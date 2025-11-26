import { Component } from '@angular/core';
import { FormBuilder,FormGroup, Validators, ReactiveFormsModule, Form } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    RouterLink // Import RouterLink for the "Register" link
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string | null = null;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router){
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }
  onSubmit(): void{
    this.errorMessage = null;
    const{ username, password} = this.loginForm.value;
    // We need to add the login method to our AuthService next
    this.authService.login(username,password).subscribe({
      next: ()=>{
        // On successful login, navigate to the main products dashboard
        this.router.navigate(['/products']);
      },
      error: (err)=> {
        console.error(err);
        this.errorMessage = 'Login failed. Please check your username and password.';
      }
    });
  }

}
