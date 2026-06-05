import { Routes } from '@angular/router';
import { Home } from './screens/home/home';
import { Cursos } from './screens/cursos/cursos';
import { Login } from './screens/login/login';
import { Alunos } from './screens/alunos/alunos';

export const routes: Routes = [
    {path:'', component: Home},
    {path: 'cursos', component: Cursos},
    {path: 'alunos', component: Alunos},
    {path: 'login', component: Login}
];
