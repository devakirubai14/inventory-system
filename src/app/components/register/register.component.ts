import { Component } from '@angular/core';
import {FormBuilder , FormGroup, Validators, ReactiveFormsModule, Form } from '@angular/forms';
import {Router} from '@angular/router';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule,// Handles the form data
    CommonModule // Provides NgIf, NgFor..
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm: FormGroup;
  errorMessage: string | null = null; // To display error messages

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ){
    this.registerForm = this.fb.group({
      username: ['', [Validators.required]], // Field is required
      password: ['', [Validators.required]]
    });
  }
  // This method is called when the form is submitted
  onSubmit(): void{
    this.errorMessage = null; // Clear previous errors
    if(this.registerForm.valid){
      // Call the register method from our AuthService
      this.authService.register(this.registerForm.value).subscribe({
        next: (response) =>{
          // On success, navigate the user to the login page
          this.router.navigate(['/login']);
        },
        error: (err) => {
          // On error, display an error message on the form
          console.error(err);
          this.errorMessage = 'Registration failed. Username may already be taken.';
        }
      });
    }
  }
}

