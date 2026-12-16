import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { AuthServiceService } from '../../shared-services/auth-services/auth-service.service';

@Component({
  selector: 'app-login-dialog',
  standalone: true,
  imports: [ MatIconModule, MatFormFieldModule, ReactiveFormsModule, MatInputModule, MatDialogModule, MatButtonModule ], 
  templateUrl: './login-dialog.component.html',
  styleUrl: './login-dialog.component.scss'
})
export class LoginDialogComponent {

  loginForm: FormGroup;
  hidePassword = true;
  loginError = '';

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<LoginDialogComponent>,
    private authService: AuthServiceService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loginError = '';

    const email =  this.loginForm.value.email;
    const password = this.loginForm.value.password;

    if(this.authService.login(email, password)){
      this.dialogRef.close(true);
    }else{
      this.loginError = 'Invalid admin credentials';
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
