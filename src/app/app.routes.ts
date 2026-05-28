import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Products } from './pages/products/products';
import { Login } from './pages/login/login';

export const routes: Routes = [
{ path: '', redirectTo: 'dashboard', pathMatch: 'full' },
{
    path: 'products',
    component: Products
  },
  {
    path: 'login',
    component: Login
  },


  { path: 'dashboard', component:Dashboard},


  { path: '**', redirectTo: 'dashboard' },
  

  

];
