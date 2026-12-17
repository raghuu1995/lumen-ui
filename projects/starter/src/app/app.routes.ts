import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home },
  // T16-Ex3 (mega case): add your slice as a LAZY route here, for example
  // { path: 'slice', loadComponent: () => import('./slice/slice').then(m => m.Slice) },
];
