import { Routes } from '@angular/router';
// import { LoginPage } from './pages/login/login.page';
import { RegisterPage } from './pages/register/register.page';

export const routes: Routes = [
    // {
    //     path: 'login',
    //     loadComponent: () => 
    //         import('./pages/login/login.page')
    //             .then(m => m.LoginPage)
    // },
    {
        path: 'register',
        loadComponent: () => 
            import('./pages/register/register.page')
                .then(m => m.RegisterPage)
    },
    {   // IMPORTANTE PONERLO AL FINAL.
        path: '',
        redirectTo: 'register',    // La raiz del proyecto.
        pathMatch: 'full'       // la URL debe coincidir exactamente, evita redirecciones inesperadas.
                                // sin el patchMatch Angular podria redirigir incorrectamente a cualquier ruta.
    }                           

];
