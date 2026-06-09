
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Agendar } from './pages/agendar/agendar';
import { MeusAgendamentos } from './pages/meus-agendamentos/meus-agendamentos';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'agendar',
    component: Agendar
  },
  {
    path: 'meus-agendamentos',
    component: MeusAgendamentos
  }
];

