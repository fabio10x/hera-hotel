import { Routes } from '@angular/router';
import { HomeComponent } from './components/home.component';
import { RoomsComponent } from './components/rooms.component';
import { DiningComponent } from './components/dining.component';
import { ContactComponent } from './components/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'rooms', component: RoomsComponent },
  { path: 'dining', component: DiningComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' }
];