import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Products } from './pages/products/products';

export const routes: Routes = [
{ path: '', redirectTo: 'dashboard', pathMatch: 'full' },
{
    path: 'products',
    component: Products
  },


  { path: 'dashboard', component:Dashboard},


  { path: '**', redirectTo: 'dashboard' },

  

];
