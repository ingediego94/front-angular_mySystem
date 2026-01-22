import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { RegisterRequest } from '../../models/auth.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './register-form.component.html',
  styleUrl: './register-form.component.css'
})
export class RegisterFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly apiService = inject(ApiService);
  private readonly router = inject(Router);

  isLoading = signal(false);
  message = signal<{ text: string; type: 'success' | 'error' } | null>(null);

  registerForm = this.fb.group({
    name: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(5)]]
  });

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.isLoading.set(true);
      this.message.set(null);

      const data = this.registerForm.value as RegisterRequest;
      
      this.apiService.register(data).subscribe({
        next: (response) => {
          this.message.set({ text: 'Registro exitoso', type: 'success' });
          this.registerForm.reset();
          this.isLoading.set(false);
          this.autoHideMessage(); // Llamada a la función de ocultado
        },
        error: (err) => {
          this.isLoading.set(false);
          if (err.status === 409) {
            this.message.set({ text: 'El correo ya se encuentra registrado', type: 'success' });
          } else {
            this.message.set({ text: 'Error en el registro', type: 'error' });
          }
          this.autoHideMessage(); // Llamada a la función de ocultado
        }
      });
    }
  }

  // Nueva función para manejar el temporizador
  private autoHideMessage(): void {
    setTimeout(() => {
      this.message.set(null);
    }, 2000); // 2000 milisegundos = 2 segundos
  }
}