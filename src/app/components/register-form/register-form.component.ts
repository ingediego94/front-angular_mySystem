import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { RegisterRequest } from '../../models/auth.interface';

@Component({
  selector: 'app-register-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register-form.component.html',
  styleUrl: './register-form.component.css'
})
export class RegisterFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly apiService = inject(ApiService);

  // Definición del formulario con validaciones básicas
  registerForm = this.fb.group({
    name: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  onSubmit(): void {
    if (this.registerForm.valid) {
      const data = this.registerForm.value as RegisterRequest;
      
      this.apiService.register(data).subscribe({
        next: (response) => {
          console.log('Registro exitoso', response);
          // Lógica post-registro aquí
        },
        error: (err) => {
          console.error('Error en el registro', err);
        }
      });
    }
  }
}