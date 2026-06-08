import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { MusicComponent } from './music/music';

export const routes: Routes = [

  { path: '', component: LoginComponent },
  { path: 'music', component: MusicComponent }

];