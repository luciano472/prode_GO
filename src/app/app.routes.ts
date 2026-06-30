import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Pronosticos } from './pages/pronosticos/pronosticos';
import { Resultados } from './pages/resultados/resultados';
import { Ranking } from './pages/ranking/ranking';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'pronosticos', component: Pronosticos },
  { path: 'resultados', component: Resultados },
  { path: 'ranking', component: Ranking },
];
