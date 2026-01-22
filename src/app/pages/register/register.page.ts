// import { Component } from '@angular/core';
// import { RegisterFormComponent } from '../../components/register-form/register-form.component';

// @Component({
//   selector: 'app-register-page',
//   standalone: true,
//   imports: [RegisterFormComponent],
//   templateUrl: './register.page.html', // Referencia al archivo HTML
//   styleUrls: ['./register.page.css'] // Asegúrate de que el archivo exista o quita esta línea
// })

// export class RegisterPage {}


// Ejemplo en register.page.ts
import { Component } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { RegisterFormComponent } from '../../components/register-form/register-form.component';

@Component({
  standalone: true,
  imports: [NavbarComponent, RegisterFormComponent],
  template: `
    <app-navbar></app-navbar>
    <app-register-form></app-register-form>
  `
})
export class RegisterPage {}