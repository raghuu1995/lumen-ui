import { Routes } from '@angular/router';
import { BlotterComponent } from './blotter/blotter';
import { CargoDetailComponent } from './cargo-detail/cargo-detail';

export const routes: Routes = [
  { path: '', component: BlotterComponent },
  { path: 'cargo', component: CargoDetailComponent },
];
