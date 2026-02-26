import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Personajes } from './pages/personajes/personajes';
import { Lugares } from './pages/lugares/lugares';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'personajes', component: Personajes },
  { path: 'lugares', component: Lugares },
  { path: '**', redirectTo: '' }
];