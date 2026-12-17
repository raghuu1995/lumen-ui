import { Routes } from '@angular/router';
import { TradeCaptureComponent } from './capture/trade-capture';
import { BlotterComponent } from './blotter/blotter';

export const routes: Routes = [
  { path: '', component: TradeCaptureComponent },
  { path: 'blotter', component: BlotterComponent },
];
