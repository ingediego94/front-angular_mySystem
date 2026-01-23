import { Routes } from '@angular/router';
// import { LoginPage } from './pages/login/login.page';
import { RegisterPage } from './pages/register/register.page';

export const routes: Routes = [
    // {
    //     // Carga Inmediata (Eager Loading). Solo para ruta inicial o componentes muy ligeros.
    //     path: 'login',
    //     component: LoginPage
    // },  
    {
        //Carga Diferida (Lazy Loading): solo descarga register.page cuando ingresa a la ruta. Es lo
        // mejor para optimizar el tiempo de carga.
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
    },
                             

];
